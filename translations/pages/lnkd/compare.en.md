---
title: "Compared with LinkedIn's archive"
---

Pick the way of getting your LinkedIn data onto your computer that fits you: `lnkd`, which keeps a copy up to date
through LinkedIn's API, or the archive LinkedIn lets every member download, loaded once with `wcat`. Both put your
connections and messages into the same local store, where your AI agent finds them next to your mail and chats. The
table shows what each one gives and what it needs.

The marks for `lnkd` come from its documentation and changelog for lnkd 0.1.0, checked on 7 December 2026. The marks
for the archive come from [load your exports](/en/docs/load-exports#linkedin) and LinkedIn's
[help page on downloading your data](https://www.linkedin.com/help/linkedin/answer/a1339364). Nothing was tested on a
live account for this page.

**On this page:**

1. [Features](#features)
2. [When the archive fits better](#when-the-archive-fits-better)

✅ yes · 🟡 partly · ❌ no

## Features

| Task | lnkd | LinkedIn archive with `wcat` |
|---|:-:|:-:|
| Messages and connections in the local store | ✅ | ✅ |
| Invitations in the local store | ✅ | 🟡 only those with a note, kept as messages |
| Your profile and LinkedIn's other tables, searchable | ✅ | ✅ |
| New messages and deletions reach the copy without a new download | ✅ | ❌ |
| Publish a post you wrote | ✅ | ❌ |
| Works for members outside the European Economic Area (EEA) and Switzerland | ❌ | ✅ |
| No LinkedIn app or token to create | ❌ | ✅ |

| | lnkd | LinkedIn archive with `wcat` |
|---|---|---|
| How you get the data | `lnkd personal sync`, again whenever you want fresh data | **Download your data** in LinkedIn's settings, then `wcat records import` |
| How long it takes | The data can take hours to appear after you allow access, then each `sync` reads it | LinkedIn emails a link, in about 10 minutes for a few kinds of data, within 24 hours for the full archive |
| What you need | A LinkedIn app of your own and its token, in the EEA or Switzerland | A LinkedIn account and `wcat` |

`wcat search all` finds the data either way. From 20 December 2026, LinkedIn leaves e-mail addresses, companies and
titles out of the archive's connections file. An archive requested before that date still has them.

## When the archive fits better

- **You live outside the EEA and Switzerland.** LinkedIn opens its API only there. The archive works everywhere.
- **You need the data once.** One archive, loaded once, is enough to find old conversations and connections.
- **You do not want to create a LinkedIn app.** The archive needs only your LinkedIn account.

If `lnkd` fits, start with [installation](./installation.md).
