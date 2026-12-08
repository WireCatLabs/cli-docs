---
title: "Your agent files issues in Linear, edits pages in Notion and replies in Slack"
description: "In Linear the agent creates issues with a due date and a milestone and writes documents, in Notion it edits parts of a page without overwriting other people's edits and moves pages, and in Slack it replies in threads and adds reactions. What it can do by itself and how to limit it."
seoTitle: "Your AI agent files Linear issues and replies in Slack"
seoDescription: "Your AI agent creates Linear issues with due dates, edits parts of Notion pages without overwriting others and replies in Slack threads. How to limit it."
date: 2026-12-08
tags: [release-notes, ai-agents]
cover: ./cover.jpg
coverAlt: "Linear 0.9.0. On light lilac paper, a terminal with Linear, Notion and Slack commands, and an ink cat in a blue apron lies stretched along the top edge"
author: viacheslav-ptsarev
draft: false
---

Your agent now files an issue in Linear for next Friday, fixes one paragraph on a Notion page and answers a colleague in a Slack thread by itself, through the same WireCat tools it already uses to search these services. WireCat copies Linear, Notion and Slack to your computer so the agent can search them offline, and the writes go straight to the service.

Most of the news is in Linear, which got version 0.9.0. Notion and Slack learned all of this back in the second half of November, and there was no site post about it. For each service you'll see what the agent does by itself, where it asks you and how to forbid what it shouldn't do.

## Linear: an issue with a due date and a milestone right away

An issue now gets a due date and a milestone when it is created, and milestones can be listed and created:

```sh
lnr work issues create --title "Write the upgrade guide" --assignee ada@example.com --due 2026-12-10
lnr work milestones create --title "Beta" --project "Billing revamp" --due 2026-12-10
lnr work issues list milestone:"Beta" due:none
```

A due date can be a day, `today` or `3d`, and the list finds issues by day, by a range or with no due date (`due:none`). And in the filters and the issue writes, where an id was needed before, a name works now: a handle, a person's name or part of a project's name, if only one project has it. The agent no longer has to look up an id first to give an issue to a colleague in the right project.

Linear documents used to be only copied to you and found by search. Now the agent can write them, `documents create` and `documents update`, and the answer has the document's link:

```sh
lnr work documents create --title "Upgrade notes" --project "Billing revamp" --text "# Notes"
```

Since 0.8.3 an issue also keeps the links Linear's GitHub integration added (branch, PRs, commits) and its relations to other issues, so the agent sees which PRs belong to an issue. And a key like `ENG-214` in a message, a note or a document now links to the issue itself.

lnr sends issues, comments and documents without asking, they are `allow` by default. To see what would go to Linear, use `--dry-run`, and nothing is sent. Since 0.9.0 it also gives an error when the copy has no such id or name, instead of saying it all went fine. The agent can't give an issue to anyone but you until you allow it, and now that holds for raw `api` requests too:

```sh
lnr work config set permissions.issues.assign-others allow
```

Deletes and archives ask by default (`ask`). But over MCP there's nobody to answer, and `ask` lets the command run there. If the agent may not delete anything in Linear, forbid it with one key. The agent can't loosen permissions itself, such a `config set` works only from your own terminal:

```sh
lnr work config set permissions.linear.delete deny
```

## Notion: fix part of a page without overwriting anyone

The agent can change just the part of a page it needs instead of rewriting the whole page. It reads the page, gets its fingerprint (sha256), and passes it back when it writes. If the page changed since then, the write is refused, and your newer edit isn't overwritten:

```sh
notion personal documents update PAGE_ID --payload '[{"old": "Due Friday", "new": "Due Monday"}]' --expected-fingerprint SHA256
```

Notion has no conditional write, so notion reads the page again right before the write, and an edit that slips in after that read isn't caught. But the old text the write replaced is always kept in the local versions.

Page versions also pile up with every sync, for a year by default (`keep_versions_for_days`). You can see what a page used to be, and what changed in Notion during the day:

```sh
notion personal documents history PAGE_ID
notion personal changes --since 1d
```

The agent can also move a page under another page or into a database (`documents move`), rename it (`documents rename`) and change its icon or cover. It adds a row to a database with its field values, each value checked against the field's type, and finds rows by their values live in Notion:

```sh
notion personal rows list DATABASE_ID --filter Status=Open --filter "Due<2026-12-01"
```

The agent finds open comments on pages by search, and can edit or delete its own comment.

notion creates and changes pages right away, and deleting asks by default. As in Linear, over MCP that question isn't asked. If the agent may not delete pages, forbid it, and that also stops deleting comments and deletes through raw `api`:

```sh
notion personal config set permissions.documents.delete deny
```

## Slack: reply in a thread

The agent can reply in a thread, add a reaction and attach a file. `--also-to-channel` shows the reply in the channel too, like the checkbox in Slack itself, and `--md` turns Markdown into Slack's formatting:

```sh
slk personal messages send "#general" "Ship it" --reply-to 1732791234.123456
slk personal reactions add "#general" 1732791234.123456 👀
```

In a terminal slk asks you first. Over MCP there's no question, so the agent sends, edits and reacts right away, and it may never delete a message. Every write stays in `slk personal runs list`. And `mcp add` won't connect a profile with writing tools until you look at its permissions and add `--allow-writes`. To keep the agent from sending messages:

```sh
slk personal config set permissions.messages.send deny
```

If there's no command for what you need, `slk personal api` has a command for every Slack Web API operation.

## How to update

In WireCat Desktop click Update all on the Tools page. In a terminal, `lnr upgrade`, `notion upgrade` and `slk upgrade`. The Linear command is `lnr` since 0.10.0, and `linear` stopped working in 0.11.0. If your version is older than 0.10.0, run `linear upgrade` once. Everything new in Linear is in 0.9.0, except the GitHub links and the `ENG-214` links, which are in 0.8.3.

More in the docs for [Linear](/en/docs/linear), [Notion](/en/docs/notion) and [Slack](/en/docs/slk) and in the CHANGELOGs of [lnr](https://github.com/WireCatLabs/linear-cli/blob/main/CHANGELOG.md), [notion](https://github.com/WireCatLabs/notion-cli/blob/main/CHANGELOG.md) and [slk](https://github.com/WireCatLabs/slack-cli/blob/main/CHANGELOG.md).

If your agent already writes to these services, tell me in [Discord](https://discord.gg/DebENqbRrJ) what's missing.
