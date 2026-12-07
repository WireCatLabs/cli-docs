---
title: "LinkedIn: start here"
description: "A LinkedIn CLI and MCP server: your LinkedIn messages and connections on your computer, through LinkedIn's official API, so your AI agent finds them next to your mail."
---

Find a LinkedIn conversation without opening LinkedIn. Your messages, connections, invitations and profile stay on
your computer, in the same local store as your mail and chats, and your AI agent searches them there with no request
to LinkedIn. The copy comes through LinkedIn's Member Data Portability API, which LinkedIn opens only to members in
the European Economic Area (EEA) or Switzerland.

Before a call, your agent tells you what Alice Example wrote about the pilot, when you connected with her, or which
invitation she sent you. It answers from the copy on your computer and shows where each answer came from.

`lnkd` is a command-line tool for your terminal and an MCP server for apps that connect to MCP servers. Its `sync`
copies your LinkedIn data into the WireCat local store, so `wcat`, the tool that searches across all your sources,
finds a LinkedIn message next to your mail. With a second profile, `lnkd` also publishes a post you wrote, after you
say yes. You need a token from a LinkedIn app you create for yourself.

**On this page:**

1. [What you get](#what-you-get)
2. [How it works](#how-it-works)
3. [Get your LinkedIn token](#get-your-linkedin-token)
4. [Connect and copy your data](#connect-and-copy-your-data)
5. [Post on LinkedIn](#post-on-linkedin)
6. [What it does not do](#what-it-does-not-do)
7. [Find a guide for your task](#find-a-guide-for-your-task)

## What you get

- **Your LinkedIn inbox where your agent can read it.** `chats list`, `messages list` and `search messages` read your
  conversations from the copy on your computer, with the same filters as the other WireCat messenger tools, such as
  `from:me` and `date:>=7d`. They never call LinkedIn.
- **Who someone is before a call.** Their messages, the invitation they sent and the date you connected are in the
  same copy.
- **The whole snapshot, not only the inbox.** Messages, connections, invitations and your profile become records.
  Every other table LinkedIn gives, such as skills and logins, is kept as a document a search finds.
- **New messages within about an hour.** Besides the snapshot, `sync` reads LinkedIn's list of recent changes, at
  most once an hour, as LinkedIn asks.
- **One search for LinkedIn, mail and chats.** `wcat search all` finds a LinkedIn message next to what the other
  WireCat tools copied.
- **Your posts, published by you.** A second profile publishes a post you wrote, with text, a link, a photo or a
  video, and asks before it does.
- **Your agent connected.** Install the tool's skill for a terminal agent such as Claude Code or Codex, or serve the
  tool over MCP to an app that connects to MCP servers. Over MCP an agent never posts or deletes a post.

The token stays in your system keyring, or in a private file where there is no keyring. It is never taken as an
argument, printed or written into a log. Read more in [security](./security.md).

## How it works

- **The official API, with your own app.** No browser session and no scraping. You create a LinkedIn app for
  yourself and paste its token. WireCat has no LinkedIn app of its own and never sees your token.
- **A full copy, round by round.** LinkedIn keeps a snapshot of your data, and `sync` reads it page by page into the
  shared WireCat store on your computer, the local store every WireCat tool uses. A run that nears its time limit stops and
  keeps what it read. The next run goes on from there. A new snapshot round starts at most once a day.
- **Deletions follow LinkedIn, carefully.** Something you delete on LinkedIn leaves the copy after two whole snapshot
  rounds in a row no longer list it, so a snapshot LinkedIn cut short deletes nothing.
- **A profile for each account.** A profile is a name you choose for one LinkedIn account, such as `personal`. Every
  command that uses an account names it first: `lnkd personal chats list`. Posting needs a second profile, such as
  `personal-post`.

## Get your LinkedIn token

You do this once. `lnkd personal session start` shows the same steps before it asks for the token.

1. On the [LinkedIn Developer Portal](https://www.linkedin.com/developers/apps/new), create an app and pick the page
   **Member Data Portability (Member) Default Company**.
2. In the app's **Products** tab, request access to **Member Data Portability API (Member)**.
3. In the [OAuth Token Generator](https://www.linkedin.com/developers/tools/oauth/token-generator), pick the app and
   the scope **r_dma_portability_self_serve**, and copy the token.

Right after you allow access, LinkedIn accepts the token but may not give the data yet. Until then `sync` says that
LinkedIn has not enabled the data. Run it again a few hours later, with the same token. LinkedIn gives no refresh
token: when the token expires, `lnkd` says so and shows these steps again.

## Connect and copy your data

1. Install `lnkd` from npm. It is not in WireCat Desktop yet. You need Node.js 22.16 or a later 22.x, or 24 or
   later. See [install](./installation.md).

```sh
npm install -g @wirecat/linkedin-cli
lnkd doctor
```

2. Sign in. `personal` is a profile. The tool asks for the token, checks it with LinkedIn and keeps it in the
   keyring.

```sh
lnkd personal session start
```

3. Copy your data, see how far the copy is, then read your conversations.

```sh
lnkd personal sync
lnkd personal status
lnkd personal chats list
lnkd personal search messages 'from:anna offer'
wcat search all 'Anna offer'
```

A first `sync` may stop before the whole snapshot is in and say `state: "partial"`. Run the same `sync` again, and it
goes on from where it stopped.

4. Connect your agent. A terminal agent gets the skill:

```sh
lnkd skill install
```

An app that connects to MCP servers gets the server, as described in [use it](./usage.md#agents).

## Post on LinkedIn

LinkedIn does not let the data portability app post, so posting needs a second app and a second profile.

1. On the [LinkedIn Developer Portal](https://www.linkedin.com/developers/apps/new), create a second app with a
   LinkedIn Page you administer.
2. In its **Products** tab, add **Share on LinkedIn** and **Sign In with LinkedIn using OpenID Connect**.
3. In the [OAuth Token Generator](https://www.linkedin.com/developers/tools/oauth/token-generator), pick that app and
   the scopes **openid**, **profile** and **w_member_social**, and copy the token. It lasts 60 days.
4. Sign in with it on its own profile, then post.

```sh
lnkd personal-post session start
lnkd personal-post posts create --text 'Version 2 is out' --visibility connections
```

`--visibility` is required, `connections` or `public`. `lnkd` shows the post and asks before it publishes, and
`--dry-run` sends nothing. A post carries one link, one photo or one video. Text and video posts are tried on a real
account. Link and photo posts follow LinkedIn's docs and are not tried yet. LinkedIn's API terms forbid automated
posting, so `lnkd` posts one post per command you type, with no schedule and no posting by an agent over MCP.

## What it does not do

- It never sends a message, accepts an invitation or changes your profile.
- It never opens LinkedIn in a browser or reads its cookies.
- It never looks up other people's profiles. It reads only the data LinkedIn holds for the token's own member.
- It does not work for members outside the EEA and Switzerland. They can download their LinkedIn archive and
  [load it into the store](/en/docs/load-exports#linkedin) instead.
- It is not in WireCat Desktop yet.

## Find a guide for your task

| Task | Guide |
|---|---|
| Install or update the tool | [Install](./installation.md) |
| Learn how a command is built and connect an agent | [Use it](./usage.md) |
| Find a command or an option | [Commands](./commands.md) |
| Change a setting or a permission | [Settings](./configuration.md) |
| Fix an error | [When something goes wrong](./troubleshooting.md) |
| Learn what the tool keeps and sends, and delete your copy | [Security](./security.md) |
| Choose between the API and LinkedIn's archive | [Compared with LinkedIn's archive](./compare.md) |
