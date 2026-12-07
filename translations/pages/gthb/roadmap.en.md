---
title: "Roadmap"
---

Your agent already reads your GitHub issues, pull requests, commits and READMEs offline with `gthb`, and the rest of
GitHub live. You learn here what works today and what is still missing, before you build a workaround. There are no
dates. To ask for something, open an [issue on GitHub](https://github.com/WireCatLabs/github-cli/issues).

## What works today

`gthb` signs in with a code on GitHub's page through WireCat App, or with a read-only fine-grained token, from the
command line or from WireCat Desktop. It copies the issues of the repositories you choose, with their comments,
labels, milestones and assignees, and each repository's README, into the local store on your computer. You and your
agent list issues by repository, state, label or assignee, open one with its newest comments and find issues by their
words, or by meaning after `sync --embed`, with no network. Open issues assigned to you become your tasks. The same
sync keeps pull requests with their reviews, commits and releases without their code. `pulls`, `commits` and
`releases` list them offline, and `pulls search` finds pull requests and releases by their words. Every other read operation of GitHub's REST API that returns no code is a
command in the `api` group, over the command line or MCP. Comments, labels and closing on issues and pull requests
reach GitHub only after you turn on each write. See [start here](./index.md).

## Not there yet

- GitHub Projects boards.
- Merging or approving a pull request. No command does it, by design.

What changed in each released version is in the [changelog](./changelog.md).
