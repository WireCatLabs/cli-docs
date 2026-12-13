---
title: Hybrid search for an agent that asks in whole sentences
description: "On a whole-sentence question, wcat's word search found no message at all for 33 of 65 questions. What I changed, what each step gave, and what did not help, from a synonym dictionary to conversation chunks."
seoTitle: "BM25 hybrid search for AI agents: whole-sentence queries"
seoDescription: "Hybrid search on 65 real questions: BM25, word stems, EmbeddingGemma vectors and RRF. Why word search found nothing for a whole sentence, and how I fixed it."
date: 2026-12-22
tags: [search, ai-agents, benchmarks]
cover: ./cover.jpg
coverAlt: "Words 33 → 1, questions where word search found nothing. A dark card with a table by step, and an ink cat in a blue apron sleeps on a folder at its edge"
author: viacheslav-ptsarev
draft: true
---

I build a hybrid search for AI agents (by words and by meaning together), and I checked what happens to it when an agent sends a question as a whole sentence. On my Telegram archive of 10 years, an agent with the new build of [wcat](/en/docs/wcat) answered 63 of 79 questions right (right means both judges said so). With the published version of wcat it was 58, with qmd 55. The new build includes a reworked word search, which before that found almost nothing for a whole question.

In short:

- wcat finds messages by words and by meaning (EmbeddingGemma vectors), and then merges the two lists into one with RRF.
- I turned the meaning part off and ran 65 questions as written. Word search returned no message at all for 33 of them, and had the answer message in its top 100 for only 16. So "words plus meaning" was in practice meaning alone.
- Now a sentence of 4 or more content words is read as a question. Stop words are dropped, messages are ranked by word stems, and both lists vote for a message. Only 1 of 65 questions still gets nothing by words, and the answer message is in the word search's top 100 for 40.
- Spellings in the other alphabet (zendesk and зендеск) added a bit more.
- A synonym dictionary and conversation chunks as a separate list did not help, and they are not in the build. I removed the per-chat fold on the page too: a page of 20 results in rank order showed more answers.

63 of 79 is the whole new build. Compared with the published version it also changed the results page, the skill, `messages show` and a lot more, so I did not measure the word search's share of those +5. And the gap is still within noise: the paired test gives p = 0.30, each question ran once, and I did not rerun qmd, which keeps its 55 from the earlier run. Everything about that run is on [search-page-shape](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/search-page-shape/README.md).

## What wcat's search is made of

`wcat search all '<query>'` searches messages, mail and notes. For messages it has 2 lists of candidates.

**Words.** A SQLite full-text index of words as written and a second index of word stems (the Snowball stemmer cuts endings, so different forms of one word match). Messages are ranked by bm25. That is the usual full-text formula: the rarer a word is in the store and the more often it is in a message, the higher the message.

**Meaning.** Every message has a vector from EmbeddingGemma, which computes them locally on the laptop's integrated GPU. The query becomes a vector too, and the nearest ones are found.

Then the lists are merged with RRF (reciprocal rank fusion). Each list gives a message a vote, bigger the higher the message stands in it, and the votes add up. A message that both words and meaning found rises above those only one of them found. More about the indexes is in [search architecture](/en/docs/search-architecture).

The agent decides what to send to the search, and that can be 2-3 keywords or a question almost as a person asked it. I wanted to know what the search does with the second case, because you can't see it from outside. The agent just gets a page and answers from it.

## Words found nothing for half the questions

The data is my Telegram: 954,242 messages in 376 chats, from 2016 to November 2026. The questions are the same as in the [run on real data](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/memory-real-r1/README.md), the way I ask them, with typos and no chat named. For this check I took the 65 questions whose answer is in the chats. The post has totals only. The questions and chats stay with me.

I checked without an agent and without an LLM, only the local model for the vectors ran. I took a read-only copy of the store with no network and sent each question to the search as written. For each question I looked at the place of the answer message in each list. No language model is involved, so a run costs nothing, and I ran it after every change.

I measured on a build from the branch with the page changes, before the word search changes. The first run gave this (place of the answer message, of 65 questions):

| List | In the top 10 | In the top 100 | Empty |
| --- | ---: | ---: | ---: |
| meaning alone | 45 | 57 | 0 |
| words alone, as wcat searches them | 9 | 16 | 33 |
| wcat's merged list | 45 | 58 | 0 |

The merged list is almost the same as the meaning list. For a whole question, the hybrid search worked like a pure vector search, and the words added nothing.

The answers were in the index, though. I ran a plain query over the stems index separately, the same words joined with OR, and there the answer message was in the top 100 for 40 questions. So it was wcat's own search that did not reach them.

The cause was how wcat decided whether a text is a question. A question was a text with a question word from a list, and only with a question mark or with that word first. "Почему" (why) was not on the list. Everything else was read as keywords, and keywords need every word in one message. 36 of 65 questions were read that way, and all 33 empty ones were among them, because all the words of a long question rarely sit in one message. And even when a text did count as a question, stop words ("и", "что", "это", Russian for "and", "what", "this") were used too, and a message that matched just one of them stood above a message with the right stems.

## A sentence is read as a question

There are 3 changes, all in [cli-core #3918](https://github.com/WireCatLabs/cli-core/pull/3918). Every number below, how it was measured and the scripts are on [retrieval-lanes](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/retrieval-lanes/README.md).

1. A text of 4 or more content words is now read as a question, with or without a question mark. 3 words or fewer stay a keyword search, as do quoted queries, queries with operators and `--exact`.
2. Stop words no longer take part in the search, and candidates are ranked by the stems' bm25. A message with one matching "this" no longer climbs to the top.
3. If both words and meaning found a message, both lists' votes add up. Before, a question took only the bigger of the two. With the new words and one vote, 40 questions would be in the top 10. With the votes added, 47.

| Step | Merged list, top 10 | Words, top 10 | Words, top 100 | Words, empty | Slowest search |
| --- | ---: | ---: | ---: | ---: | ---: |
| before | 45 | 9 | 16 | 33 | 22 s |
| sentence as a question, stems, votes added | 47 | 26 | 40 | 1 | 9 s |
| plus the other alphabet | 48 | 28 | 40 | 1 | - |

The time in the table is the slowest message search of the 65 questions, before and after the changes, on the build still without the other alphabet. The median was 3.7 s and 3.3 s. The machine is shared and its load jumped around: the same code gave a 12.7 s maximum in another run, so the times are rough. On the last build the slowest was 14 s. I timed that question again on both builds back to back, and both gave about 11 s. Word search alone got faster too, its slowest went from 16 s to 7 s.

One question still gets nothing, and the likely reason is a slash in its text: the search reads the part between slashes as a regular expression. That is a separate bug. I wrote it down and have not touched it yet.

The merged list gained less than the words, which is how it should be, since the meaning list already found most answers. The top 100 stayed at 58, the gain is at the top of the list. 2 questions got worse (the answer moved down), and I did not tune anything for them.

## Latin and Cyrillic

In chats the same word gets written in different ways, zendesk and зендеск, names of services and so on. Now for each content word of a question the search also takes its spelling in the other alphabet, but only when that word exists in the store's index at all. Messages found by the other spelling get half a vote.

At least one such spelling was in the store for each of the 65 questions. And in 6 questions the answer message had only the other spelling, not the word from the question. Words in the top 10 went from 26 to 28, the merged list from 47 to 48. In the merged list 10 questions moved by 1-2 places, 5 up and 5 down, so the gain is small.

I thought the other alphabet was needed only for words that look like names (Latin letters in a Russian question, capitals). I wrote that rule before the run, and it made things worse: words in the top 10 28 → 26, merged list 48 → 47. An answer sometimes hangs on an ordinary lowercase word, so every word keeps its other spelling.

## What did not help

**A synonym dictionary.** I wanted to check whether synonyms help a broad search, for example when you need to find people by what they wrote. I took YARN, an open Russian thesaurus. After a filter (single-word entries only) it has 40,155 synonym groups, 0.5 MB compressed, and loads in about 0.2 s. The project has not been updated since 2018 and is crowd-built, so it has "hand" next to "style".

I tried 2 variants. When a synonym gave a message a quarter of a vote, 6 answers in the merged list went down and none went up, one fell from 1st place to 86th. Messages the words had already found got a vote for a common synonym too and overtook the answer. When synonyms only added messages the words had not found, nothing moved, and the search got slower by about half a second. Plus, synonyms work only for a question, and a short search of 2-3 words, which is likely what a people search would use, never reaches them. So I threw it out.

**Conversation chunks as a third list.** Besides message vectors, wcat has vectors for conversation chunks, a few messages in a row. On their own they are strong: some chunk holding the answer is in the top 100 for 55 of 65 questions. I added them to RRF as a third list, and the top 10 fell from 47 to 41. Two vector lists usually agree with each other, so what meaning found got 2 votes and buried what only the words found. In 5 questions an answer the words ranked 1-5 slid to 17-99.

Then I let the chunks only fill gaps, that is, add messages that were in no list, at half a vote. Not one place moved on the 65 questions. Almost everywhere a chunk holds the answer, words or message vectors already find that message. A quick Python simulation promised +1 for the full chunk vote, and the real build lost 6, so now I use a simulation only to see whether a change can move an answer at all.

**The per-chat fold.** The page showed 3 results per chat (5 from the best one) and folded the rest into a "+N more" line with a command that lists them. The idea was to keep one noisy chat from filling the page. On 65 questions the answer was visible on 55 pages with just 20 results in rank order, and on 50 with the fold, the fewest of all page variants (a softer fold gave 54, 10 in rank order 52, and in the top 10 all of them tie at 48). And the agent never expanded the fold, and with it the answer reached the agent in 4 sessions of 7, on the 20-result page in all 7 (on 7 questions where the fold hid the answer). So I removed it, the page is now 20 results in rank order, details on [search-page-shape](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/search-page-shape/README.md).

4 more questions are found by no list, not even the best conversation chunk, when the question itself is the query. Ranking won't fix that, the agent needs another query there, for example a name.

## What I did not measure

- The word search's share of 63 of 79. The same build changed a lot more, and I did not rerun qmd. The agent and model were the same everywhere (Hermes with gpt-5.6-terra).
- The agent's own queries. In the list check the query is always the question as written, one per question, while an agent usually writes its own words and searches several times.
- How the new page without the fold changes the list numbers. The tables above come from builds that still had the fold, and the lists there are counted after it.
- A check on new questions. I picked every variant on the same 65 questions, and some of them were already used when I tuned tg's search earlier.
- Other people's data and other sources. One person, Telegram only.
- Messages without text. 3 answer messages have no text, and no list will find them.

All of this is already in cli-core's main branch and ships with the next cli-core release, and reaches wcat with wcat's next release. If you also run hybrid search for agents, I'd check it the same way: turn the meaning part off and look at what the words return for a whole question.

If you run this on your own search, write to me with the numbers you got.
