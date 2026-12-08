---
title: "Search only reads, and mail knows all your addresses"
description: "Search in tg and mail no longer changes your archive, mail counts all your own addresses as yours, and Word and Excel files in Google Drive can be edited in place with history."
seoDescription: "Search in tg and mail no longer changes your archive, mail counts all your addresses as yours, and Word and Excel files in Google Drive edit in place."
date: 2026-12-18
tags: [release-notes, cli]
cover: ./cover.jpg
coverAlt: "Mail aliases. On light lilac paper, a terminal with the new mail and search commands, and an ink cat in a blue apron waves from over the top edge"
author: viacheslav-ptsarev
draft: false
---

Search in tg and mail now only reads and stores nothing in your archive. Mail knows every address you write from, and an agent can edit Word and Excel files right in Google Drive, with a way to put back what it replaced.

## Search no longer changes your archive

Search in tg and mail still asks the server too, but what only the server found is shown first, tagged `server` on its line, and stays out of your archive. So an agent that is looking for something changes nothing on the way.

To keep a server find, there's a separate command. The search answer names it.

```sh
tg work messages sync --query 'vacation'
mail personal sync --query 'november invoice'
```

In mail, `sync --query` stores only what the server found, and doesn't move the point where a plain `sync` reads on from. Zoom meetings work the same way, `zm work meetings list` and `meetings show` no longer write to the archive, and `zm work meetings sync --query 'planning'` stores them.

## Mail counts all your addresses as yours

If you write from several addresses on one mailbox, you can name them.

```sh
mail personal config set aliases me@work.example.com,me.alias@example.com
```

Mail from such an address is yours, and mail to it is addressed to you, so `review --unanswered` and `tasks agenda` see that you owe an answer. A team's shared address doesn't belong here, or your colleagues' mail from it would count as yours too. Only you can set these, at a terminal, an agent can't. With Gmail signed in through Google there's nothing to set, mail reads your Gmail "send as" addresses at each `sync`. And everything in your Sent folder is yours, whatever address it went out from.

## All your newsletters in one list

`wcat review subscriptions list` shows the newsletters and mailing lists you get, one row per list, newest first. Each row has how many emails came, when the last one did and how to unsubscribe, by link or by address, and whether one click does it. wcat never unsubscribes on its own, that's your call. `type:promotion` keeps only marketing, and `--source email:work` one mailbox.

## Edit Word, Excel and text files right in Google Drive

An agent can read a `.docx`, `.xlsx`, Markdown or CSV file uploaded to Drive and change it in place, a paragraph in a document, a cell in a sheet or a file's whole text. Before writing, drive checks that the file hasn't changed since it was read, and the replaced content stays on your computer. `drive personal files history` lists those versions and `drive personal files restore` puts one back. Google Docs and Sheets aren't edited this way, drive names the command that fits them.

drive also keeps earlier versions of every synced document (`drive personal documents history`) and a change log. To see what was added, changed or deleted in the last day, run

```sh
drive personal changes --since 1d
```

Versions are kept for a year, `keep_versions_for_days` changes that.

## Scans and pictures are read as text

A PDF with no text layer and JPEG, PNG and WebP pictures are now read when Google Drive and Yandex Disk sync. In notes folders, files reads pictures, and scanned PDFs once the `@napi-rs/canvas` package is installed next to files. By default the `tesseract` program on your computer does it, in Russian and English, with nothing downloaded. You can pick an Anthropic or OpenAI model in `read_scans` instead, then each page goes to it and is paid per page. In Drive and on Disk, up to 20 pages of a file and 100 per sync are read, and pages scanned sideways are read too, when `tesseract-ocr-osd` is installed. Drive and Disk also read more formats, such as old `.doc`, `.pptx`, OpenDocument and EPUB.

## A ydisk sync won't trash the wrong file on your Disk

When a sync or a conflict resolution deletes or replaces a file on Disk, ydisk first checks the file's id against the one it remembers. If a different file now sits at that path, even with the same content, it stays where it is, and the sync shows a conflict. Deleted files still go to the Disk's trash, nothing is deleted for good.

## Notes and people

A note files has already read can be linked to a person, and it shows up in their context in wcat.

```sh
files notes links add telegram:'Kai Sample' ~/Notes/People/Kai.md
```

`files notes show note:12 --max-chars 2000` reads only the start of a long note, and `wcat show` now gives a note's or document's text right away, the first 2000 characters, so an agent doesn't have to open it a second time.

## Smaller things

- **Zoom transcripts** are read up to 100 MiB, up from 10 MiB.
- **The agent server for mail and Zoom starts from WireCat Desktop**, from the tool's page.
- **`files doctor`** checks notes folders again, for example a folder that's gone missing or two folders that overlap.

## Get it

In WireCat Desktop click **Update all** on the Tools page, and starting the mail and Zoom servers from it came in Desktop 0.10. In a terminal, each tool has its own command.

```sh
tg upgrade
mail upgrade
drive upgrade
ydisk upgrade
files upgrade
zm upgrade
wcat upgrade
```

What changed in each version is in each tool's CHANGELOG on GitHub, for example for [mail](https://github.com/WireCatLabs/mail-cli/blob/main/CHANGELOG.md), [drive](https://github.com/WireCatLabs/drive-cli/blob/main/CHANGELOG.md) and [ydisk](https://github.com/WireCatLabs/ydisk-cli/blob/main/CHANGELOG.md). How each tool works is in the docs, for example [mail](/en/docs/mail), [Google Drive](/en/docs/drive) and [Yandex Disk](/en/docs/ydisk).
