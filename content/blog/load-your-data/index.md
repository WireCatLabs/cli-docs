---
title: "How to get everything you have into WireCat"
description: "Services sync on their own, and LinkedIn, WhatsApp and Telegram exports, your own tables and folders of documents load with one command."
date: 2026-12-01
tags: [release-notes, cli]
author: viacheslav-ptsarev
draft: false
---

Exports from LinkedIn, WhatsApp and other apps now load into WireCat with one command and no preparation, and tg puts a Telegram Desktop export straight into your own Telegram history. It all stays on your computer, and your agent searches it together with your chats. Below is every way data gets into WireCat at all.

## Services sync on their own

If a service has a WireCat tool, there is nothing to load. tg and wa copy your chats, mail copies your email, a CRM tool such as HubSpot copies deals with their contacts, and so on. Connect once, and each `sync` after that loads only what is new. WireCat Desktop shows every tool on the Tools page.

Everything else is loaded by `wcat records import`. It reads a file on your computer and sends it nowhere. It always comes with a pair, `wcat records check` with the same arguments, which shows what would be added and what would be skipped, and writes nothing.

## Exports from other apps

Almost any app can give you a copy of your data. wcat works out from the files what it is looking at, and puts the data into an import account with a name you choose, for example `import:linkedin`. Each export gets its own name, so you can search it on its own and remove it with one command.

| Export | Command |
| --- | --- |
| LinkedIn archive (`.zip` or its folder) | `wcat records import Basic_LinkedInDataExport.zip --account import:linkedin` |
| Google Contacts (Google CSV) | `wcat records import contacts.csv --account import:google --region es` |
| Address book `.vcf` | `wcat records import contacts.vcf --account import:contacts --region es` |
| Calendar (`.ics` or a `.zip` of them) | `wcat records import calendar-export.zip --account import:calendar` |
| WhatsApp chat (`.zip` or `.txt`, as your phone gives it) | `wcat records import 'WhatsApp Chat - Lena Ortiz.zip' --account import:whatsapp --me 'Noor Haddad'` |

`--region` is for numbers without a `+`. Without it such a number is kept, but nobody can be found by it. Loading the same file again changes nothing. People are linked to the ones you already have by email address, phone number or profile page, and never by name alone, because that makes it easy to merge two different people. The one exception is WhatsApp, whose export holds names only, so the people from a chat stay inside its own import account.

**LinkedIn.** Connections become people with a profile page and a job title, companies become organizations, and conversations become messages. From 20 December LinkedIn drops email addresses, companies and job titles from the connections file, so it is better to request your archive before that date. It takes from 10 minutes to a day to prepare, and the link to it lives for 72 hours. An archive you request after 20 December goes into a new account, for example `import:linkedin-2027`. In the old account it would remove the companies from your contacts.

**WhatsApp.** A chat export has no time zone, and it is not always clear which part of a date is the day and which is the month. `--me` with your name as the chat writes it marks your messages as sent by you. If the dates don't show the order, `check` asks for `--date-order dmy` or `mdy`, wcat does not guess here, and `--timezone Europe/Madrid` sets the zone. Without `--me` every message counts as received. A `.txt` file without the archive loads with the same command. The chat lives in its own import account, apart from the history that wa syncs.

**Calendar.** A repeating event is kept as one event with its repeat rule, not as a copy for every date, and attendees with an email address become people.

## Telegram loads into your profile

A Telegram Desktop export in JSON format is your own history, so tg loads it, into the profile of the account it was made from.

```sh
tg personal import ~/Downloads/Telegram/result.json --dry-run
tg personal import ~/Downloads/Telegram/result.json --yes
```

`personal` here is the name of your tg profile, put in your own. Messages land the same way sync puts them, so the next `sync` adds no copies. Chats you have left load too. They are not in the chat list, but search finds them. Attachments are only named, the files themselves are not copied, and a file of up to 256 MB is read. tg refuses an export of a different account.

## Your own tables

If the data is in no service at all, you can put it into a table. A template gives you the columns:

```sh
wcat records templates show person > people.csv
```

There are templates for people, companies, messages and more, and `wcat records templates list` shows them all. Several tables in one folder load in one run, together with the links between files. For example, the sender from `messages.csv` is found in `people.csv`, and a person's company in `companies.csv`. You can also give the sender as just an email address or a phone number, and then you don't need `people.csv` at all. A JSON file with a list of rows works the same way as a CSV. A file in the folder whose name does not name a kind of record, for example `README.txt`, stops the whole load before anything is written.

```sh
wcat records check ./crm-export --account import:crm
wcat records import ./crm-export --account import:crm
```

`check` names the file, line and column of every error, so you can fix the cell and check again:

```text
refused messages.csv:3 kind: fields.kind is one of sms, chat, email, linkedin, whatsapp, facebook, other (record.invalid)
```

## A folder of documents and recordings

files loads PDF, Word, Markdown and `.vtt` and `.srt` transcripts.

```sh
files import ~/Documents/contracts --account import:contracts
```

Each file becomes a document. Running it again updates only the files that changed, and a file you removed from the folder stays in WireCat. With `--transcribe` files also transcribes recordings with a local speech model, and nothing leaves your computer. You download the model once (about 670 MB), and `.m4a` and `.wav` also need ffmpeg. `files sources add` adds a single web page or a single file.

## From n8n

If your leads and deals already go through n8n, you can send them straight to wcat. The `@wirecat/n8n-nodes-wirecat` node installs in n8n through Settings → Community Nodes. In it you pick a lead, deal, person or company and map the fields, with no JSON to build by hand. The same ID sent again updates the record instead of making a copy, so you can safely turn on retry on error in n8n. There is no API key. n8n registers with wcat, and you type in once the code that wcat shows. The node can read too, for example search everything in wcat for an AI Agent in n8n.

For this n8n must reach wcat over HTTPS, for example through Tailscale Funnel:

```sh
wcat mcp server start --public-url https://laptop.example.ts.net
```

The [node's README](https://github.com/WireCatLabs/n8n-nodes-wirecat) explains the setup. `wcat records clear --account n8n:site --yes` removes test data, so it is better to give each workflow its own account.

## In WireCat Desktop

In the next version of Desktop the Storage page gets a Load an export block. You choose a file or a folder, type the account name, press Check and see what would be added and what wcat skipped, and then press Import. For a Telegram Desktop export it shows the tg command to run in a terminal.

## Find what you loaded and remove it

```sh
wcat search people 'Mira Olsen'
wcat search all 'harbour drawings' --source import:linkedin
```

Each result names the account it comes from. If you loaded something into the wrong place, `wcat records clear --account import:linkedin` first only counts what it would remove, and with `--yes` it removes it. People you gave a tag or a task, or whom another source knows, stay. A Telegram export becomes part of your tg history, and it can't be removed this way.

## How to get it

You need wcat 3.10.5, tg 0.144.1 and files 0.6 or newer. In WireCat Desktop press Update all on the Tools page, or in a terminal run `wcat upgrade`, `tg upgrade` and `files upgrade`. How to request each export and what it does not keep is on the [Load your exports](/en/docs/load-exports) page.
