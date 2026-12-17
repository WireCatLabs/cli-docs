---
title: "Hermes Agent on your own server: how much memory it needs and how to connect messengers"
description: I set up WireCat and Hermes Agent on a cloud server with 2 GB of memory, connected Telegram and WhatsApp, and looked at how much memory goes when the agent works with chats, what broke during the install and whether serve comes back on its own after a reboot.
seoTitle: "Hermes Agent on a 2 GB VPS with Telegram and WhatsApp"
seoDescription: "Hermes Agent on a VPS with Telegram and WhatsApp through WireCat: how much memory it needs, what fails during the install and how to survive a reboot."
date: 2026-12-18
tags: [ai-agents, telegram, benchmarks]
cover: ./cover.jpg
coverAlt: "2 GB VPS, 1.48 GB peak with Hermes and two messengers. A dark card with a table, where the memory goes, and an ink cat in a blue apron lies on top of the card"
author: viacheslav-ptsarev
draft: false
---

I wanted to check the smallest server that works for an assistant agent that lives in the cloud and sees your messengers. Someone in the chat had just asked whether a cheap VPS can handle it, and instead of guessing I set up a test one with 1 core and 2 GB of memory.

The agent was [Hermes Agent](https://hermesagent.com), and [WireCat](/en/docs/overview) connected it to the data. WireCat is a set of CLIs that save your messages from Telegram, WhatsApp, mail and so on into a local archive, where the agent can search them. I connected Telegram and WhatsApp and gave the agent ordinary tasks: who is waiting for a reply, what happened in the chats this week, a search over the archive.

The short answer is that 2 GB is enough. At the peak 1.48 GB of 1.9 was in use, more than 430 MB stayed free, and there was not a single OOM. But the archive in the test is small, about a thousand messages, and on my work machine with several years of messages one serve holds about 0.9 GB against 0.3 GB in the test. So with a new account or a short history 2 GB is enough, and with years of messages I would take 4 GB or at least turn on swap.

Below are all the steps in order, how much memory each part took and where I tripped. You can also set up the whole server [with one cloud-config](https://gist.github.com/leemour/bd80f2c5e2c221d56510cec9c562ec14), it installs everything except the sign-ins to your accounts.

## What you need

- A server with 2 GB of memory and 1 core. My test one was in Hetzner Cloud, the system sees 1909 MB, a 38 GB disk, Ubuntu 26.04, no swap. Today the smallest plan there is already 2 cores and 4 GB, from 5.99 euros a month, so you get the spare memory anyway.
- Disk space: Hermes alone takes 2.7 GB (it has its own Python and its own Node), the WireCat archive in the test came to 32 MB.
- A ChatGPT or Claude subscription for the model. The model does not run on the server, so the choice barely affects memory.
- A Telegram or WhatsApp account. I used test ones. You sign in once by hand, with a code from Telegram and with a QR code in WhatsApp.

The commands below are for Ubuntu. On another Linux with systemd it should be the same, only the package install will differ.

## Server and swap

While cloud-init sets up a new server (about 15 minutes for me, then it reboots on its own), SSH already answers but won't let you in, `Permission denied (publickey)`. This is not an error. The user doesn't exist yet, you have to wait for the end and the reboot.

If you give the user a password in cloud-init, after the reboot it may turn out to be expired. In a terminal the system just asks you to change it, but commands over SSH without a terminal (that's how scripts and agents work) will fail with `Password change required but no TTY available` until you log in once with `ssh -t` and change the password. Most likely this is `chpasswd: expire`, which cloud-init turns on by default.

I would turn on swap right away, before Hermes. Without it the Hermes installer fails on 2 GB: at the end it builds the web interface, the build grew to 1.3 GB, and the OOM killer killed it. `hermes` itself works after that, but there is no web interface. A plain 2 GB swap file:

```sh
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile
sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

The last line keeps the swap after a reboot. I didn't try the build with swap myself, all the numbers below are without swap. If you don't need the web interface, you can skip this, Hermes works without it.

## Node, tg and wcat

I installed Node through nvm. I had it in cloud-init, and without it you first install nvm itself by its [instructions](https://github.com/nvm-sh/nvm#installing-and-updating). Then:

```sh
source ~/.nvm/nvm.sh && nvm install 24 && npm i -g pnpm
pnpm setup
pnpm add -g @wirecat/tg-cli @wirecat/wirecat --config.minimumReleaseAgeExclude='@wirecat/*'
```

`pnpm setup` has to run before `pnpm add -g`, without it pnpm 12 doesn't know where to put the commands and fails. It writes the path into the shell config, so I would run these commands in a normal SSH session with a terminal. A command over SSH without a terminal doesn't read that config, and `wcat` doesn't show up.

Install tg 0.149.12 or newer. On older versions serve did not start if you answered "no" to the question about writing in setup (I hit this myself on tg). The numbers below were taken on tg 0.149.12.

## Hermes and models

```sh
sudo apt install -y git curl tar coreutils libatomic1
curl -fsSL https://hermesagent.com/install.sh | bash -s -- --non-interactive --skip-browser --skip-computer-use --install-gateway-service
```

I got Hermes 1.0.6. The server ended up with 2 Node versions, mine and the one Hermes brings, and they didn't get in each other's way.

For ChatGPT you sign in with a code that you confirm on your laptop, which is handy on a server with no browser:

```sh
hermes auth add openai-codex
```

Here you have to set the model explicitly. The Hermes default is `anthropic/claude-opus-4.6`, and with a ChatGPT subscription it fails with HTTP 400. I used `gpt-5.6-terra`.

With Claude it's not that simple, you are not allowed to paste a subscription token into a third party tool. But Nous has an official plugin that runs a normal, unmodified Claude Code with your own sign-in, and that is allowed. So you install Claude Code, sign in there and add the plugin:

```sh
curl -fsSL https://claude.ai/install.sh | bash && claude auth login
hermes plugins install claude-subscription-directsdk
```

In Hermes commands the plugin is then called `claude-subscription-directsdk-experimental`, and that's the name you pass to `--provider`. The Claude Code it runs took no more than 136 MB in my measurements.

For Hermes to know about tg and wcat, you install their skills. The command puts the skill into the shared folder `~/.agents/skills` and adds that folder to the Hermes settings:

```sh
tg skill install --for hermes
wcat-wirecat --version
wcat skill install --for hermes
```

`wcat-wirecat --version` is needed once, the first run creates the `wcat` command.

I gave the tasks like this:

```sh
hermes -z "Who is waiting for my reply in Telegram?" --provider openai-codex -m gpt-5.6-terra --yolo
hermes -z "..." --provider claude-subscription-directsdk-experimental -m claude-sonnet-5-5 --yolo
```

`--yolo` means Hermes doesn't ask anything before running commands. That's handy for a test, the risks are below.

## Telegram sign-in and autostart

For the agent to have a fresh archive while you're away, serve runs on the server. It's the background process of tg that saves new messages. For it to come back on its own after a reboot, you need 2 things.

The first is lingering. Without it systemd stops your services when you disconnect from the server. For your own user you don't need sudo:

```sh
loginctl enable-linger
```

The second is keeping the sign-ins to your accounts in a file. By default WireCat puts them into the system keyring, but Ubuntu Server doesn't have one, and even if it did, after a reboot there would be nobody to unlock it. I set this for all the user's processes at once, and the last command makes systemd reread it without a reboot:

```sh
mkdir -p ~/.config/environment.d
echo WIRECAT_CREDENTIAL_STORAGE=file > ~/.config/environment.d/50-wirecat.conf
systemctl --user daemon-reexec
```

Then the sign-in, the first history download and serve. My profile was called `test`, yours will have its own name. The sign-in is interactive, with a code from Telegram, so you do it yourself in the terminal:

```sh
tg test setup --app auto
tg test messages sync --all
tg test server install && tg test server start
```

The sign-in went to `~/.config/tg-cli/credentials.json` with 0600 permissions. I checked the reboot with `sudo systemctl reboot`. About 40 seconds after boot serve was already connected, the sign-ins were read from the file, and I didn't have to do anything by hand. One catch: serve remembers the Node you ran `server install` with, so after you change the Node version you have to install it again.

WhatsApp is added the same way, the sign-in is by QR code:

```sh
pnpm add -g @wirecat/whatsapp-cli
wa skill install --for hermes
wa test setup
wa test messages sync --all
wa test server install && wa test server start
```

## How much memory you need

The test accounts are small: in Telegram 47 chats and 354 messages over 90 days, loaded in 37 seconds, in WhatsApp 32 chats and 815 messages in 123 seconds. The whole archive came to 32 MB.

Then I gave Hermes 3 tasks: which chats were active this week and what people talked about there, who is waiting for my reply, and a search through wcat about meetings and calls. Each one once on Codex (`gpt-5.6-terra` through the ChatGPT subscription) and once on Claude (Sonnet 5.5 through the plugin), first with Telegram only, then with both messengers. I recorded memory once a second.

Here is where it goes:

| What | MB |
| --- | --- |
| System, everything installed, nothing running | 576 |
| tg serve | 230-310 |
| wa serve | 210-225 |
| Hermes during a task | 380-570 |
| A tg or wcat command the agent called | 180-275 |
| History download, `messages sync --all` | up to 280 |

And the totals per run, out of 1909 MB:

| What was running | Peak used, MB | Lowest available, MB |
| --- | --- | --- |
| Telegram only, 6 tasks | 1362 | 546 |
| Telegram and WhatsApp, 6 tasks | 1476 | 432 |

The second messenger added about 0.1 GB to the peak. Between ChatGPT and Claude there's almost no difference in memory, most of it goes to Hermes and serve. The answers looked to the point to me, but I didn't measure quality here. All 12 runs one by one, with timings, are [on the cli-testing page](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/vps-2gb-hermes/README.md).

## Where 2 GB won't be enough

My work machine has an archive of several years, and there one tg serve holds 0.7-0.9 GB. If on the server it took 0.9 instead of 0.3, that's 600 MB more, and the test had 430 to spare, so without swap it may not be enough. But I didn't measure this on the VPS, and on a machine with a lot of memory Node just allows itself more.

Where those 0.9 GB come from I looked at [separately](https://github.com/WireCatLabs/cli-testing/blob/main/performance/store/serve-memory/README.md). It's not a leak but the peak of work that serve repeats all the time. I found and fixed one heavy spot, it kicks in after a big import, and the fix is in tg 0.149.13. But I haven't proved yet that this is what blows up serve on my machine.

By the way, serve saves new messages in all chats, it has no filter by a list of chats yet. If you only need a few chats, you can do without serve and run `tg <profile> messages sync "<chat>"` on a schedule for the ones you need. In theory that takes less memory, but I didn't measure it.

## Security

Sign-ins in a file can be read by any program under the same user, and Hermes with terminal access and `--yolo` is exactly such a program. In the test everything ran under one user, but for a permanent server I would run Hermes under a separate one. I haven't tried that myself.

You stop the agent from sending messages with profile permissions, then it can read but not write:

```sh
tg <profile> config set permissions.messages readonly
```

But an agent with `--yolo` under the same user can also turn this setting back, which is why a separate user matters more here.

If you want the sign-ins in a keyring, that option is described on the page [about the tools on another computer](/en/docs/desktop/remote-computer). But then you have to unlock it with a password after every reboot.

## What I didn't check

- A big archive on this server. The numbers about years of messages are from my machine, not from the VPS.
- The Hermes gateway, that is, talking to the agent through a messenger instead of a command over SSH.
- Long running. The server lived for one day, each task ran once.

And about the 100 dollar Radxa single board computer, where I'm now testing agents with WireCat at home, I'll write separately.

More to read: [installing WireCat](/en/docs/installation), [connecting agents](/en/docs/agents), [Telegram](/en/docs/tg) and [WhatsApp](/en/docs/wa), [searching the archive](/en/docs/search) and [what is stored and where](/en/docs/your-data). If you set this up yourself, tell me how much memory you got, especially with a big archive. And if some step breaks, write to me and I'll take a look.
