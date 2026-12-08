---
title: "Load almost any of your data into WireCat"
description: "LinkedIn and WhatsApp exports, your own tables, folders of documents and so on now load into WireCat with one command, and loading again adds no duplicates. Your agent searches them together with your chats and mail."
seoDescription: "Load LinkedIn and WhatsApp exports, tables and document folders into WireCat with one command, no duplicates. Your agent searches them with your chats and mail."
date: 2026-12-01
tags: [release-notes, cli]
cover: ./cover.jpg
coverAlt: "Load 17, templates for your tables. On light lilac paper, a terminal that imports a LinkedIn export, and an ink cat in a blue apron climbs the left edge with a mouse on its head"
author: viacheslav-ptsarev
draft: false
---

You can now load almost any of your data into WireCat, and your agent will search it together with your chats and mail. For example a LinkedIn archive with your connections and messages, a table from an old CRM or a folder of contracts and so on. There are many formats - app archives as they are, CSV, JSON, PDF, audio. It all stays on your computer.

After that your agent answers questions that used to hit a wall because the data sat in another app. For example who from LinkedIn wrote to you about hiring, or who you met last spring.

I think a lot of people will want to export their LinkedIn and search it properly, so I made it simple. One command is usually enough. If you load the same file again, nothing changes, and a person from different exports with the same email or phone is one person. Below I show which command loads what, how to prepare your own table and what to do if your service is missing.

1. [What you can load and how](#1-what-you-can-load-and-how)
2. [App exports in one command](#2-app-exports-in-one-command)
3. [Your own tables and the links between them](#3-your-own-tables-and-the-links-between-them)
4. [Documents, call recordings and n8n](#4-documents-call-recordings-and-n8n)
5. [Why there are no duplicates and how to remove extra data](#5-why-there-are-no-duplicates-and-how-to-remove-extra-data)
6. [If your service is missing](#6-if-your-service-is-missing)

## 1. What you can load and how

If a service has a WireCat tool, you don't need to load anything. tg and wa copy your messages on their own, mail fetches your email, and a CRM like HubSpot brings deals with their contacts and so on. You connect it once, and after that every `sync` loads only what's new. You can see all the tools in WireCat Desktop on the Tools page.

For everything else there are 3 commands, and which one to use depends on what you have:

| What you have | What loads it | Format |
| --- | --- | --- |
| An app export: LinkedIn, Google Contacts, a calendar, WhatsApp | `wcat records import` | as the app gives it, `.zip`, `.csv`, `.vcf`, `.ics`, `.txt` |
| A Telegram Desktop export | `tg <profile> import` | `result.json` |
| Your own data: people, companies, deals, messages, meetings | `wcat records import` | CSV from a template, or JSON |
| Documents and recordings | `files import` | PDF, Word, Markdown, `.vtt`, `.srt`, audio |

All three read the file on your computer and send it nowhere. A load through wcat goes into its own import account (it's just a name you give the load, for example `import:linkedin`), so you can search it separately and remove it with one command. A Telegram export goes straight into your tg history, more on that below.

## 2. App exports in one command

Almost any app can give you a copy of your data, and wcat works out from the files what it's looking at, so there's nothing to prepare. For example a LinkedIn archive:

```sh
wcat records check Basic_LinkedInDataExport.zip --account import:linkedin
wcat records import Basic_LinkedInDataExport.zip --account import:linkedin
```

`check` writes nothing, it only shows what will be added and what will be skipped, and `import` does the actual loading. After that your search has your connections with their job title and profile page, their companies and your messages.

By the way, from 20 December LinkedIn removes email, companies and job titles from the connections file, so it's better to request the archive before that date. It takes from 10 minutes to a day to prepare, and the link lives for 72 hours. If you request an archive after 20 December, load it into a new account, for example `import:linkedin-2027`, otherwise in the old one it will remove the companies from your connections.

The others work the same way:

| Export | Command |
| --- | --- |
| Google Contacts (Google CSV) | `wcat records import contacts.csv --account import:google --region es` |
| An address book `.vcf` | `wcat records import contacts.vcf --account import:contacts --region es` |
| A calendar (`.ics` or a `.zip` of them) | `wcat records import calendar-export.zip --account import:calendar` |
| A WhatsApp chat (`.zip` or `.txt`) | `wcat records import 'WhatsApp Chat - Lena Ortiz.zip' --account import:whatsapp --me 'Noor Haddad'` |

`--region` is for numbers without a `+`. Without it such a number is saved, but you can't find the person by it. For WhatsApp, put your own name in `--me` the way it's written in the chat, otherwise all messages count as received.

A WhatsApp export has no time zone, so times are read in your computer's zone, and `--timezone Europe/Madrid` sets another one. And it's not always clear which part of a date is the day and which is the month. Then `check` asks for `--date-order dmy` or `mdy`, wcat doesn't guess here. A calendar meeting that repeats every week is saved once, not as a copy for every date.

A Telegram Desktop export (JSON) is loaded by tg itself, because it's your own history. Load it into the profile you made it from (`personal` here is the profile's name, put in yours):

```sh
tg personal import ~/Downloads/Telegram/result.json --dry-run
tg personal import ~/Downloads/Telegram/result.json --yes
```

This way chats you left long ago get into search too. Of the attachments only the names remain, the files themselves aren't copied. tg reads a file up to 256 MB, so it's better to export a big chat on its own, and it won't accept an export of someone else's account.

In the next version of WireCat Desktop you'll be able to do the same with the mouse. On the Analytics page, on the Storage tab, there will be a Load an export block - you choose a file or a folder, type the account name, click Check and see what will be added, and then Import. For a Telegram export it shows the tg command to run in a terminal.

## 3. Your own tables and the links between them

If there's no ready export, for example your data is in an Excel file of clients or in a CRM that only gives CSV, you can load it as your own table. The template shows which columns you need:

```sh
wcat records templates show person > people.csv
```

There are 17 templates, besides people and companies there are, for example, invoices and even a bank statement, `wcat records templates list` shows them all. You give each row your own `external_id`, and that's how one table refers to another. For example a person in `people.csv` has `c-harbour` in the `organization` column, and `companies.csv` has a row with that id. Several tables in one folder load in one run, together with the links:

```sh
wcat records check ./crm-export --account import:crm
wcat records import ./crm-export --account import:crm
```

You can also give a message's sender just by email or phone, then you don't need `people.csv` at all. A file whose name doesn't tell what's in it, for example `README.txt`, stops the folder load before anything is written. Instead of CSV you can use JSON with the same columns, which is handy if a script gives you the data.

If there's a mistake somewhere, `check` shows the file, row and column - you fix the cell and check again:

```text
refused messages.csv:3 kind: fields.kind is one of sms, chat, email, linkedin, whatsapp, facebook, other (record.invalid)
```

## 4. Documents, call recordings and n8n

A folder of documents or recordings is loaded by files, and then your agent searches every file:

```sh
files import ~/Documents/contracts --account import:contracts
```

With `--transcribe` files also transcribes recordings with a model that runs on your computer, nothing goes out. You download the model once with `tg models download parakeet-v3` (about 670 MB), and for `.m4a` and `.wav` you also need ffmpeg. A file you later remove from the folder stays in WireCat.

If your leads and deals already go through n8n, you can send them straight to wcat with the `@wirecat/n8n-nodes-wirecat` node. In it you choose what to send (a lead, a deal and so on) and map the fields, no need to build JSON by hand. There's no API key, n8n registers with wcat, and you enter the code wcat shows once. For this wcat has to be reachable from n8n over HTTPS, for example through Tailscale Funnel, and your computer has to be on, otherwise the node returns an error. How to set it up is in the [node's README](https://github.com/WireCatLabs/n8n-nodes-wirecat).

## 5. Why there are no duplicates and how to remove extra data

You end up making exports several times, the same LinkedIn or a CRM table after every edit. And with duplicates your agent sees two people instead of one, and half the history ends up with the wrong one. So I made it work like this:

- **The same file again** changes nothing. At the end `import` says how many records were created, updated and left as they were.
- **In your own table** wcat recognises a row by its `external_id`. You changed a cell and loaded again - no second record appears. Deals, messages, meetings and documents are updated, but invoices, contracts and other money records wcat doesn't overwrite on its own, it only says in the report that they changed in the source.
- **People from different exports** are joined by email, phone or profile page. Companies from your own tables are joined by domain or tax id, but in exports a company has only a name, and those aren't joined. A person from LinkedIn with the same email as in Google Contacts is one person, and your agent sees both histories.
- **By name alone** wcat doesn't join people from different sources, because two different Anna Smiths are far too easy to join. People from a WhatsApp chat, where there's nothing but a name, stay inside their own import account. Inside it two Annas from different chats become one person, so it's better to load chats with namesakes into different accounts.
- **Telegram** stores messages the same way sync does, by their ids, and the next `sync` adds no copies.
- **files** updates only changed files when you run it again, but a renamed or moved file becomes a second document.
- **n8n** with the same ID updates the record, so you can safely turn on retry on error in n8n.

There are still gaps. Google Contacts doesn't give a contact its own id, and a person whose number or name you changed and who has no email comes in as a second person from the next export. The same goes for numbers from a `.vcf` without `--region`, and a WhatsApp message that was edited between exports comes in as a new message. `check` names the `.vcf` cards with such numbers in advance.

You can search right after loading, and your agent searches the same way:

```sh
wcat search people 'Mira Olsen'
wcat search all 'harbour drawings' --source import:linkedin
```

Every result shows which account it's from. If you loaded into the wrong place, `wcat records clear --account import:linkedin` first only counts what it will delete, and with `--yes` it deletes. People you gave a tag or a task, or who another source knows, stay. A Telegram export becomes part of your tg history, and it can't be removed this way.

## 6. If your service is missing

Then there are 2 options. The quick one is to export the data from the service to CSV and load it from a template, as in section 3.

The second is to make your own CLI. I build all WireCat tools from the [cli-template](https://github.com/WireCatLabs/cli-template), and it's open. You give it the address of an API description (OpenAPI, Swagger, Google Discovery), and it builds a CLI where every operation became a command, plus an MCP server and a skill for your agent. On PokeAPI it takes 26 seconds from the description address to 102 working commands, including downloading the template:

```sh
npx @wirecat/cli-template new my-cli --preset generic --spec-url <description URL>
```

And if you want the service's data to sync into WireCat, like tg or HubSpot do, that's described in one config. This is how attio, linear and wordpress came out in 3 days, I wrote about it in detail in the post [A CLI for your own service from one config file](/en/blog/a-cli-from-one-config).

You need wcat 3.10.5, tg 0.144.1 and files 0.6 or newer. In WireCat Desktop click Update all on the Tools page, and in a terminal run `wcat upgrade`, `tg upgrade` and `files upgrade`. How to request each export and what isn't saved from it is on the [Load your exports](/en/docs/load-exports) page. If your service is missing and the template doesn't work out, write in the Help topic in our Telegram, I'll help.
