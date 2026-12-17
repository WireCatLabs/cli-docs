---
title: Claude Code or Codex, and do you need a top model to answer from personal data
description: "Claude Code and Codex with 3 models each, Kimi through opencode and Gemini through Antigravity answer the same 24 questions about one person's synthetic archive through the same wcat. Claude Code with Opus and Codex with Astra scored the same, 16.5 of 20, and Haiku trails Opus by 4 questions."
seoTitle: "Claude Code or Codex: which answers better from memory"
seoDescription: "Claude Code, Codex, Kimi and Gemini with models of different tiers answer the same questions about one person's archive through one search. Answers and tokens."
date: 2026-12-16
tags: [ai-agents, benchmarks]
series: model-choice
cover: ./cover.jpg
coverAlt: "Agents 16.5 of 20, Claude Code + Opus and Codex + Astra. A dark table card, Correct of 20 and wcat calls, and an ink cat in a blue apron points up at it with a pencil"
author: viacheslav-ptsarev
draft: false
---

I gave the same 24 questions about one person's synthetic archive to Claude Code and Codex, each with 3 models of different tiers, plus Kimi through opencode and Gemini through Antigravity CLI, and all of them searched through the same wcat (that's WireCat search over chats, mail, documents etc). I wanted to know 2 things:

- Claude Code or Codex, is there a difference if their search is the same,
- do you need a top model, or does a small one answer just as well and for less.

In short, Claude Code with Opus and Codex with gpt-6.2-astra scored the same, 16.5 questions of 20 each, no gap between them shows. The model tier shows more, but not everywhere. Haiku answered 4 questions fewer than Opus, while in Codex the small Luna trailed Astra by 2 questions, and that's already within the noise. Kimi through opencode answered 14 and 14.5, and its small model is no worse than the big one. Gemini has done 1 run of 2 so far, then the weekly limit ran out, so its numbers are preliminary, more after 20.12.

**Why measure this?**

In the [previous test](/en/blog/haiku-sonnet-opus-and-a-300k-answer) I compared only Claude models, on LifeBench and through memo. There Haiku and Sonnet answered the same, 43 of 50, and Opus 48. Next I wanted to know whether WireCat works the same if I have Codex instead of Claude Code, and which model to pick if I don't want to burn the limits of the top one.

Plus we tuned wcat a lot on GPT's answers (in the last memory round the agent was Hermes with GPT), and I wanted to check that search didn't end up convenient only for GPT.

## How I tried to compare fairly

Every agent worked the way a normal person sets it up: its own CLI, its own subscription, its own system prompt and default effort. There were no API keys at all, only subscriptions. Because of that there's no control where all models run in one CLI, i.e. if Codex answers better than Claude Code, I can't say whether it's the model or the CLI itself. I compare CLI + model pairs as the user sees them.

Everything else is the same. The archive is the one from the [last memory round](/en/blog/memory-for-agents-round-3): one synthetic person, 2 years of life, 9,778 records, chats, mail, calendars etc. It's open, and every question has a reference answer. One wcat for everyone, 3.13.1, the store built once and attached to every session read only. The prompt is the same too: the date, the line "my chats, mail and the rest are in wcat" and the question itself, no hints on how to search.

Sessions ran in a bubblewrap sandbox: empty HOME, my disk not visible, network closed, out only to its own model's API. Even the user name inside is swapped for `agent`, otherwise `whoami` would give mine. For Claude and GPT it's just tidiness, but for Kimi and Gemini it's a hard rule, because my real data doesn't go to them. So here there's only synthetic data and a check that the agent sees nothing extra. All 479 sessions passed the check, there's no name of mine and no outside hosts in them.

By the way, in the sandbox Claude Code first ran commands in zsh and Codex in bash, and the date filter `date:[2026-11-01 TO 2026-11-30]` without quotes is taken by zsh as a file pattern and fails with "bad pattern". For the test I gave everyone bash. But if you have zsh (it's the default on macOS), the agent can hit the same thing, because the wcat skill writes this filter without quotes. I've already [filed it as a bug](https://github.com/WireCatLabs/wirecat/issues/1158).

There are 24 questions: 20 with an answer in the data and 4 without one. I drew them with a seed from 90 suitable ones, by type: a simple fact, a list, "the latest record wins" (a plan moved, an amount corrected) etc. I didn't take questions that used to cost millions of tokens. Every model went through every question 2 times, each time in a new session.

2 judges scored, Claude Haiku and GPT. Each saw all models' answers to a question at once and without names. An answer counts only if both said "correct". 47 answers where the judges disagreed were read by a third one, Sonnet, also without model names. Sonnet is a contestant itself, but no lean towards Claude shows: on questions with an answer its readings added 9 correct runs to Claude and 7 to Codex, and over all 24 questions it's even, 9 and 9. For every question I slipped in 2 deliberately wrong answers, each judge rejected 47 of 48, and the only "wrong" answer that got through in fact matched the reference.

Plus 3 controls to understand the scale: Haiku that got the ready records with the answer instead of wcat, Haiku with no memory at all, and a variant that answers "I don't know" to everything.

## 16.5, 16.5 and 12.5 of 20

The table has correct answers on the 20 questions that have an answer, averaged over 2 runs (the controls and Gemini have 1 run, Kimi k3 also 1 on 1 question). Tokens are input tokens per session, cache counted once. "Per correct answer" is all of a model's input tokens divided by its number of correct answers. Each provider has its own tokenizer, so tokens are worth comparing only within one provider.

| Agent and model | Correct of 20 | Input tokens per session, median | Input tokens per correct answer | wcat calls, median |
| --- | ---: | ---: | ---: | ---: |
| Claude Code + Opus 5.5 | 16.5 | 77k | 160k | 6 |
| Claude Code + Sonnet 5.5 | 15 | 50k | 88k | 3 |
| Claude Code + Haiku 5.5 | 12.5 | 58k | 130k | 4 |
| Codex + gpt-6.2-astra | 16.5 | 73k | 142k | 4 |
| Codex + gpt-6.2-sol | 17 | 79k | 144k | 7 |
| Codex + gpt-6-luna | 14.5 | 74k | 150k | 4 |
| opencode + Kimi k3.1-pro | 14 | 166k | 413k | 21 |
| opencode + Kimi k3, 44 sessions of 48 | 14.5 | 97k | 257k | 10 |
| Antigravity + Gemini low (preliminary, 1 run of 2, more after 20.12) | 14 | 50k | 154k | 4 |
| Haiku with ready records, 1 run | 18 | 18k | 28k | |
| Haiku without memory, 1 run | 0 | 20k | | |

**Is a difference real or just luck?**

There are only 20 questions. If I had taken another 20 of the same difficulty, every model's score would come out a bit different, and a gap of 1-2 questions could easily vanish or flip. So for each pair I checked how much the gap depends on the set of questions: 10,000 times I built a random set from the same 20 questions (some land in it twice, some drop out) and looked at the range the gap falls in 95% of the time. If a tie is inside that range, you can't say "this model is better": on another set of questions they might come out even.

Claude Code with Opus and Codex with Astra scored the same, and on other sets of questions the gap between them would move between −1.5 and +1.5 questions. Kimi k3.1-pro trailed both by 2.5 questions, but the range there is −1 to +6 questions against Opus and −1.5 to +6.5 against Astra, i.e. on another set it might draw level. Before the test I wrote down a rule: I count a gap between agents as real only if it is at least 5 questions of 20. On top of that, one model has to win clearly more single questions than it loses, with a margin for the fact that I compare 3 pairs: the more pairs you compare, the higher the chance that one stands out by luck. No pair got there.

But I can't say "they're the same" either. The test is small: even a real gap of 5 questions between models of one provider shows up on 20 questions and 2 runs only about half the time. For agents the bar is stricter, so probably even less often (I didn't compute that). So judging by the ranges, Claude Code with Opus and Codex with Astra differ by no more than 1-2 questions, but in general a test like this can miss even a gap of 5-7 questions. If you're choosing between them for working with memory, it gives no winner.

The model tier shows better, but only for Claude. Opus answered 4 questions more than Haiku, and in 95% of the rebuilt sets it stays ahead, by 1 to 7.5 questions. But if you simply count on how many questions Opus did better than Haiku and on how many worse, the lead isn't yet big enough to rule out luck completely. In Codex Astra is ahead of Luna by 2 questions, but the range is −0.5 to +5, i.e. Luna might catch up. And in Kimi the small k3 is even half a question ahead of the big k3.1-pro.

For tiers I also wrote the rule down in advance: the top model has to beat the small one by at least 3 questions, on average across all 3 providers, and not slide into a tie on other sets of questions. It came out at 1.8 questions, range +0.3 to +3.5. So the top model is ahead, that's visible, but by less than what I had called noticeable in advance. If you count only Claude and Codex, it's exactly 3 questions (range 1 to 5), but the rule was about all three, and Kimi pulls the overall gap down.

Within Codex the middle Sol even answered half a question more than the top Astra, 17 against 16.5. Within Claude Code Sonnet with its 15 landed between Opus and Haiku and spent the least per correct answer in Claude, 88k tokens against 130k for Haiku and 160k for Opus. In the previous test on LifeBench Haiku and Sonnet were level, here Sonnet is ahead by 2.5 questions, but on another set of questions Haiku might catch up (the range for this pair starts at −0.5 questions), so I wouldn't draw a conclusion from it.

In Codex the default effort differs: for Astra and Sol it's `low`, for Luna `medium`, and Luna is from the 6 line, not 6.2. So within Codex the tier difference is mixed with the difference in effort and generation.

## Kimi searches the longest

Kimi through opencode made the most wcat calls: k3.1-pro 21 per session by median, k3 10, and Claude and Codex from 3 to 7. A session has a cap of 30 calls, and k3.1-pro hit it in 20 sessions of 48. It didn't get more answers from that, 14 of 20, and a correct answer cost 413k tokens, 2.5-3 times more than for Opus and Astra (the tokenizers differ, so this is rough). And its session took 2 minutes by median against 15-26 seconds for Claude and Codex, but the providers' servers differ, so this isn't the speed of the model itself.

Plus Kimi ran out of subscription limits. I estimated the spend in advance, about 9 million tokens for Kimi, and it took 18.8 million, because both models searched much longer on the held-out questions than on the 2 pilot questions, k3 even more (on average 164k per session against 30k in the pilot). The subscription counts not in tokens but in 5-hour windows, and one window fit from 10 to 22 sessions. The run stretched over 6 windows in 2 days, and the last 4 sessions of 96 failed already on the monthly limit: "You've reached your monthly usage limit for this billing cycle". So in k3's second run 1 question with an answer and 3 without one didn't go through, 44 sessions of 48 in total, and on those questions it counts 1 run.

## Gemini is halfway so far

All Gemini numbers here are preliminary, 1 run of 2, more after 20.12.

Gemini through Antigravity CLI at first didn't start at all, because it keeps its sign-in in the system keyring, and the sandbox hides the keyring. I made a separate sign-in through a file just for this test, and after that everything went.

Web search in Antigravity can't be turned off, `search_web` simply has no permission setting, and the search itself runs on Google's side, so the sandbox doesn't catch it. So I counted every such call, and I wouldn't have counted a session that had one. In 23 sessions there wasn't a single one. Plus the weekly limit on this account is small, and I ran only `low` effort. The first run went through 23 questions of 24 and reached the 10% limit reserve I'd left. After the reset on 20 December the missing question goes, then the second run, `high` after it, and then the judges score the whole round again together with Gemini. The others' numbers may shift a little, as they shifted this time when Kimi and Gemini's first run were added (Sonnet, Astra and Sol went up half a question to a question).

On 1 run Gemini low answered 14 of 20, about like Kimi, and it used few tokens and calls, 50k and 4 per session. It opened the wcat skill in only 7 sessions of 23. The other models opened it in every session, except Haiku, with 21 of 48. Whether Gemini saw the skill in its list in the other 16 sessions can't be told from the bench's records (it logs only loaded skills), though in a test launch Antigravity did show it, and whether reading the skill would have helped it, I didn't check either.

## Where everyone goes wrong

For most models the hardest question type is "the latest record wins", for example which calibration date stayed in the end after a reschedule. Here agents get from 2.5 to 4 of 6, and Haiku with ready records 5 of 6. Lists, questions across several sources and dates have 3 questions each, so the types can't be ranked fairly.

Questions without an answer split the models more noticeably. Opus said it found nothing on all 4. Luna answered that way on 2, Gemini on 2 of the 3 it reached, the rest on 2.5-3. When a model got it wrong, it found a similar record and gave it as the answer, for example the kids' handover time from another trip. And one question, about yearly costs, where the archive has a very similar record about another contract, was failed by 8 models of 9 in all runs, only Opus said both times that there's no such figure. Here you have to remember that Haiku with no memory at all also scored 4 of 4, saying "not found" is easy when you search for nothing. The hard part is not grabbing a similar record when one turned up. I'd count such an answer as worse than "not found", because it sounds confident and nobody will go check it.

The control Haiku that got the ready records with the answer scored not 20 but 18. In both misses it decided there was no answer in the records. I expected 20 of 20 from it, and that condition isn't met. Plus at least 1 reference answer is disputable: in the question about slides the archive has a later correction "36 slides now, not 30", and 6 models of 9 answered 36 in at least one run. No model got this question, the control neither. I'll look into it, and I don't change reference answers until the round ends.

## What I didn't measure

- The models separately from the CLI. Each provider worked in its own CLI, and there's no "all models in one CLI" control.
- Effort other than the default. For Claude Code it's `medium`, I passed it explicitly, because the CLI doesn't print it. For Gemini only `low`.
- Real data. The archive is synthetic and in English.
- A set with no lean towards GPT. The questions come from the same held-out sets on whose GPT misses we used to fix wcat, so if there's a lean, it's more likely in Codex's favour.
- More than 2 runs. Between runs the same model differed by 0-3 questions, so a difference of 1 question here can be noise.
- The last 4 Kimi k3 sessions, the second run of Gemini low and Gemini on `high`.

The design, the choice of questions and the tables are in [cli-testing](https://github.com/WireCatLabs/cli-testing/tree/main/performance/agents/provider-tier), and the bench itself is in [wcatbench](https://github.com/WireCatLabs/wcatbench), you can run it with your own agent. WireCat itself is at [wirecat.dev](https://wirecat.dev), connecting it to Claude Code and Codex is described in the [docs](/en/docs/agents). I'll add Gemini here once it passes the second run. If you run it yourself and get something different, write to me.
