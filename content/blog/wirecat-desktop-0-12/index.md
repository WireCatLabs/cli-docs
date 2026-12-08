---
title: "WireCat Desktop 0.12: your data, a page for every company, and search from any window"
description: "Tell WireCat once who you are and which company is yours, and every agent reads it before it writes for you. Every company now has its own page, and one company from different imports becomes one record. Search over your messages and mail opens from any program, memo is now called wcat, and tools take much less disk space."
seoTitle: "WireCat Desktop 0.12: company pages, search from any window"
seoDescription: "Tell WireCat once who you are and your company, and every agent reads it. Each company gets one page, and search over your messages and mail opens anywhere."
date: 2026-12-03
tags: [release-notes, search]
cover: ./cover.jpg
coverAlt: "Desktop 0.12. On light lilac paper, a screenshot of the Your data page, and an ink cat in a blue apron sits on the top edge, tail hanging down"
author: viacheslav-ptsarev
draft: false
---

WireCat Desktop installs the WireCat tools, signs you in and gives your AI agent your chats, mail, meetings, documents and notes. It all stays on your computer. You no longer have to explain to your agent every time who you are and what your company does. You write it once, and every agent you connect reads it before it writes for you.

Ask your agent to draft a proposal for a client or a reply to a supplier, and it can start from your role and from that company's history: who works there, which deals are open, what was said last. And a company that sits in your CRM and in an import is now one record, and you can see what it was built from. From 0.9 to 0.12 Desktop also got quick search from any program, memo became wcat, and tools take much less disk space.

These last days I mostly worked on companies, so I start with them.

1. [Your data: who you are and which company is yours](#1-your-data-who-you-are-and-which-company-is-yours)
2. [Every company has its own page](#2-every-company-has-its-own-page)
3. [One company from several CRMs and imports](#3-one-company-from-several-crms-and-imports)
4. [Search from any program](#4-search-from-any-program)
5. [memo is now wcat, and notes live in files](#5-memo-is-now-wcat-and-notes-live-in-files)
6. [Tools take less space](#6-tools-take-less-space)
7. [Contacts in tabs, and Slack](#7-contacts-in-tabs-and-slack)
8. [Comments in your CRM and transcription through your own key](#8-comments-in-your-crm-and-transcription-through-your-own-key)
9. [Smaller things](#9-smaller-things)
10. [Coming next](#10-coming-next)
11. [Get it](#11-get-it)

## 1. Your data: who you are and which company is yours

Settings have a new tab, **Your data**. You write a few lines about yourself and your company, add files such as your CV or a company deck, and choose a folder of documents (files and folders need the Files tool). There you also add your company's website domains, your role and your position. WireCat uses the domains to tell your clients from your suppliers, and it no longer takes your own company for a client.

![The Your data tab in Settings: your name, a few lines about you and a CV](./your-data-en.webp "Fill it in once, and agents read it from then on.")

If WireCat does not know yet which company is yours, the Clients page asks. Pick it from the companies WireCat already has, or type its name.

The same works in the terminal. With `wcat owner show` an agent gets who you are and what your companies do in one read. You change your name and the text about you with `wcat owner update`, and add, change or remove your companies with `wcat owner organizations`. A domain you don't need goes like this:

```bash
wcat owner organizations update organization:12 --remove-domain old-site.example
```

Only you can change this. An agent in a terminal has to add `--as-owner`, and the command then asks you for permission, and over MCP an agent can only read. Details are on the [Your data](/en/docs/your-data) page.

## 2. Every company has its own page

The Clients page has a new tab, **Companies**. It lists every company WireCat knows and marks which are clients, suppliers or partners and where you work yourself. Your own company has its own mark. Each row shows the domain, how many people work there and how many deals are open. You can filter the list, or find a company by name.

![The Companies tab on Clients: each company's category, people and open deals](./companies.webp "Companies from your CRM, imports and mail in one list.")

Open any company, and its page shows its people with their roles, deals and leads by the stages of your pipeline, the latest messages and meetings of its people, invoices, files and so on.

A person's card in Contacts now shows where they work, whom they report to and which deals they are on. If your CRM put someone in the wrong place or they left, fix it right there: confirm, change the role, or mark that the link has ended. Your edit wins over what came from the CRM.

## 3. One company from several CRMs and imports

A common case: a client is in your CRM, and the same client is again in a spreadsheet you exported from an old CRM. Until now those were 2 companies, and your agent saw half of the story. Now WireCat joins them into one at the end of every import (`wcat records import`). Duplicates you already have join at your first import after you update wcat. A CRM's own sync will join them too, once the Bitrix24, amoCRM and HubSpot tools get their next updates.

The rules:

- the same website or company mail domain, tax id or registration number joins them at once
- the same name and a shared person or phone joins them too
- the same name alone joins nothing, and the pair waits for you in review (`wcat review kind:organization_merge`)

I made the last rule careful on purpose. There can be a dozen companies called Alpha, and I would rather ask you once more than glue them together silently.

![A company page: merged from 3 sources, each merge with its reason and an Undo merge button](./company-merged.webp "You can see what a company was built from, and undo any merge.")

A company's page shows which accounts it was built from and which companies were merged into it. Each merge says why and who made it, WireCat or you. If a merge was wrong, click **Undo merge** and confirm. The company is on its own again, with its people and deals, and what was added after the merge stays where it is. In the terminal, `wcat organizations merge` and `wcat organizations unmerge` do the same. Only you can merge by hand.

The limit of 500 companies is gone too, the list now loads 100 at a time and pages to the end.

## 4. Search from any program

**Quick search.** Search your messages, mail and notes from one field, without switching to the app. Press Ctrl+Alt+Shift+Space (Cmd+Option+Shift+Space on macOS) in any program, even with WireCat minimised or behind other windows, and a search window opens. Inside the app Ctrl+K (Cmd+K on macOS) opens the same window.

Results show up from the first letter, in groups such as People, Messages and Mail, three in each, and the rest wait behind a Show more row. Each result says where it comes from, for example Telegram or Email.

Pick one with the arrow keys and Enter opens it where it lives. A message opens in its chat, an email in its thread, and a person in Contacts. You can read a note right in the search window, and Esc takes you back to the list.

You can change the shortcut or turn it off in Settings, on the **WireCat** tab, under **Quick search**. On Linux with Wayland an app cannot take a key in every program, so the same place shows a command you can bind to a key in your system's keyboard settings.

## 5. memo is now wcat, and notes live in files

**memo is now wcat.** It still finds what you know about a person or a project across your messages, mail and notes. It installs as `@wirecat/wirecat` and the command is now `wcat`, for example `wcat search all 'holiday'`.

**Notes moved to files.** Notes folders, Obsidian vaults and importing PDF or Word files now belong to a new tool, files (`@wirecat/files-cli`). `wcat search notes` still finds your notes next to your messages and mail.

**The old names have no alias.** There is no `memo` command anymore. If a script or an agent prompt runs `memo`, change it to `wcat`, or to `files` for notes, folders and import. When Desktop connects an agent, it registers the MCP server under its new name, `wirecat`. It still lists an old `memo` entry so you can remove it. If you connected an AI app by hand, change `memo mcp serve` to `wcat mcp serve` in its MCP settings.

**Update all your WireCat tools the same day.** The first run of wcat moves the shared store to a new format, and an old version of any WireCat tool won't open it until you update it.

**Moving takes a couple of clicks.** On a new computer the first-run setup already has wcat and Files checked. If you set up Desktop earlier, it offers the base set, with both checked, and you only need to say yes. If memo is still installed, the Tools page offers **Replace memo**. Desktop installs Files if you have notes folders, then wcat, and removes memo. At a terminal `memo upgrade` does the same. Either way, wcat's first run moves memo's settings, keys and timers.

## 6. Tools take less space

**Shared files are kept once.** Desktop now installs tools with its own copy of pnpm, and files that several tools use sit on the disk only once. Six tools took about 1.9 GB and now take about 600 MB. You don't need to install pnpm yourself.

**Tools installed with npm move by themselves.** On a tool's next update, Desktop installs the new version its own way, checks that it works, moves the tool's background service to it and only then removes the npm copy. If a step fails, the old copy stays and keeps working. A copy Desktop could not remove is listed on the tool's row with the command to remove it.

**A failed update rolls back.** If a new version fails its check, Desktop installs it once more, and if that fails too, it puts back the version you had. Updates also stop leaving old files behind. Each one used to leave 40 to 90 MB.

## 7. Contacts in tabs, and Slack

**Contacts in three tabs.** See people, bots and organizations apart, on the People, Bots and Organizations tabs, and each sender is on one of them. Organizations here are company mailboxes that write to you, while companies with their people and deals live on the Companies tab of Clients. The help next to the Not known filter says who lands there and how a person moves to Known. The [Contacts guide](/en/docs/desktop/contacts) explains how WireCat sorts people.

**Slack.** Add Slack on the Tools page and sign in right in the window. Your agent can then read and search your channels, direct messages and threads.

## 8. Comments in your CRM and transcription through your own key

**Comments in Bitrix24 and amoCRM.** Your agent can now leave a comment in your CRM. In Bitrix24 it is a comment on a deal, a lead, a contact or a company. It can be bound to several records at once, so it shows in each one's timeline. In amoCRM it is a note on one deal, contact or company.

```bash
b24 work activities create comment --subject deal:12 --text "Asked for a discount"
```

If the profile copies activities, the comment goes into the local copy at once and does not show twice after a sync. And if you deny `activities.create`, an agent cannot leave a comment at all.

**Call transcription through your own key.** Zoom recordings and Beeline calls can now be transcribed through OpenAI, not only on your computer. Your own service with an OpenAI-compatible API works too, if it is chosen as WireCat's shared AI model. The key is kept with that model, you save it once with `wcat models ai set openai`, and transcription itself is turned on in the profile:

```bash
zm work config set transcribe_engine openai
```

By default everything is still transcribed locally and nothing leaves your computer. If a transcription through the service fails, the error says why (the key was refused, no credit left, no such model) and which command fixes it. Only you can change these settings, and an agent over MCP is refused.

## 9. Smaller things

- **One-click updates on Linux.** If WireCat came from apt.wirecat.dev, updating from the app installs the new version right away. The system asks for your password in its own window.
- **Logs, Agents and Tools open faster** when you come back to them within a couple of minutes.
- **Retired tools are flagged.** When npm retires a tool, Desktop hides it if you don't have it, and marks it **Deprecated** with npm's message if you do.
- **Meetings without a link of their own show again** on the Meetings page. If one still can't be opened, the page says how many are not shown and why.

## 10. Coming next

**Who you are in HubSpot.** Desktop already has it: after you sign in to HubSpot, it asks who you are in that account, so a sync pulls your deals and the deals nobody owns, not the whole account. It never picks anyone for you. It starts working when the next HubSpot tool update is out. Until then signing in works as before.

**Rules for recorded calls.** wcat now has rules for recorded calls and meetings: which sources to take, what to do with them and with which model, how many tokens a day they may spend and so on. For now you can only save and check them (`wcat recordings rules`), and they start running in the next releases.

## 11. Get it

If you already have Desktop, the app offers the update itself. If you're new, download WireCat from [wirecat.dev/download](/en/download) for macOS, Windows or Linux. Quick search needs wcat, and search from the first letter needs wcat 3.5 or newer. Company pages need wcat 3.10.14 or newer, and Desktop offers that update too. At a terminal, `wcat upgrade` updates wcat.

The [Desktop guide](/en/docs/desktop) covers each page, every version from 0.9.0 to 0.12.6 has its own [release notes on GitHub](https://github.com/WireCatLabs/wirecat-desktop/releases), and tool changes are in their CHANGELOGs: [wcat](https://github.com/WireCatLabs/wirecat/blob/main/CHANGELOG.md), [files](https://github.com/WireCatLabs/files-cli/blob/main/CHANGELOG.md), [Bitrix24](https://github.com/WireCatLabs/bitrix24-cli/blob/main/CHANGELOG.md), [amoCRM](https://github.com/WireCatLabs/amo-cli/blob/main/CHANGELOG.md), [Zoom](https://github.com/WireCatLabs/zoom-cli/blob/main/CHANGELOG.md) and [Beeline](https://github.com/WireCatLabs/beeline-cli/blob/main/CHANGELOG.md).

If your companies merged the wrong way, tell me on [Discord](https://discord.gg/DebENqbRrJ) or on [GitHub](https://github.com/WireCatLabs/wirecat-desktop/issues). I will tune the merge rules on real cases. Ideas for what to build next go on [the ideas page](/en/ideas). I read all of it.
