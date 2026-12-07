# Reviewing documentation changes

Review every affected reader path before merging a documentation PR or updating the site's
reviewed releases. The goal is to catch a wrong promise, an inconsistent term, a missing next
step or a broken translated page while it can still be corrected. Use
[AUTHORING.md](AUTHORING.md), [TERMINOLOGY.md](TERMINOLOGY.md) and the
[page ownership index](README.md) as the shared rules.

## Review a pull request

1. List the changed files and the affected reader tasks. Include public pages in every locale,
   shared UI copy, navigation, term hints, diagrams and Markdown output. Inspect native tool
   changes and translations when sync or a release pin changes; the final generated page alone
   is not the source of truth.
2. Read each changed page as a reader, including its unchanged opening and ending. It should
   explain what the feature is for, what the reader can do and what successful completion looks
   like before showing steps, syntax or configuration. Remove editorial openings such as “This
   page is about” and repeated account/agent setup outside onboarding.
3. Check the terms against TERMINOLOGY.md. Use AI agent/agent for the actor, distinguish a person
   from a contact, a messaging app from a messenger, a draft from a template, and an audience
   from sending permissions. Inspect prose surrounding code; preserve literal command and
   setting names. Verify that a technical word is explained where it first matters.
4. Verify every changed capability or consequential promise against the reviewed command
   contract and owning source. Check where an action occurs, what it changes, what is sent,
   what the reader reviews and which controls apply. For example, an agent returning reply text
   does not prove that a draft was saved in the messaging app. A bot's streaming draft API does
   not prove personal-account draft support.
5. Follow instructions and links in order. If a reader must choose an audience, grant a
   permission or fetch history, provide the next action or a precise guide link there. Remove
   duplicate Start here blocks from task navigation; preserve the actual getting-started links and
   incoming URLs. A renamed command or heading keeps no old anchor, and no page names an old command.
6. Read each locale's changed prose in full. Keep the same terms, capabilities, action boundaries
   and required context; matching code fences or fingerprints does not establish this. Verify
   headings, links, examples and diagrams in the exported Markdown as well as HTML. Never
   accept a translation fingerprint merely to make a check pass.
7. Run the checks appropriate to the change. For routine prose edits, use the targeted checks
   in [DEVELOPMENT.md](DEVELOPMENT.md). Refresh reviewed command contracts before the strict
   documentation check. For navigation, controls or rendering changes, exercise the affected
   routes in a browser, including keyboard use and mobile layout. Full export and broader
   browser checks remain required in CI.
8. Record findings with file/line, the rule, the problem, the correction and the evidence used.
   Recheck the final diff after revisions. An unresolved factual claim, unsupported example,
   broken reader path or terminology conflict is a reason to hold the affected change.

Use `rg` for a candidate list, then read the surrounding prose. These searches are review aids,
not pass/fail rules; code identifiers and quoted API descriptions can legitimately match:

```sh
rg -n --max-columns 180 --max-columns-preview 'This page is about|You need a.*connected|connected account.*agent' content/docs translations
rg -n --max-columns 180 --max-columns-preview 'model|assistant|AI app|модел|помощник|modelo|asistente' content/docs translations lib/doc-terms.ts lib/guide-orientation.ts lib/search-playground/copy.ts
rg -n --max-columns 180 --max-columns-preview 'Start here|Начните здесь|Empieza aquí' content/docs lib components
```

Do not edit generated `content/docs/tg` or `content/docs/max` pages directly. Correct native
prose in the owning tool repository, or use a reviewed portal correction with a source and a
reason. Internal maintainer documents and technical references can explain implementation terms;
that is different from introducing them without explanation in an ordinary task guide.

## Review the whole corpus before a release update

Create an inventory from the page index, shared metadata and each tool's metadata, rather than
checking only the landing page. Include all shared pages, messenger guides, translated locales,
sidebar and onboarding copy, public examples, agent-readable exports and the relevant term hints.
Assign a named reviewer to each portion and track which pages were read. Every changed page needs
a full read; a corpus review also covers unchanged pages that share the changed terminology,
setup assumptions or capability.

For a tool release, first inspect its command and behavior diff and capture the new public guide
sources using the reviewed-release workflow in [TOOLING.md](TOOLING.md). Separate runtime changes,
native guide rewrites, translated prose and portal corrections. Review the entire affected tool
and locale, including source overrides and corrections that a native rewrite may have made
obsolete. Preserve version pins and immutable evidence; do not change a runtime contract to make
an example pass.

Use a review table with one row per page/locale:

| Page and locale | Reader task | Terms and opening | Behavior evidence | Links and exports | Result and owner |
| --- | --- | --- | --- | --- | --- |
| Example: drafts-and-templates, en | Review a reply before sending | draft and template remain distinct; setup assumed | personal commands and adapter support checked; app-saving boundary stated | audience settings and anchors checked | fixed, reviewer name |

Mark a page reviewed only after reading its prose and checking the material claims. Record
remaining issues separately with their owning repository, proposed correction and source. A
successful CI run is evidence for its checks, not a declaration that the entire corpus follows
editorial rules.

## Community tools

A tool from outside WireCatLabs joins the site's "Community tools" group through a pull request that adds it to
`tools.json` with `"community": true`. Its pages then sync from its repository at the reviewed tag in `docsRef`, as
ours do; it never joins cli-core's list of WireCat tools.

WireCat tools hold personal data, so listing is not open submission (owner, 2026-11-06). Only approved publishers list
tools (an application or an invitation; the admission rule is still open). Each listing needs proof that our checks
passed on the tool, as much of it automated as possible, and a maintainer's approval last. The repository must be
public: npm generates no provenance for a private repository
([npm docs](https://docs.npmjs.com/trusted-publishers)), and its code cannot be reviewed. A private tool can only be
added on the owner's own computer, unchecked.

Automated checks on the pull request:

- **Built:** `pnpm test` runs `desktopProblems` and `registryProblems` (point 5 below).
- **Planned:** the release's provenance names the tool's repository and `release.yml` on `main` and, once it exists,
  the pinned WireCatLabs reusable workflow as the Build Signer URI (`job_workflow_ref`), with the tool's own
  `release.yml` as the Build Config URI (`workflow_ref`)
  ([Fulcio OIDs](https://github.com/sigstore/fulcio/blob/main/docs/oid-info.md)). npm checks trusted publishing
  against the calling workflow's name and needs `id-token: write` in both workflows
  ([npm docs](https://docs.npmjs.com/trusted-publishers)), so a publish step inside our reusable workflow fits it. A
  cross-organization call is not covered by the npm docs and needs a test release first.
- **Planned:** our standards checks re-run on the public source at the tagged commit, so no part of the proof rests on
  the maker's own CI.
- **Planned:** a secret and malware scan of the npm tarball.
- **Planned:** the fresh-agent audit (point 2) run by CI.

Until a planned check exists, the maintainer does it by hand. Review the entry against this list, and hold it until
every point has evidence linked in the pull request:

1. Every "Done when" check of the
   [New CLI checklist](https://github.com/WireCatLabs/cli-base/blob/main/docs/standards/new-cli.md#done-when) is
   green in the tool's own CI, on the tagged commit.
2. The fresh-agent audit passed: an agent given only the handbook's index and the repository found no gap left open.
3. Every command, example, help text and page names its profile explicitly; nothing picks an account by itself.
4. Nothing is published under the `@wirecat` npm scope, and the tool is not called "WireCat".

The tests reject a community entry with a `@wirecat/` package or a `WireCatLabs/` repository, and add the group to the
sidebar only while at least one such entry exists. The entry is also listed in `content/docs/meta.json`,
`meta.ru.json` and `meta.es.json`, like any tool. The steps for the tool's maker are on the public page
[List your tool in WireCat](../content/docs/build-list-tool.md).

### In WireCat Desktop

A community entry may also carry a `desktop` object: the catalog entry WireCat Desktop needs to install, check and
sign in the tool. Every deploy builds the entries that have one into
`https://wirecat.dev/registry/v1/desktop-tools.json` (`scripts/desktop-registry.ts`), signs it with minisign, and
serves the signature beside it as `desktop-tools.json.minisig`. The app shows these tools only to an owner who turned
on "Enable community tools" in Settings, and only from a list whose signature matches the key built into the
app. Merging the pull request is what publishes the entry, so the review below is the gate.

**For the submitter.** Add `desktop` with every key of a
[wirecat-desktop catalog entry](https://github.com/WireCatLabs/wirecat-desktop/blob/main/catalog/tools.json) except
the ones the entry already holds (`id`, `name`, `package`, `repo`, `summary`, `docs` and `community` are filled from
it). Write `null` for a command the tool does not have. `tagline` is at most 55 characters, `bin` is the program npm
installs, `storage` is the folder name and environment prefix the tool passes to cli-base's `resolvePaths`. Every
list holds plain command words only: letters, digits, `._:=,/+@-`, at most two leading dashes, and `{profile}`-style
slots. A community tool cannot set `partOf`, `commandPrefix`, `memory`, `taskBoard`, `bot`, `storeReset`,
`storeResetPreview`, `configRepair` or `signIn.command`. The tool must publish to npm with trusted publishing from its
own repository's `release.yml` on `main`: the app refuses a release that npm's provenance does not tie to it.

**For the reviewer**, in addition to the four points above:

5. `pnpm test` is green: `desktopProblems` and `registryProblems` run the app's rules (no shell syntax, no name,
   program, package or data folder of ours or of another entry, https links only). The app checks again on its own.
6. On the tagged release, `<bin> <doctor words>` and `<bin> <setup words>` run as written for a fresh profile, and
   every other command the entry names exists in that release.
7. The data folder in `storage` is the tool's own: once the tool is uninstalled, the app's Storage page offers to
   delete the folders it names.

The signing key's secret half is only in this repository's `production` environment (`REGISTRY_MINISIGN_KEY`,
`REGISTRY_MINISIGN_PASSWORD`), set by the owner with `bin/registry-key`; its public half is `registry/minisign.pub`
here and `src-tauri/registry-key.pub` in wirecat-desktop. Each deploy signs a list with a newer `version` that expires
after 30 days, so the daily deploy keeps it alive and a list nobody re-signs stops working.

## Official tools in WireCat Desktop

The same signed list carries WireCat's own tools in a key of their own, `official`, which Desktop releases older than
the change ignore. That is how a new official CLI appears in Desktop, translated and with its icon, without a Desktop
release. The design is in wirecat-desktop
[docs/dev/cli-registry.md, "Official tools"](https://github.com/WireCatLabs/wirecat-desktop/blob/main/docs/dev/cli-registry.md#official-tools).

- **Facts come from the CLI.** `pnpm registry:official` reads `contracts/wirecat.json` out of each of our tools' latest
  npm package, after checking it against npm's integrity, and writes `registry/official-manifests.json`. That file is
  committed, so the job that signs the list reads only reviewed files. The manifest is what the CLI's
  `--wcat-describe` prints, so nothing is installed or run.
- **The rest comes from `registry/official.json`,** keyed by the tools.json name: `id` when Desktop's id is another
  (`b24` is `bitrix`), `name`, `icon` (one SVG path on a 24 by 24 box, path commands and numbers only),
  `mcpPort` (from 8700 to 8769, one per tool, only for a tool whose package cannot name its port: a CLI of ours names
  it in its own identity, cli-base's `mcpPort`), `screen` (the Desktop id whose sign-in screens the tool uses, never a
  bot's) and `i18n` with `en`, `ru` and `es` texts: `name`, `tagline`, `summary`, `gives`, `asks`, `syncNote`.
- **A tool built into Desktop** takes only `i18n`, `icon` and `screen` from the list. Its commands stay the ones its
  catalog entry was tested with. **A tool Desktop does not have yet** takes everything: the manifest's commands, the
  site's summaries in `summaries`, and the texts above.
- **The drift check,** `pnpm registry:drift` and the Registry drift workflow (daily and on pull requests that touch the
  registry), fails when `official-manifests.json` is behind npm, or when Desktop's compiled catalog says something
  else than a manifest. A key the manifest leaves out or sets to `null` counts too, when the catalog runs something
  there. The check also fails when a command line in Desktop's catalog, on main or in its latest release, names a
  command the CLI's latest release no longer has. Each known difference is a line in `registry/drift-allow.json`
  with why, and with an `until` date or an `issue` link. "Not checked" is not a reason, and a line past its date
  fails. A line that no longer differs fails too. A CLI release that changes its manifest turns the check red until
  someone runs `pnpm registry:official` and commits the result. It also fails when a CLI's manifest names an MCP
  port (`desktop.mcpServer.port`, cli-base's `mcpPort`) outside 8700 to 8769, or one that another manifest, the list's
  `mcpPort` or Desktop's catalog gives another tool.

To add a new official CLI: list it in `tools.json` like any of our tools, give it an entry in
`registry/official.json` (the Russian and Spanish texts), run
`pnpm registry:official`, and merge. The next deploy signs the list, and each Desktop picks it up at its next start
after the daily fetch.

## Required evidence before merge or release

The PR description should state what the reader can do after the change, the pages/locales
reviewed, source evidence for changed behavior, any term decision, and the checks actually run.
For a release update, include the reviewed-release/translation report and any remaining native
source discrepancies. The reviewer should be able to reproduce the checks without personal
messenger data.

The shared checks are:

```sh
pnpm lint
pnpm search:check
pnpm sync
pnpm docs:release-notes
pnpm test
pnpm docs:contracts
pnpm docs:check
pnpm typecheck
```

CI additionally exports the site and checks links, SEO and the applicable browser suites. Check
that deployment runs sync before tests that read generated pages. After publication, verify the
changed public routes and the reader's main action. Fix the owning source when a check finds a
regression; do not remove an assertion or weaken a gate just to obtain a green result.
