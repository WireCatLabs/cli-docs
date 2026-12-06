---
title: Memory for AI agents on two years of one person's life - 7 tools, 90 questions, and this time grep fell behind
description: "One agent with WireCat, qmd, Basic Memory, Mem0, MemPalace, OpenViking and Memory Bank on an open two-year archive anyone can rerun. How many answers each got, what it costs in tokens, which tool fits whom, and what they all do with questions that have no answer."
date: 2026-12-06
tags: [ai-agents, benchmarks, search]
cover: ./cover.jpg
coverAlt: "A WireCat card that reads Memory and 7 × 90, next to a dark terminal window with the results table: qmd 61, WireCat 60, Basic Memory 56, Mem0 55, OpenViking 54, MemPalace 49 and Memory Bank 49 answers of 90, grep 50 as the reference row, with tokens per question beside each."
author: viacheslav-ptsarev
draft: false
---

In the [last post](/en/blog/memory-for-agents-benchmark) a plain folder of files did as well as the memory engines. I said then that I wanted a bigger test, one where I expected files to start losing. Here it is: an open archive covering two years of one person's life, 9,778 records, 7 memory tools and the same agent for all of them.

| Memory | Answered, of 90 | Said "not found", of 20 | Uncached tokens per question, median |
| --- | ---: | ---: | ---: |
| qmd | 61 | 2 | 27K |
| WireCat | 60 | 4 | 14K |
| Basic Memory | 56 | 4 | 71K |
| Mem0 | 55 | 4 | 13K |
| OpenViking | 54 | 3 | 41K |
| MemPalace | 49 | 4 | 19K |
| Memory Bank | 49 | 8 | 55K |
| Grep over the export (reference) | 50 | 3 | 63K |

WireCat (`wcat`) answered 60 of 90 questions and qmd 61. One question apart is noise. Basic Memory, Mem0 and OpenViking are close behind. MemPalace and Memory Bank got 49 each, and the agent grepping the raw export got 50. Last time grep kept up with the best, and this time WireCat beat it clearly, by 10 questions.

Tokens differ more than accuracy does: with qmd the agent spends about twice what it spends with WireCat, and Mem0 spends the least. On questions whose answer is in no record, nearly every tool answers with the closest similar record, and Memory Bank says "not found" most often, 8 of 20.

And if you just run the same tool a second time, 15-20% of verdicts flip (I measured that on 20 questions for Memory Bank and grep). That is about the size of the gap between most rows in the table.

## The contestants

- **WireCat** - ours. It runs locally, stores the records themselves (chats, mail, calendar and so on) and searches by words and by meaning. The agent uses it through the `wcat` CLI and its own skill.
- [qmd](https://github.com/tobi/qmd) - local search over a Markdown folder, by words and meaning, with a model reranking the results. It ran on the laptop's integrated GPU. On the CPU (a busy one, to be fair) a single query took over 2 minutes.
- [Basic Memory](https://github.com/basicmachines-co/basic-memory) - Markdown notes with links between them, its own CLI and read skills.
- MemPalace - stores conversations as they are in a local vector database and searches by meaning. I ran it through its CLI and did not try MCP.
- [Mem0](https://mem0.ai) - a cloud service where a model pulls facts out of the records and stores them. I left extraction at its defaults and wrote no custom instructions.
- [OpenViking](https://github.com/volcengine/OpenViking) - a model writes a summary for each folder, and the agent walks down those summaries like a table of contents, plus searches by meaning inside a folder.
- [Memory Bank](https://github.com/dapi/memory-bank) - not an engine but a set of knowledge files that the agent builds itself, following Memory Bank's instructions. I ended up with 100 files.

Plus the same agent with no memory at all, just the raw export and the usual commands (`rg`, `jq` and so on). It is not a product and is not ranked. I keep it as the "search it yourself" reference point. I also compared the tools on accuracy, cost and where your data goes on the [memory tools comparison](/en/docs/compare-memory) page, and WireCat against other tools in general in the [main comparison](/en/docs/compare).

### How WireCat works

WireCat keeps the records from ordinary exports on your computer: mail from Gmail Takeout, a WhatsApp chat archive, `.ics` calendars, documents and so on, each with its author and time ([loading exports](/en/docs/load-exports)). It searches by words and meaning at once, and `wcat search all` splits the first page across kinds of records: one kind, say documents, gets at most 3 of the 10 lines when another kind has a hit almost as close. Near-duplicates, such as emails in one thread or versions of a document, are sorted newest first, and under a hit a `later:` line shows a newer record that may correct it. Every hit links to its record, so you can check the answer against the source ([how search works](/en/docs/search)). The agent works with this through the WireCat skill: it starts from the whole question, checks each hit against the question's details and takes the latest record as the answer.

## The data: two years of one person's life

I wanted the whole archive to be publishable and checkable, so I created a person from scratch, with a life, chats, mail and so on. She runs customer operations at a B2B company of about 180 people in the UK, has two kids and sits on her local running club's committee. Work and personal, all in English, from December 2024 to the end of November 2026. I did not build this benchmark just for myself. I'm publishing the archive, the questions and their answers, and anyone can run it, with their own memory tool or on their own project.

Every record is stored the way a real export gives it: mail as Gmail Takeout, WhatsApp as an iPhone chat export, calendars as `.ics` and so on. They go into WireCat through its normal import. Slack, calls and bank statements come in WireCat's own format, because they have no export that WireCat reads.

Facts change, as in life. An amount is named and then corrected, a meeting gets cancelled and then put back. About 40% of facts need 2 or more records. When 2 records disagree, I counted the latest one as the answer, and an older value given as the current one is wrong.

The questions were written by a model that saw only the fact, never the record's text, so a question's words barely match the record. Another call then added typos, dictation errors and mixed-up details, the way a person types in a chat. That gave 3 sets with 90 questions that have an answer and 9 that don't. Plus a separate set of 20 questions whose answer is in no record.

Most of my time went into making sure the data does not give the answer away. Three independent reviews in a row turned down the trial version of the archive. Records with an answer had dates in a format that appears nowhere else (like "Thu 27th"), and the automated emails carrying a fact had their own domain in the header, so grep found the answer by format, not by meaning. A classifier could tell answer records from noise, and when I read a sample myself, the conversations sounded unnatural. In the end I rewrote almost all conversations with models from 2 families, with judges checking the result, and every tool ran on that version.

Records with facts still differ a bit from chatter: they carry numbers more often and they are longer. I did not bend the archive to hide that. It is just what data with facts in it looks like.

## How I set up the tools and checked the answers

Every tool ran the way an ordinary user sets it up, following its own docs and with its own agent skill where it has one. I did not tune any rival for this test (and I did fix my own WireCat along the way).

I did help 3 rivals, though. qmd, Basic Memory and MemPalace read a Markdown folder, not an export, so I made them a clean copy: one file per message, email or event, with a "who and when" header. A normal user would not do that, and part of their result may come from it. Memory Bank and grep read the raw export.

Before each run I checked the store: are the records with answers there at all, and does the tool itself find them by the record's own words. During fact extraction Mem0 dropped a couple of the needed answers, so they are simply not in its memory. It also stored nothing from 7 parts of the archive, and on the third set one trap record did not make it into its memory, so one question may have become easier for it. And 13 of its 13,765 facts could not be exported for checking. OpenViking's first build hit the usage limit of the model that writes its summaries, and some folders had to be rebuilt. No folder was left without a summary before the questions.

The agent is the same everywhere: [Hermes](https://github.com/NousResearch/hermes-agent) with gpt-5.6-terra through a Codex subscription. A fresh session per question, no internet. The prompt is what a user would type: today's date, one line saying which memory is connected, and the question. I did not ask for a source and did not hint at how to search. If the agent made 30 memory calls, I stopped it silently.

Two judges from different model families checked the answers, Claude Haiku and GPT. They did not see which tool answered and looked only at the value. I did not require a source, and "partly right" counted as wrong. When the judges disagreed, a third one read the answer, Claude Sonnet. To check the judges themselves, I mixed plausible wrong answers into every sheet, and both caught 115 of 116. I ran each tool once, so every number has an interval (they are on the [results page](https://github.com/WireCatLabs/cli-testing/tree/main/performance/agents/memory-r3)), and I compared tools on the same questions.

## Results

| Memory | Set 1, of 39 | Set 2, of 14 | Set 3, of 37 | Total, of 90 |
| --- | ---: | ---: | ---: | ---: |
| qmd | 25 | 11 | 25 | 61 |
| WireCat | 27 | 7 | 26 | 60 |
| Basic Memory | 25 | 8 | 23 | 56 |
| Mem0 | 24 | 7 | 24 | 55 |
| OpenViking | 25 | 8 | 21 | 54 |
| MemPalace | 21 | 7 | 21 | 49 |
| Memory Bank | 22 | 8 | 19 | 49 |
| Grep over the export (reference) | 24 | 7 | 19 | 50 |

The WireCat row is a local build with the same search and skill as version 3.10.36. It is first on sets 1 and 3, and on set 2, only 14 questions, qmd leads by 4. One of those 4 questions later turned out to have a broken judge rule. The top four are within 6 questions of each other, OpenViking is behind WireCat within the noise too, and with this much noise I would not name a winner.

MemPalace and Memory Bank, on the other hand, are 11 questions behind WireCat, which is more than the noise: neither interval reaches zero.

**Why didn't grep keep up?** Last time there were 10,000 records about 10 projects, and a strong model pulled the answer out of the files on its own. Here it is two years of a life, a dozen kinds of records, a fact often changes several times, and you need not just any record about it but the latest one. I think that is the reason, though I did not test it separately. The grep agent runs 17 commands per question (median), finds something similar and answers, for 50 of 90 in total. MemPalace and Memory Bank are within the noise of it, 49 against 50.

## What it costs

I counted the agent's tokens over all 99 questions of the three sets, including the ones with no answer. Input with cache is everything the agent read, including what it re-read from the prompt cache, and uncached is only the new part. I measured time per question on a laptop that was busy with other work at the time, so the times are approximate. A run on a quiet machine will follow.

| Memory | Uncached input, median per question | Input with cache, median per question | Input over the run, with cache (uncached) | Memory calls, median | Seconds per question, median |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mem0 | 13K | 34K | 5.3M (1.8M) | 3 | 39 |
| WireCat | 14K | 47K | 6.2M (1.6M) | 7 | 77 |
| MemPalace | 19K | 54K | 10.0M (2.8M) | 8 | 62 |
| qmd | 27K | 106K | 13.4M (2.9M) | 11 | 75 |
| OpenViking | 41K | 147K | 19.3M (5.0M) | 11 | 124 |
| Memory Bank | 55K | 183K | 27.3M (5.8M) | 15 | 89 |
| Basic Memory | 71K | 177K | 23.4M (7.5M) | 10 | 175 |
| Grep over the export (reference) | 63K | 286K | 33.1M (6.3M) | 17 | 101 |

WireCat and qmd are level on accuracy but not on tokens: with qmd the agent reads about twice as much, 106K tokens per question against 47K, and 13.4M against 6.2M over the whole run. Mem0 uses the least over the run, and WireCat the least new, uncached input over the run. Grep has 96 of 99 sessions counted, so its run total is a bit low.

On time, Mem0 is the fastest even though it calls the cloud over the network, and Basic Memory is the slowest, with a median of 25 seconds per call. But the laptop was loaded, so I would not read much into who is ahead of whom here.

## Which tool for whom

If I were choosing by these numbers, this is how I would look at it.

- **qmd** - the highest accuracy, 61 of 90, and first on set 2 (11 of 14). But the agent reads twice as much with it as with WireCat, 106K tokens per question against 47K, and it says "not found" least often, 2 of 20.
- **WireCat** - in the top group, 60 of 90, first on sets 1 and 3, while the agent reads about half of what it reads with qmd. On the questions where a fact changed later (39 of them) it got 28 right, qmd 27, the rest 19-23. It shares everyone's weak spot: on questions with no answer it says "not found" only 4 times of 20.
- **Basic Memory** - 56 of 90, within the noise of the leaders, but the most expensive in new tokens, 71K per question, and the slowest on the loaded laptop.
- **Mem0** - the fewest tokens over the run and the fewest calls, 3 per question, at 55 of 90. But on the 39 questions where a value changed later, Mem0 gave the old value as current 7 times, WireCat and qmd 2-3 times (with one run this may still be noise). And inside the main sets it said "not found" in only 1 case of 9.
- **OpenViking** - 54 of 90, level with qmd and Basic Memory on set 1 (25 of 39). It needs a model for the folder summaries, and it uses almost three times WireCat's tokens, 41K per question.
- **MemPalace** - cheap on tokens, 19K new tokens per question, but below the top group on accuracy, 49 of 90.
- **Memory Bank** - the best at honestly saying "not found": 8 of 20 on the separate set and 6 of 9 inside the main sets, while every other tool has 4 at most in both. 49 of 90 right answers.

More on Memory Bank, because it works differently from the rest. By its protocol the agent gets its 100 files plus the raw export next to them, and I looked at where the answer came from in each of the 119 sessions. The agent opened the Memory Bank files first, like a table of contents, and then searched the raw export for the answer itself: 1,175 calls on the export, 303 on the files. By a strict check the files themselves held the answer to none of the 90 questions, so in this test Memory Bank worked as a map to the archive. The protocol was made for code and a project, not for two years of messages, so I would not judge from this test how it does on its own task.

## Where everyone gets it wrong

I went through the WireCat and qmd misses on the first 2 sets. Of 8 questions that qmd got and WireCat missed, in 3 the right record never came up for WireCat, in 2 it picked the wrong one of the records it found (an older one or one about a nearby event), 2 more were key or judge errors, and in 1 it read the right record but led with the old state. qmd seems to win its extra questions by reading more: pages of 30-50 results and whole files.

Questions with no answer are worse. I made 20 questions on purpose about things that are not in the archive: the topic was only in a look-alike project, or it was discussed without that detail, and so on. In other words, every tool still gives some value in 12-18 cases of 20. In the answers I read the values were not made up out of thin air: almost every wrong answer came from a real record in the archive about a nearby event, date or person. The judge counts only an explicit "this is not in the records". Another blind reader also accepted "nothing exact, but this is the closest" (though in 7 of the 180 answers it read, the agent named the tool itself). It gave each tool at most +2, Memory Bank stayed first and the middle moved by 1-2 places.

I tried adding one line to WireCat's prompt, "keep digging until you find it" (for WireCat only, so it is not ranked). Right answers did not go up (24 against 26 of 37 on the third set), and "not found" on questions with no answer went up 2.5 times, 10 of 20 against 4. But it took 3 times the calls, and on questions with no answer up to half of the sessions hit the 30-call limit. The agent did not get more accurate, it just admits more often that it found nothing.

## What I fixed along the way: keys and WireCat itself

I checked the keys too. After all runs I gave 24 doubtful keys to independent blind reviewers: they saw only the question, the key and the records. 10 were kept, 10 changed, 2 dropped, and on 2 they did not agree. The tables above use the original keys. If you rescore the same answers against the corrected keys, without the 2 dropped questions, then out of 88 WireCat has 65, Basic Memory 60, qmd and Mem0 59 each. A gap of 6 to qmd is still within the noise, so the conclusion stands, but as you can see, the broken keys did not hit everyone equally.

Noise is the main limit here. I ran Memory Bank and grep a second time on 20 questions, and the verdict changed on 3-4 of 20. So I would not look at single questions, only at totals.

I fixed WireCat during the test and did not touch the rivals. Every fix came from going through the misses on all sets. The fixes are general, none is fitted to a specific question, and after each version I reran the sets in full. I wrote the third set after the code fixes, so the fixed version had questions it had never seen. The agent skill in 3.10.36 is the one written before WireCat's first run on the third set. I tried a rewritten skill and dropped it, and I chose between the remaining ones by a rule written down before the deciding run. Version 3.10.31 scored 45 of 90, 3.10.36 scored 60, and on the third set 19 and 26 of 37.

## What I did not measure

- **Other people's archives.** This is one person and one plan for the archive. On another archive the numbers may differ, and I have not checked that.
- **More than 1 run.** Only 2 tools were repeated, on 20 questions.
- **Hundreds of thousands of records.** It is 9,778 for now. I have planned an archive 10 times bigger but not run it yet.
- **Disk space and RAM.** I did not measure how big each tool's store is or how much memory it uses.
- **Time on a quiet machine.** The times above were measured on a loaded laptop, and a run on a quiet machine will follow.
- **MCP.** Every tool went through its CLI, and I did not run MemPalace's MCP server.
- **Other agents and models.** Only Hermes with gpt-5.6-terra.
- **Hindsight, Graphiti and Zep.** Not in this round.
- **Russian.** Everything is in English.

Overall, on two years of one person's life grep over the export no longer keeps up, and the best memory tools beat it clearly. But they are close to each other, and with one run I cannot name the best one. They differ more in cost and in what they do with questions that have no answer, and on those questions everyone struggles. I think that is the most useful thing to fix next, and not only for us.

**How do you run it yourself?** The archive, questions and keys are described in the [dataset README](https://github.com/WireCatLabs/wcatbench/blob/main/docs/datasets/memory-r3.md), which also links the download. The harness is open source: [wcatbench](https://github.com/WireCatLabs/wcatbench). Install it (`task install`), add your memory tool the way qmd was added, and run one command per tool and set. The command is on the [results page](https://github.com/WireCatLabs/cli-testing/tree/main/performance/agents/memory-r3) with all the tables. The run is not free: the agent and the judges need a model, and in my run Mem0 and OpenViking also called outside models over an API. You can put your own project in too, if you write questions and a key for it. WireCat itself is at [wirecat.dev](https://wirecat.dev). If you run your own memory and get different numbers, write to me, I'd be glad to compare.
