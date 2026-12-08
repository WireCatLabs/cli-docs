---
title: "The index SQLite would not use: why a 3-letter search read 45 MB from the disk"
description: "With a cold cache, a 3-letter search in WireCat took about a second, and the people search up to 11 seconds. Time on my laptop lied, so I measured bytes read from the disk, bisected it to one commit and learned that SQLite never picks an index that starts with the rowid on its own."
seoTitle: "SQLite ignored my index: a 3-letter search read 45 MB"
seoDescription: "A 3-letter search in WireCat read 45 MB from disk and people search took up to 11 seconds. Why SQLite never picks an index starting with the rowid on its own."
date: 2026-12-10
tags: [search, benchmarks, cli]
cover: ./cover.jpg
coverAlt: "Index 44.8 MB, read per cold 3-letter search. A dark table card, MB from disk, cold cache, and an ink cat in a blue apron sits on the card and pulls a brass key out of a card index drawer"
author: viacheslav-ptsarev
draft: false
---

I spent a week making search in WireCat behave the same way in every source, and at the end it turned out that with a cold cache (when the store file is not in memory yet) it had become a lot slower. 3 letters took about a second, and the people search went up to 11 seconds. In this post:

- why time on my laptop was a useless metric, and what I measured instead
- how a bisect pointed to one commit, and why that commit tripled the reads from the disk
- the index SQLite never picks on its own, and what to do about it
- and why you should run `wcat store migrate` once after you update

## Why search from 3 letters at all

WireCat Desktop has a quick search window. Since version 0.11 it opens with Ctrl+Alt+Shift+Space from any program (Cmd+Option+Shift+Space on macOS), or with Ctrl+K inside the app (Cmd+K on macOS), and it searches as you type. In a window like that you type 3 letters and see results right away, so 3 letters have to match the start of a word. Before, a word start needed 4 letters, so `ana` looked for the whole word "ana" and found nothing. Now `ana` finds Anastasia.

After that I ran the search benchmark again. With a warm cache it was fine, the quick mode gave 69 ms median for 3 letters. With a cold cache it looked like this:

- quick mode, 3 letters, 969 ms median
- the normal search for 3 letters went from 198 ms to 1.1 s, and 32 of 50 queries hit the 2 second limit
- the people search for `ana` and `mar` took up to 11 seconds, though it took 2 to 50 ms with a warm cache

All of this is on a synthetic 175 MB store: 100,400 messages in 100 chats, 20,300 emails, notes and so on. No real account is in it.

## Milliseconds lie, bytes don't

Timing on my laptop turned out to be useless. I read 500 random 4 KB pages from a file I had just pushed out of the cache, and one such read took 0.13 ms at one moment and 1.5 to 2.3 ms at another. Within the same hour. Why, I never found out. The disk queue was empty, other processes read almost nothing. The CPU was hot, 88 °C, and the governor was `powersave`, maybe that's it, maybe not. Plus other agents' jobs were running on the same machine.

So I stopped trusting milliseconds and measured how many bytes the process read from the disk (`read_bytes` from `/proc/self/io`). That number doesn't care about the disk's mood. Before every search the store file was pushed out of the OS cache with `dd` and `iflag=nocache`, which needs no root, and `fincore` then showed 0 bytes cached.

The gap between a good and a bad moment looked like this. The people search read 36.7 MB in 0.8 s at a calm moment, and the same 36.7 MB in 7.1 s at a slow one. Those 11 seconds were probably the same 37 MB on a slow disk. That's my interpretation, because the run that saw 11 s did not record the disk speed.

## Bisect: one commit did it

Next I went through the 9 merge commits, from where things were before all this work to the quick mode. Each commit built its own store with its own code (older code can't open a newer store format), but the generator and the seed were the same, so every store has the same rows. One commit took about 5 minutes and about 550 MB of disk.

| commit | what changed | cold cache, median | read from disk, median |
| --- | --- | --- | --- |
| `3e19f1118` | baseline, cli-core 3.4.1 | 107 ms | 11.7 MB |
| `2e120376c` | typos and word forms | 95 ms | 11.7 MB |
| `89dff493e` | word starts from 3 letters | 416 ms | 37.5 MB |
| `2cf0e199b` | pieces inside titles | 469 ms | 36.3 MB |
| `977a0e1d7` | quick mode, read-only search, new sections | 1,005 ms | 38.0 MB |

This is the whole search, 50 three-letter queries. The other 4 commits in between stayed within 0.3 MB of the one before. The last row was measured when the disk had already turned slow, so its second is mostly the disk (re-run back to back, that commit added about 150 ms to the median). The bytes show it at once, 11.7 → 37.5 MB on one commit, and it's the word start from 3 letters.

`ana` used to find nothing in messages, and now it found 3,154 messages with a word starting with `ana`. In mail 2,464 emails, 12% of all mail. For `mar` it's 6,572 messages. And SQLite collected all candidates, read the row of each one by its id, and only then filtered, sorted and kept 20. The query plan:

```text
3/0 MATERIALIZE d
15/12 SCAN message_words VIRTUAL TABLE INDEX 64:M2
28/25 SCAN message_stems VIRTUAL TABLE INDEX 64:M2
352/0 SCAN d
356/0 SEARCH m USING INTEGER PRIMARY KEY (rowid=?)
```

3,154 candidates at one 4 KB page each is 12.3 MB, and the messages section really read 12.6 MB. Mail is worse, an email row holds the body, about 10 KB per candidate, so 24.9 MB for 2,464 emails. And the ids are spread over the whole table, so every read is a random read and no read-ahead helps.

The people search had its own bug, added by that last commit. To show why a person is in the results, the search checked whether they wrote to you in a private chat. The only index there was on the sender, so SQLite read the row of every message that person wrote to learn whether it was outgoing and in which chat. The check stops at the first message that fits, and if there is none, it reads them all. In the test store nobody had one, so all 100,000 messages of 7 senders were read, 38.4 MB.

By the way, nobody had one because of my own generator. It wrote private chats with the kind `private`, and cli-core has no such kind, it has `dialog`. I changed those 25 chats to `dialog` on a copy of the store, and still nobody had a matching chat (in each one either every message was outgoing or the owner never wrote). On a real store, a person who writes only in groups is read the same way, and in big groups most people are like that. But that's a hypothesis, I did not measure it on my own store.

Also the people search had no time limit. The 2 second limit was only on the messages and mail query, so those stopped at 2 seconds, and people just kept going for 11. Now people have the same 2 second limit, and if a section runs out of time, search returns the others and says which one it skipped, instead of failing as a whole.

## The index is there, SQLite won't use it

The cheapest fix was one character: give 3 letters in quick mode the same window 1 to 2 letters have, so they search only the newest 2,000 rows. Reads in messages dropped from 12.6 to 1.8 MB. But then quick search would not find a rare name if all its messages were older than those 2,000. And I asked something else - is there no index? There must be one, and the speed must be normal. In the end that fix was never applied and we went with indexes.

The idea goes like this. The order of the candidates comes from the word index (whole word first, then word start, bm25), and among equals the newest first, which a time index can also give. So the page of 20 (plus every tie at its edge) can be cut right in the indexes, and only then rows are read, 20 of them, not 3,154. For that I added a time index for messages and for mail.

But to cut the page, you also have to check that a candidate is from the right account and chat and not deleted, and count how many were found. That needs an index that starts with the row's id and keeps the account, chat, sender and the deleted flag next to it. Then SQLite takes everything from the index and never touches the row.

Except SQLite never picks an index that starts with the rowid on its own, it goes by the primary key and reads the row. It doesn't care that a message row takes a 4 KB page and the index holds a few numbers. So the statements name the index with `INDEXED BY`, and only where they read no other column. If the index is missing (a store in the old format), the statement falls back to the usual path instead of failing.

The heaviest messages statement for `ana`, before and after:

```text
before: SEARCH m USING INTEGER PRIMARY KEY (rowid=?)                             14.7 MB
after:  SEARCH m USING COVERING INDEX messages_by_id_scope (id=? AND account_id=?)  3.4 MB
```

For people a plain index on sender, direction and chat was enough, and SQLite picks that one by itself. The same statement read 1.8 MB in 12 ms instead of 0.9 s.

6 new indexes in total, on the 175 MB store they added 5.8 MB, 3.3%. They are built once, 2.3 s on this store.

How much one search reads from the disk with a cold cache now, medians. For sections it's 5 queries each (`ana mar inf val pay`), for the whole search the 50 three-letter queries:

| what | MB from disk, before → after | ms, cold cache | ms, warm cache |
| --- | --- | --- | --- |
| whole search | 44.8 → 20.2 | 1,499 → 652 | 224 → 179 |
| whole search, quick mode | 43.4 → 19.1 | 1,230 → 614 | 131 → 145 |
| whole search, `--exact` | 11.5 → 2.9 | 376 → 128 | 51 → 39 |
| messages | 12.5 → 5.0 | 389 → 202 | 42 → 79 |
| mail | 28.3 → 9.1 | 866 → 337 | 91 → 57 |
| people | 38.0 → 1.4 | 1,547 → 53 | 617 → 18 |
| notes | 6.2 → 6.4 | 141 → 125 | 35 → 32 |

"Before" here is 44.8 MB, not the 38.0 from the last bisect row, because it's a different run on newer code. Where exactly the difference comes from, I didn't dig into. Besides the code, the generator changed, it already writes private chats as `dialog`, and that sends the people check down another path. Before and after ran back to back on a busy machine (load 13 to 17), so I'd trust the milliseconds less than the bytes. The 617 ms warm for people is from this run too, the 2 to 50 ms at the start of the post is from another one.

I also recorded every answer of the messages and mail search before and after: the 50 three-letter queries and 7 others (whole words, a phrase, a date and so on), in default, exact and quick mode. 684 answers, 8,456 hits, 0 differ, same order and same scores. The 9 errors on both sides are queries with a broken date and with a mail field that are there on purpose.

## With a warm cache, messages got slower

The table shows that messages got slower with a warm cache, 42 → 79 ms in that run (43 → 49 and 43 → 54 in two calmer ones). The cold gain is much bigger, but this was the next thing to cut. First I thought it was the word tests, which run a second time when the candidates are ranked. It wasn't, the word tests took about 1.4 ms. Almost all the time went to a `DENSE_RANK()` window over all candidates, it took 25 ms on 6,572 candidates, and just sorting the same keys took 14 ms.

I dropped the window and now sort the candidates by their keys right in SQL. In a calm run the sum of 5 medians for messages became 134 ms against 159 ms with the window, and 107 before all the changes. So half of what was added came back, 52 → 27 ms over 5 queries. The other 5 ms or so per query is the page statement itself and the walk of the time index. Mail with a warm cache is now faster than before all of this.

## Where to build the indexes

On the way it came up that the first version of the fix opened the store read-only, but still upgraded a store in the old format. So the first search after an update could build the 6 new indexes, that's 2.3 s on the test store and a write inside a search, and a search should never write. Now search reads an older store as it is, and `wcat sync` or `wcat store migrate` builds the indexes.

Then the same thing turned up in the server Desktop's quick search window goes through. Desktop keeps a `wcat commands --serve` running, and when no requests come, the server does background work, it opens the store writable and indexes what a sync brought in. On a store in the old format that work built the indexes right on the thread that answers requests, and the search window waited. This was measured on cli-core's test server, not on wcat itself. On a synthetic 1.9 GB store the first quick search after an update answered after 2.8 to 2.9 s, and after the fix after 0.6 to 0.8 s. Other wcat commands that only read, like `people list` or `context`, did the same, they opened the store writable and moved it to the new format first.

Until the indexes are built, the store reads about as before all of this, 50.2 MB per whole search (median), 38 MB for people. The build itself is short. On synthetic stores of 647 MB and 1.9 GB it took 0.7 and 1.5 s, but that's a different measurement from the 2.3 s above (the gap between opening a store in the old and the new format), and the disk was fast in those runs. For my 5.3 GB store that comes to about 4 s, but it's an extrapolation, not a measurement, and on a slow disk it would take several times longer.

## What to do

Update wcat with `wcat upgrade` (you need 3.7 or newer) and run once:

```sh
wcat store migrate
```

If you don't, the indexes still get built later, it's just that until then a cold search reads as much as it used to. And in Desktop 0.12, try Ctrl+Alt+Shift+Space and the first 3 letters of someone you wrote to recently.

## What I did not measure

- My real 5.3 GB store. All numbers are on a synthetic 175 MB store (and on 647 MB and 1.9 GB ones for the index build). The people search has more candidates and reads on a big store, so the cost there is likely bigger too. That's a hypothesis.
- Why the disk was sometimes 15 times slower. The times here are from one machine on one day, the stable figure is bytes.
- wcat itself and `commands --serve` with a cold cache. I measured cli-core's search, with Node and wcat code staying in the cache.
- Notes. They didn't get faster, because a note's time is worked out from its files and front matter, and that order can't go into an index. I didn't touch the small sections (events, meetings, tracker) either, they read under 3.5 MB anyway.
- Search by meaning, whole words, and 1 to 2 letters in the default mode.
- Write requests to `commands --serve`, such as adding a memory from Desktop. On a store in the old format such a request still builds the indexes on the server's thread.
- Why the server's background work sometimes holds a request even on a store that's already built. One slice of it should take 50 ms, and the longest took 2 s on the 1.9 GB store.

[Scripts, query plans and every table](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/search-all-cold/README.md) are in cli-testing, and [what changed in each wcat version](https://github.com/WireCatLabs/wirecat/blob/main/CHANGELOG.md) is in its CHANGELOG. If you repeat it and get different numbers, tell me in #help on Discord, let's compare.
