---
title: "Roadmap"
---

Your agent already reads your GitHub issues and READMEs offline with `gthb`, and the rest of GitHub live. You learn
here what works today and what is still missing, before you build a workaround. There are no dates. To ask for
something, open an [issue on GitHub](https://github.com/WireCatLabs/github-cli/issues).

## What works today

`gthb` signs in with a fine-grained personal access token that can only read, and copies the issues of the
repositories you choose, with their comments, labels, milestones and assignees, and each repository's README, into the
local store on your computer. You and your agent list issues by repository, state, label or assignee, open one with
its newest comments and find issues by their words, or by meaning after `sync --embed`, with no network. Open issues
assigned to you become your tasks. The same sync keeps pull requests, commits and releases without their code, and
every read operation of GitHub's REST API that returns no code is a command in the `api` group, over the command line
or MCP. Nothing is ever written to GitHub. See [start here](./index.md).

## Not there yet

- Commands that read pull requests, commits and releases from the local store. Today your agent reads them live through the
  `api` group.
- GitHub Projects boards.
- Sign-in through the browser. Today you sign in with a fine-grained personal access token.
- A place in WireCat Desktop. Today you install `gthb` from npm.

What changed in each released version is in the [changelog](./changelog.md).
