---
title: "Search tells you which months it is missing, and finds more"
description: "WireCat search shows which months of your chats and mail are synced, reads a query the same way in mail, notes and memories, stops counting bots as people to answer, and no longer tries to send telemetry to Microsoft."
seoDescription: "WireCat search shows which months of your chats and mail are synced, reads a query the same way everywhere and stops counting bots as people to answer."
date: 2026-12-14
tags: [release-notes, search, security]
cover: ./cover.jpg
coverAlt: "Search 2024-03, which months are synced. On light lilac paper, a terminal with a search by month, and an ink cat in a blue apron sits on the top edge, tail hanging down"
author: viacheslav-ptsarev
draft: false
---

An empty search result no longer looks like "it never happened". `wcat search all` tells you which months of messages and mail it holds, and names the command that loads what is missing. A query now works the same way in mail, notes, meetings and memories, bots stay out of your "needs a reply" list, and search by meaning no longer tries to send telemetry to Microsoft.

## See which months are synced

**Coverage by date.** When your query names dates that an account doesn't hold, or when nothing is found, `wcat search all` says for each messenger and mail account from which day to which day it has your messages. When the period you need is missing, the command that loads it, in that account's own tool, is printed next to it.

```sh
wcat search all 'invoice date:2024-03'
tg work messages sync --all --since-time 2024-03-01
```

The first command looks for an invoice from March 2024. The second loads the Telegram profile work from March 1, if search said March is missing. For mail it is `mail personal sync --query` with a query for that month. When you write the period in words ("in March 2024"), the coverage shows up when the words find nothing.

Your agent sees it too. The wcat skill now tells it to check these dates before answering "nothing there", and to start a sync only after you say yes.

## Write a query the same way almost everywhere

**One query language.** A query is now read the same way in mail, notes and memories. For example

- A typo is fixed in notes, calendar events and documents too, `Valencai` finds Valencia.
- A piece of 3 letters or more matches inside titles, `miner` finds a note, a meeting or a task called AsicMinerValue.
- A query of 1 or 2 letters matches the start of a word, `an` finds Anna and Ivan Andreev, but not Svetlana.
- Exact matches come first, then words that start with your query, then other forms of the word. Within each group the newest come first.

**Memories are searched like everything else.** A memory used to need every word of your query, so "where do I buy my coffee beans these days?" found nothing. Now some of the words are enough, `OR`, `-word` and `"a phrase"` work, and after `wcat sync` memories are found by meaning too.

**`wcat search all` finds people, tags, projects and organizations.** Type part of a name and get the person's card or the project next to the messages and mail. `--only people,tags` keeps just those.

**Find a Zoom meeting by its title or a participant.** `zm personal search meetings 'miner'` finds the meeting AsicMinerValue, and part of a surname finds a meeting with that person, when they are linked to a person card.

These rules are in wcat, mail, files and zm, and with their latest versions in tg and wa's own message search too. The contacts search in tg and wa now takes 1 or 2 letters, it used to refuse such a short query. How to write a query is on the [Search](/en/docs/search) page.

## Bots and strangers apart from people

**A bot isn't waiting for your answer.** tg and wa no longer treat a bot's message as a question you have to answer. A notification from your bank won't sit in your unanswered list, and no task opens for it. Tasks that already opened because of a bot stay, you can close them by hand.

**Strangers stay out of your people list.** `wcat people list` no longer shows someone who wrote to you in a Telegram or WhatsApp private chat if you never answered. They are strangers now, the way mail already worked. Reply once and they're back in the list. A mail you sent them, a meeting you both had or your own note about them counts too. To see the strangers

```sh
wcat people list kind:stranger
```

Bots stay apart, as before, in `wcat bots list`.

## Search by meaning no longer calls Microsoft

**ONNX Runtime telemetry is off.** Search by meaning runs on your computer with ONNX Runtime, a library from Microsoft. Once you downloaded the models (`models download`), the library turned on its own telemetry by default. It created a folder with a device id and an event queue, and tried to send events to a Microsoft server. I tested it with the network blocked, and in two 45 second runs the library tried to connect 8 times. WireCat tools now turn the telemetry off before the library loads, and the same test showed no folder and no connection.

I ran it on Linux. On macOS the code is the same, and Windows I checked by reading the source only. Every WireCat tool has the fix. Only the old memo doesn't, so if you haven't moved to wcat yet, now is a good time. What was written and where it tried to go is in [the measurement on GitHub](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

A folder written before the update stays until you delete it. On Linux it is `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, on macOS `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`. Any program with ONNX Runtime creates the same folder, so yours may not come from WireCat.

## How to get it

In WireCat Desktop press **Update all** on the Tools page. In a terminal every tool has its own upgrade command, update wcat and the messengers you use

```sh
wcat upgrade
tg upgrade
```

You need wcat 3.6 or newer. What changed in each version is in the [wcat CHANGELOG](https://github.com/WireCatLabs/wirecat/blob/main/CHANGELOG.md) and the [cli-core CHANGELOG](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md). How WireCat decides who is a person and who is a stranger is in [docs/people.md](https://github.com/WireCatLabs/wirecat/blob/main/docs/people.md).
