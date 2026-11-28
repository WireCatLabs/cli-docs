---
title: "WireCat roadmap"
sidebarTitle: "Roadmap"
description: "What WireCat builds next: the Desktop app, search and memory, new sources and verified sign-in."
---

WireCat brings your context together in one place. Messages, meetings, files, notes and tasks
usually live in separate apps, so an agent sees only one part of a discussion at a time. We
connect these sources and link them by people and topics, so your agent can answer with the
whole picture and show where each fact came from. How the data fits together is described in the
[data model](./data-model.mdx).

This page lists what we build next. A planned item is not an available feature, and the order
can change. There are no promised dates. What already works is in [features](./features.mdx).

**You can shape this roadmap.** Suggest a source or a feature, tell us what you need first, or discuss an item
in the [WireCat Discord](https://discord.gg/DebENqbRrJ). We read every request there and use them to decide
what comes next.

## Recently added

- **[Google Calendar](./gcal/usage.md)**: your agent sees your events, reminds you of meetings and finds them next to
  the chats and notes about them.
- **[OpenClaw and Hermes](./agents.mdx#openclaw)**: both agents use the WireCat tools through their skills.
- **[Bitrix24](./b24/usage.md)**: your deals, leads, contacts and companies, searchable next to your messages.
- **[Asterisk](./pbx/usage.md)**: the calls of your Asterisk or FreePBX phone system, transcribed on your computer
  and searchable next to your messages.
- **[Notion](./notion/index.md)**: your Notion pages and databases on your computer, searchable offline next to your
  messages.
- **[Yandex Disk](./ydisk/index.md)**: the text of the Disk folders you choose on your computer, searchable offline,
  the files on the Disk listed, uploaded, moved and shared when you allow it, chosen folders or the whole Disk kept the
  same on your computer and on the Disk, both ways, with edits from both sides merged, notes, spreadsheets and Word
  documents edited in place with their formatting kept, and the Disk opened as a read-only folder.
- **[amoCRM and Kommo](./amo/index.md)**: your own deals and their clients on your computer, with what changed since
  yesterday, searchable next to your messages.
- **[WordPress](./wordpress/index.md)**: the posts and pages of your WordPress site on your computer, searchable
  offline, and drafts written and published when you allow it.
- **[Linear](./linear/index.md)**: your Linear issues, projects and comments on your computer, readable offline, and an
  issue you take on kept as your task.
- **[Attio](./attio/index.md)**: your deals and the people and companies they name on your computer,
  searchable next to your messages, with everyone else in Attio found live.
- **[HubSpot](./hubspot/index.md)**: your HubSpot deals with their contacts and companies on your computer, with what
  changed since yesterday, searchable next to your messages.
- **[Slack](./slk/index.md)**: your channels, DMs and threads read and searched by your agent as you, with what is
  unread in one answer.
- **[Google Meet](./google-meet.mdx)**: your Meet calls with who joined and the transcript, linked to the calendar
  event and kept on your computer after Google deletes them.
- **[Clients in WireCat Desktop](./desktop/clients.mdx)**: the people and companies you work with and your deals with them,
  with the chats, mail and meetings about each one.
- **Backups in WireCat Desktop**: **Back up now** saves a copy of everything WireCat keeps on your computer, and you can
  restore it from the app.

Everything that works today is in [features](./features.mdx).

## Next

### In WireCat Desktop

- **Notes**: read and write your notes in the app and link them to people and messages.
- **Community tools**: the first tool made by someone outside WireCat, listed in the app next to ours.

### Search and memory

Search by meaning already works on your computer for messages, notes, mail and Drive documents, together with word
search. See [how search works](./search-architecture.mdx). Next it gets better at these.

- **Better answers to questions in your own words**: a reworded question puts the right note, document or message
  near the top more often. In our note tests that happens for 2 of 5 reworded questions today.
- **Meetings in every search**: Zoom meetings are searchable in Zoom already. A search across all your sources will
  show what was decided on a call next to the messages and mail about it.
- **One person across sources**: you link a person's accounts by hand today. People with the same email address in
  Telegram, mail and Zoom will become one person, and the app gets a People page. You can always undo a merge.
- **Links between things**: the tools already find names, phone numbers and documents in messages. Next they link
  each one to the person or company it belongs to, so your agent can go from a note to a person to their documents.
- **Topics found for you**: tags you add by hand work today. Suggested tags for notes, documents and messages will
  find a topic even where you did not tag it.
- **Automatic digests**: the morning digest in wcat already lists what is new. It becomes a short text in
  your language about your chats, mail and meetings, and it comes to you on the schedule you choose.
- **Memory that keeps up**: memories your agent proposes already wait for your review. Next a memory is marked when
  the source behind it changes, with an update for you to confirm.

### Trust

- **Verified apps**: WireCat's sign-in apps for Google, Microsoft and Zoom pass each company's review. Google stops
  showing its warning screen, and Zoom no longer needs an app of your own.

### After that

- **More messengers and meetings**: Microsoft Teams for messages and meetings, and Slack huddles.
- **GitHub**: pull request descriptions, issues and projects.

## Later

- **Code in GitHub**: search by meaning over the code itself and, separately, over what each change was for.
- **Confluence.**
- **Task trackers**: Jira, Todoist and TickTick.

## Each tool's plans

- [Telegram roadmap](./tg/roadmap.md)
- [MAX roadmap](./max/roadmap.md)
- [Zoom roadmap](./zm/roadmap.md)
- [Google Drive roadmap](./drive/roadmap.md)
- [Notion roadmap](./notion/roadmap.md)
- [Google Calendar roadmap](./gcal/roadmap.md)
- [Mail roadmap](./mail/roadmap.md)
- [Bitrix24 roadmap](./b24/roadmap.md)
- [amoCRM roadmap](./amo/roadmap.md)
- [Attio roadmap](./attio/roadmap.md)
- [HubSpot roadmap](./hubspot/roadmap.md)
- [Yandex Disk roadmap](./ydisk/roadmap.md)
- [Asterisk roadmap](./pbx/roadmap.md)
- [WordPress roadmap](./wordpress/roadmap.md)
- [Linear roadmap](./linear/roadmap.md)
- [wcat roadmap](./wcat/roadmap.md)
- [Files roadmap](./files/roadmap.md)
- [WhatsApp roadmap](./wa/roadmap.md)
- [Slack roadmap](./slk/roadmap.md)

To suggest a source or feature, open an issue in the tool’s GitHub repository.
