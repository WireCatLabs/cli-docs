---
title: "WireCat Desktop 0.12: search your messages and mail from any window"
description: "One shortcut in any program opens a search over your messages, mail and notes. memo is now called wcat, and notes moved to files. Tools take much less disk space, a failed update rolls back, and Contacts has People, Bots and Organizations tabs."
date: 2026-12-03
tags: [release-notes, search]
author: viacheslav-ptsarev
draft: false
---

WireCat Desktop installs the WireCat tools, signs you in and gives your AI agent your chats, mail, meetings, documents and notes. It all stays on your computer. From 0.9 to 0.12 it got quick search, which opens with one shortcut from any program. memo is now called wcat and notes moved to a new tool, files. Desktop moves you over in a couple of clicks, and if you connected something by hand, you need to change a few things. Your tools also take much less disk space, and a failed update no longer leaves you without a tool.

## Search from any program

**Quick search.** Search your messages, mail and notes from one field, without switching to the app. Press Ctrl+Alt+Shift+Space (Cmd+Option+Shift+Space on macOS) in any program, even with WireCat minimised or behind other windows, and a search window opens. Inside the app Ctrl+K (Cmd+K on macOS) opens the same window.

Results show up from the first letter, in groups such as People, Messages and Mail, three in each, and the rest wait behind a Show more row. Each result says where it comes from, for example Telegram or Email.

Pick one with the arrow keys and Enter opens it where it lives. A message opens in its chat, an email in its thread, and a person in Contacts. You can read a note right in the search window, and Esc takes you back to the list.

You can change the shortcut or turn it off in Settings, on the **WireCat** tab, under **Quick search**. On Linux with Wayland an app cannot take a key in every program, so the same place shows a command you can bind to a key in your system's keyboard settings.

## memo is now wcat, and notes live in files

**memo is now wcat.** It still finds what you know about a person or a project across your messages, mail and notes. It installs as `@wirecat/wirecat` and the command is now `wcat`, for example `wcat search all 'holiday'`.

**Notes moved to files.** Notes folders, Obsidian vaults and importing PDF or Word files now belong to a new tool, files (`@wirecat/files-cli`). `wcat search notes` still finds your notes next to your messages and mail.

**The old names have no alias.** There is no `memo` command anymore. If a script or an agent prompt runs `memo`, change it to `wcat`, or to `files` for notes, folders and import. When Desktop connects an agent, it registers the MCP server under its new name, `wirecat`. It still lists an old `memo` entry so you can remove it. If you connected an AI app by hand, change `memo mcp serve` to `wcat mcp serve` in its MCP settings.

**Update all your WireCat tools the same day.** The first run of wcat moves the shared store to a new format, and an old version of any WireCat tool won't open it until you update it.

**Moving takes a couple of clicks.** On a new computer the first-run setup already has wcat and Files checked. If you set up Desktop earlier, it offers the base set, with both checked, and you only need to say yes. If memo is still installed, the Tools page offers **Replace memo**. Desktop installs Files if you have notes folders, then wcat, and removes memo. At a terminal `memo upgrade` does the same. Either way, wcat's first run moves memo's settings, keys and timers.

## Tools take less space

**Shared files are kept once.** Desktop now installs tools with its own copy of pnpm, and files that several tools use sit on the disk only once. Six tools took about 1.9 GB and now take about 600 MB. You don't need to install pnpm yourself.

**Tools installed with npm move by themselves.** On a tool's next update, Desktop installs the new version its own way, checks that it works, moves the tool's background service to it and only then removes the npm copy. If a step fails, the old copy stays and keeps working. A copy Desktop could not remove is listed on the tool's row with the command to remove it.

**A failed update rolls back.** If a new version fails its check, Desktop installs it once more, and if that fails too, it puts back the version you had. Updates also stop leaving old files behind. Each one used to leave 40 to 90 MB.

## Contacts in tabs, and Slack

**Contacts in three tabs.** See people, bots and organizations apart, on the People, Bots and Organizations tabs, and each sender is on one of them. The help next to the Not known filter says who lands there and how a person moves to Known. The [Contacts guide](/en/docs/desktop/contacts) explains how WireCat sorts people.

**Slack.** Add Slack on the Tools page and sign in right in the window. Your agent can then read and search your channels, direct messages and threads.

## Smaller things

- **One-click updates on Linux.** If WireCat came from apt.wirecat.dev, updating from the app installs the new version right away. The system asks for your password in its own window.
- **Logs, Agents and Tools open faster** when you come back to them within a couple of minutes.
- **Retired tools are flagged.** When npm retires a tool, Desktop hides it if you don't have it, and marks it **Deprecated** with npm's message if you do.
- **Meetings without a link of their own show again** on the Meetings page. If one still can't be opened, the page says how many are not shown and why.

## Get it

If you already have Desktop, the app offers the update itself. If you're new, download WireCat from [wirecat.dev/download](/en/download) for macOS, Windows or Linux. Quick search needs wcat, and search from the first letter needs wcat 3.5 or newer. With an older wcat the window runs the full search. At a terminal, `wcat upgrade` updates wcat.

The [Desktop guide](/en/docs/desktop) covers each page, every version from 0.9.0 to 0.12.0 has its own [release notes on GitHub](https://github.com/WireCatLabs/wirecat-desktop/releases), and the tools themselves are described in the [wcat](https://github.com/WireCatLabs/wirecat) and [files](https://github.com/WireCatLabs/files-cli) repositories.

Ideas for what to build next go on [the ideas page](/en/ideas), and questions to [Discord](https://discord.gg/DebENqbRrJ) or [GitHub](https://github.com/WireCatLabs/wirecat-desktop/issues). I read all of it.
