---
title: "323 worktrees and a full disk: agents don't clean up after themselves"
description: "WireCat is written by many agents at once, every task gets its own git worktree, and no agent removes its own. On 1 December they took about 130 GB, /home hit 100%, and releases stopped. What helped, what didn't, and what follows from it."
seoTitle: "323 git worktrees filled the disk: AI agents don't clean up"
seoDescription: "Many AI agents write WireCat, each task gets a git worktree, and none removes its own. 323 worktrees took about 130 GB and stopped releases. What helped."
date: 2026-12-16
tags: [ai-agents, cli]
cover: ./cover.jpg
coverAlt: "Worktrees 323, 130 GB, /home at 100%. A dark table card, Worktrees on one disk, and an ink cat in a blue apron sweeps three small boxes away with a broom"
author: viacheslav-ptsarev
draft: false
---

On 1 December the /home partition on my computer hit 100%, and WireCat releases stopped. Most of the space was taken by 323 git worktrees that agents created for their tasks and never removed. About 130 GB. In this post:

- why cleaning the caches didn't help,
- why a script could remove only 35 worktrees out of 323,
- what follows from it, and why a bigger disk won't help here.

## Where 323 copies of the same code come from

WireCat is written by agents, many of them at once. So they don't get in each other's way, every task gets its own git worktree. That's a separate copy of the repository in its own folder, with its own branch and its own node_modules, and for Tauri apps also a Rust build folder of 5-12 GB.

The setup itself is fine, agents don't edit each other's files or switch each other's branches. The problem is the end of the task. The PR is merged, the agent writes its report and finishes, and the folder stays. No agent ever removes its worktree.

The agents have a rule - under 2 GB free, build nothing. It's a good rule, but this time it fired for everyone at once, and releases just stopped.

I counted the worktrees across all my projects. There were 323 of them, about 130 GB.

## I cleaned the caches and had less space

First I cleared the package manager caches (npm, pnpm, bun etc). That's the safest thing to delete, everything downloads again on the next install.

Before the cleanup there was 3.0 GB free. After it, 0.98 GB. So I was deleting things and ended up with less space than I started with. While the cleanup ran, other agent sessions kept working and filled it all back within minutes, and then some.

Caches rarely help here anyway. On 19 November cleaning them freed under 1 GB. When every worktree drags its own node_modules along, the caches are small change.

## 35 can go, 286 can't

Then I went through the worktrees themselves. A script can safely remove only the ones whose branch is already in main or merged through a PR, with no uncommitted files and no unpushed commits, and that nobody touched for more than a day. Also no process may be running inside. The script removes them with a plain `git worktree remove`, without `--force`, and keeps the branches.

That came to 35, 18 GB.

Another 286, 114 GB, hold uncommitted files or commits that are on no remote. It could be an unfinished task or junk left from an experiment, you can't tell from outside. Each one is my call, not a script's. If you remove such a worktree with `--force`, the uncommitted files are gone for good, they are in no branch.

So 130 GB were taken, and 18 could be freed safely.

## What can go from the ones that stay

The worktrees I have to keep still hold node_modules, build folders, Rust's target and the like. All of that is rebuilt by the next install or build, and no code lives in those folders.

I had checked this earlier, on 24 November. Back then these folders came to 40 GB in 142 such worktrees.

It's a useful trick, but it treats the symptom. New worktrees appear every day, each with its own node_modules.

## What I took from it

- **An agent removes its own worktree at the end of the task.** Not the next cleanup and not me, but the agent that created it, while it still knows what's in there and whether it was merged.
- **A database copy for tests shouldn't weigh 500 MB.** Agents also copy the database for tests. A full copy isn't needed there, 70 MB of the database itself plus links to the rest is enough.
- **A bigger disk solves nothing.** At this pace it fills up the same way, just a bit later.

I also have an agent skill for disk cleanup now. It shows what is safe to remove and how many GB that is, and what holds each remaining worktree. It deletes only after I say yes, even the safe things. And it never removes a worktree with uncommitted work by itself, it only lists them, and I decide. So I handed cleaning up after agents to an agent too, but with a button.

## What I didn't measure

- How many worktrees are really needed. 286 hold uncommitted work, but how much of it matters and how much is junk, I haven't gone through one by one yet.
- How much space worktrees will take in a month if agents start removing their own. The point about a bigger disk is my opinion, not a measurement.
- 35 and 286 don't add up to 323. My notes don't say what the other two are, so I don't count them either way.
- How much space the 70 MB database copies save in total. 70 and 500 MB is the size of one copy, not a measurement across all agents.

There's no public page with these numbers, it's my disk and my scripts. If you also run many agents in worktrees and got different numbers, or found another way to clean up after them, write to me, I'm really curious.
