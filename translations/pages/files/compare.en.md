---
title: "Compared with other tools"
---

Keep your notes where they are and let your AI agent search them. Files reads your notes folders, Obsidian vaults,
PDF and Word files into the local store on your computer, and your agent finds a passage with the file it came from.
Other open tools read a folder of notes too, but most of them are memory engines that need a model or a server. This
page puts Files next to them so you can pick the one that fits.

The marks for the other tools come from each project's own documentation, checked on 24 October 2026. Each mark links
to the page it comes from. The marks for Files were checked against the notes code of memo 0.131.66, which Files
took over. Search across mail, chats and meetings, people and memories are in [wcat](../wcat/compare.md).

**On this page:**

1. [Features](#features)
2. [When another tool fits better](#when-another-tool-fits-better)

✅ yes · 🟡 partly · ❌ no · ➖ not in its documentation

## Features

| Feature | Files | Hindsight | mem0 | Graphiti | Cognee | basic-memory |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Reads a folder of notes | ✅ | ✅ [↗][hs-int] | ➖ | ❌ [↗][gr] | 🟡 [↗][cg] | ✅ [↗][bm] |
| Every hit names its source | ✅ | ✅ [↗][hs-core] | ➖ | 🟡 [↗][gr-mcp] | ➖ | ✅ [↗][bm] |
| Installs without Docker or a database server | ✅ | 🟡 [↗][hs] | ✅ [↗][m0] | ❌ [↗][gr-db] | ✅ [↗][cg] | ✅ [↗][bm] |
| Works with no LLM key | ✅ | ❌ [↗][hs-core] | ➖ | ❌ [↗][gr-env] | ✅ [↗][cg-news] | ✅ [↗][bm] |
| Hosted cloud, so the same notes are there from any device | ❌ | ✅ [↗][hs-price] | ✅ [↗][m0] | 🟡 [↗][gr] | ✅ [↗][cg] | ✅ [↗][bm] |

Files never changes the files it reads. Search by meaning uses a local model, and word search works without it.

## When another tool fits better

- **You want an agent to write and rearrange your Markdown notes.** basic-memory reads and writes the notes
  themselves over MCP. Files leaves your files as they are.
- **You want memory to build itself from what you read.** Hindsight, mem0, Graphiti and Cognee use a model to pull
  facts out of text. Files keeps the text and its source, and facts are recorded in wcat.
- **You need the same notes on several devices.** basic-memory and the hosted tools sync through their cloud. Files
  keeps one store per computer.

If Files fits, start with [installation](./installation.md).

[hs]: https://github.com/vectorize-io/hindsight
[hs-core]: https://github.com/vectorize-io/hindsight#core-concepts
[hs-int]: https://hindsight.vectorize.io/sdks/integrations/obsidian
[hs-price]: https://vectorize.io/pricing
[m0]: https://github.com/mem0ai/mem0
[gr]: https://github.com/getzep/graphiti
[gr-db]: https://github.com/getzep/graphiti#requirements
[gr-env]: https://github.com/getzep/graphiti#optional-environment-variables
[gr-mcp]: https://github.com/getzep/graphiti/tree/main/mcp_server
[cg]: https://github.com/topoteretes/cognee
[cg-news]: https://github.com/topoteretes/cognee#latest-news
[bm]: https://github.com/basicmachines-co/basic-memory
