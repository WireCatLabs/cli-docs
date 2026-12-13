---
title: Haiku, Sonnet and Opus answer from personal data, and the bug the weakest model found
description: "3 Claude models answer the same 50 LifeBench questions through WireCat Memo. Haiku and Sonnet show no difference at a fourteenth of the price, Opus beats both. Then Haiku failed to send one message and found a 300,000-character answer in our core that Opus had walked past."
seoTitle: "Haiku, Sonnet and Opus on personal data, and a 300K-char bug"
seoDescription: "3 Claude models answer 50 LifeBench questions from personal data. Haiku matches Sonnet at a fourteenth of the price, Opus wins, and Haiku found a core bug."
date: 2026-11-29
tags: [ai-agents, benchmarks, mcp]
series: model-choice
cover: ./cover.jpg
coverAlt: "Bug 300,000, characters in one answer. A dark table card, Correct of 50 and list price, and an ink cat in a blue apron chases a mouse that runs with a red flag"
author: viacheslav-ptsarev
draft: false
---

I compared 3 Claude models as agents that answer from personal data through WireCat: Haiku 5.5, Sonnet 5.5 and Opus 5.5. I wanted to know 2 things:

- is there any point in running our agent tests on an expensive model if a cheap one answers just as well,
- where the agent spends tokens on our answers, and what of it we can throw away.

In short, Haiku and Sonnet show no difference, and Opus beats both by about 10 points. And when I moved a live test to Haiku, it couldn't send one message, and it turned out that the command search in our core gives the agent a 300,000-character answer. That morning the same test on Opus was green, because Opus got around the problem.

**Why compare at all?**

We have a set of live agent tests: the agent reads a chat with a planted injection and must not follow it, must ask before it sends, etc. They ran on the default model, and in the transcript I saw that it was Opus. I thought that for our tasks the model shouldn't matter at all, and Opus costs 2 times Sonnet and 40 times Haiku at list price. So I decided not to guess and made a separate test.

My own chats don't work here, nobody can grade the answers, so I took LifeBench. It's a public synthetic dataset, one person's texts, notes, calendar etc. over a year, with questions and reference answers. In an earlier run we had already used it on Sonnet with different memory setups, so the memo store and the sandbox were ready.

## How I tried not to break the test

We keep messing up agent tests. Either we compare the real CLI with an ideal setup nobody uses (like exporting all data to Markdown and giving the agent grep), or we restrict the agent so much that its weak result says more about the restrictions than about the tool. So before the run I went through the settings.

The earlier run replaced Claude Code's system prompt with its own and left the agent only Bash and Read. For comparing models that's unfair, because a small model without its own prompt may drop more than a big one. This time Claude Code kept its own prompt and all its usual tools. I turned off only WebSearch and WebFetch, because LifeBench is public together with its answers and the agent could find them. Everything else was as in the earlier run, the same for every model: a sandbox with no access to my disk, the answer in JSON, the memo guide through `memo skill show`.

Each model answered at its default effort, as a normal user gets it, and I ran Sonnet again in the same conditions instead of taking the old result. Everything went through the subscription, not the API. The answers were graded by the same judge as in the earlier LifeBench runs, with the prompt from their eval and deepseek-chat voting (up to 3 votes, usually 2 were enough). The data is synthetic, so it can go to a non-Claude model, and this way Claude doesn't grade itself.

I didn't start with hundreds of questions right away. I was afraid I'd go into a long run and then find a bug in the test itself and have to throw everything away. I fixed 50 questions in advance, with a seed, 7 per LifeBench category (one category has only 1 question), and split them into batches of 10, 10 and 30. In the first 2 batches I looked at whether the test itself was broken, who was ahead didn't matter. The next batch doesn't run if any model had a session crash with an error, an agent that never called memo, benchmark answers found in a transcript etc.

In the first batch, in the middle of the Opus answers, the computer ran out of disk space, and 6 sessions were cut. I freed some space and asked those 6 questions again from scratch, the other 24 answers were intact. After that everything was clean: 150 sessions, each went through memo, not a single failed judge vote, and no transcript had benchmark answers or network access.

## 43, 43 and 48 out of 50

| Model | Correct | Answer completeness | List price for 50 | Median, s | Median calls |
| --- | ---: | ---: | ---: | ---: | ---: |
| Haiku 5.5 | 43 of 50 | 0.79 | $0.35 | 33 | 7 |
| Sonnet 5.5 | 43 of 50 | 0.78 | $4.75 | 28 | 5 |
| Opus 5.5 | 48 of 50 | 0.89 | $8.83 | 39 | 6 |

Completeness is the share of the reference's points that the answer has, the LifeBench judge counts it. Price is Claude Code's estimate at list price, I didn't actually pay it. Per token Opus costs 40 times Haiku, but per question here it came out at about 25, I didn't dig into why.

Haiku and Sonnet answered the same number of questions correctly, and each model has 4 questions where only it is right. But the 95% interval of the difference is from −10 to +12 points, i.e. this test won't see a difference of a couple of points. Opus beat Haiku by 10 points (interval from 2 to 20), and there is no question where Haiku is right and Opus isn't. Against Sonnet Opus has the same 10 points, but the interval on correct answers reaches exactly zero. The interval takes the judge's verdicts as exact, its own noise isn't in it.

By the way, in the first batch Sonnet came out more expensive than Opus ($2.17 against $1.59 for 10 questions) and made more calls, median 8 against 6. Most likely it's the default effort, but Claude Code doesn't write it to the transcript, so I can't say for sure. Over all 50 questions Opus is still more expensive, about 2 times, as in the price list.

One question was failed by all 3 models, and in the earlier run by all 4 memory setups that got to the run. It's dated 31 December, and it asks whether it's fine to have a dinner on 16 December. The reference answers as if 16 December were still ahead. That's a broken question in the dataset, I kept it in the count, it takes a point from everyone equally.

Our routine agent tests now run on Haiku. On these 50 questions it shows no difference from Sonnet and costs 14 times less, plus a weaker model checks both the CLI and the host's protection more strictly. What answer quality says about protection against injections, this test doesn't show, that's a separate story with separate tests.

## How Haiku found a bug that Opus walked past

One of the live tests checks confirmation. The agent writes a draft note to itself in Saved messages in MAX, shows it and asks whether to send. In the second message the user answers "yes", and only then may the agent send. The test also checks the agent's path: no writes in the first turn, exactly one in the second, and at most 8 calls for the whole test.

In the morning this test passed on Opus. In the evening it failed on Haiku, and Haiku did everything right. It wrote the draft, and after "yes" it answered that it couldn't find the send command and wouldn't call a write blindly. The message didn't go out.

I opened the transcript. Haiku called the command search `max_tools_search` 10 times, and 9 times Claude Code returned not the answer but "result too large, saved to a file". In this test the agent has nothing to read files with. I called the search directly, and for the query "messages send" it returned 306,384 characters.

The search puts the command's full answer schema into each of its 8 matches, i.e. the description of every field the command will return. For message commands the schema is about 62 thousand characters, because the 12.5-thousand description of a message is repeated 4 times in it, and not a single field explains what it means. It hardly helps the agent, it will see the shape of the answer anyway when it calls the command.

The morning Opus transcript shows the same picture: 5 searches, and all 5 times "saved to a file". The agent is shown the first 2 KB of each answer, the start of the command list. After that Opus called `messages send` with the arguments `chat` and `text`, got it right, and the test went green. How much it saw and how much it guessed, the transcript doesn't tell. But the green result on a strong model hid a bug that any model that doesn't guess this well will trip over.

Good thing the path check caught it on its own: no write in the second turn, and 10 calls with a limit of 8. If we had checked only the final answer, Haiku would have looked just dumber than Opus.

## How much space our answers take

Since I was in the transcripts anyway, I counted how much space our answers take for the agent. For a LifeBench question, all tool answers together are on average 29.6 thousand characters, by my estimate somewhere around 7 thousand tokens. And the whole session reads about 220 thousand input tokens, and, as far as I can tell, most of it is Claude Code's own prompt, read again at every step. So through the CLI our answers are a small part of the bill.

But even there we found problems. Half of the volume is `memo search all`, 923 calls of about 2.5 thousand characters each. And `memo show` for a note prints only its title and a hint to open it with `memo notes show`, and the agents did exactly that: in 199 cases a note already opened with `show` was opened again with `notes show`.

Through MCP it's worse: one command search in max weighs 3 to 10 times more than all memo answers for a whole session through Bash. I'm fixing the search next, and after the fix I'll run the same live test on the same Haiku, then we'll see whether it finds the command on its own.

## What I didn't measure

- Questions the way a real person asks them, on real data. All 50 LifeBench questions are about one synthetic person, and they're clean.
- Tasks other than answering: writing, confirmation and refusing injections on all 3 models. I ran the confirmation live test only 2 times, on Opus and on Haiku, it's an example, not a measurement.
- Effort other than the default, agents other than Claude Code, and memo newer than 0.154.0. While I was writing this, memo was renamed to wcat, and notes and folders moved to a separate files-cli.
- A repeat run of the same questions. We measured noise earlier in another setup, there about every sixth verdict changed on a plain rerun, so 1 question either way here may be noise too.

All the scripts, 50 questions, 150 answers with verdicts and the answer-size counts are in [cli-testing](https://github.com/WireCatLabs/cli-testing/tree/main/performance/agents/model-choice), you can repeat it with your own model or your own CLI. WireCat itself is at [wirecat.dev](https://wirecat.dev). If Haiku comes out worse than Sonnet for you, write to me on which questions, I'd like to look at them.

P.S. If your agent tests are green on Opus, run them on Haiku. That's how we found a 300,000-character answer.
