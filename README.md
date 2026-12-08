# cli-docs

The documentation site for the owner's command line tools, at [wirecat.dev](https://wirecat.dev) — today
[max](https://github.com/WireCatLabs/max-cli) and [tg](https://github.com/WireCatLabs/tg-cli). Built with
[Fumadocs](https://fumadocs.dev) as a static site, in English, Russian and Spanish, and readable by
agents: `/llms.txt`, `/llms-full.txt` and a Markdown copy of every page.

How the site is laid out: [docs/DESIGN.md](docs/DESIGN.md). Picking up the work: `HANDOFF.md`, kept on the
working machine and git-ignored.

Each tool keeps its reference pages in its repository's `docs/`, laid out by
[STRUCTURE.md](docs/STRUCTURE.md); `pnpm sync` copies them at the reviewed release tag in `tools.json` (`docsRef`).
Shared installation, agent and MCP guides live here in `content/docs/`, in all three languages.
Tool translations and the concise entry pages live in `translations/`. They are installed after
release sync; `content/upstream/` holds the untouched release pages locally. `pnpm docs:localize`
checks per-locale source fingerprints, heading structure, executable examples, literals and link destinations.
Changed upstream text requires a translation review before a successful build. Original heading
anchors remain available alongside translated headings, and Markdown copies keep their language.
Reviewed release errata are applied after validation from `scripts/docs-corrections.json`; exact
matches prevent silently applying an old correction to a new source. Findings are in `docs/reviews/`.

## Running it

```sh
pnpm install
pnpm sync                # reviewed released tools, with source-matched translations
pnpm dev                 # http://localhost:3000
```

`pnpm dev` shows the ideas page on sample data. `bin/ideas-local` runs it on the real API instead: wirecat-api on
:3000 and this site on :4321, each from its own worktree at `origin/main`, with `NEXT_PUBLIC_IDEAS_API_URL` pointing the
page at the local API (read only by `next dev`; builds use `ideas.apiUrl`). It prints how to sign in. Ctrl+C stops both.

`pnpm build` is `pnpm sync` (release tags), `pnpm agent-files` (llms.txt, llms-full.txt, the pages as Markdown and
the search index, into `.agent-files/`), `next build` into `out/`, and a copy of `.agent-files/` into `out/`. Outside
Next, those files keep the build from bundling every compiled page three more times (see `lib/agent-files.ts`).
`pnpm dev` serves them live. Then:

```sh
pnpm lint && pnpm typecheck && pnpm test
pnpm check:links         # HTML/Markdown targets, anchors, duplicate IDs and unexpanded components
pnpm check:seo           # metadata, hreflang, JSON-LD, social images, sitemap and robots
PLAYWRIGHT_EXPORT=1 pnpm exec playwright test tests/site-quality.spec.ts
```

## Landing page

The homepage uses the owner-selected compact editorial layout in English, Russian and Spanish.
`pnpm landing:export` exports the reviewed source and translations from
`design/homepage-chat-treatments/release-source.json` and `release-locales.json` into `lib/editorial/`.
The scoped stylesheet preserves the reviewed cascade without affecting docs or About.
`components/landing/editorial.tsx` adds agent setup, copy, scenario/provider choices, follow-ups,
search and the editable estimate; event listeners are cleaned up on navigation.
`/{lang}/features` and `/{lang}/examples` provide the reviewed capability and scenario pages.
The full search playground remains at `/{lang}/docs/search`.

All exploratory pages stay in `design/`, outside the static export. Run `pnpm design:serve` to
restore the five local preview collections. [The durable design inventory](design/homepage-chat-treatments/DESIGN-LINKS.md)
records the selected page, private studio, block library and every earlier design URL.
The original landing exporter and scenario sources remain available for About and historical reference.
Fonts and licences remain local in `public/fonts/`; contacts are configured in `site.config.json`.

## Blog

Posts live in `content/blog/<slug>/index.md`, with `index.ru.md` and `index.es.md` for the other
languages and images beside them. Front matter: `title`, `description`, `date`, optional `updated`,
`tags`, `cover` with `coverAlt`, optional `canonical` (the original elsewhere) and `draft`. Drafts
show in `pnpm dev` and in builds with `BLOG_DRAFTS=1`; production builds leave them out of pages,
lists, the feed, search and the sitemap. Tags come only from `content/blog/tags.json`: the build
fails on an unknown tag or an alias, and `pnpm blog:tags` lists them with their use counts
([how to choose](skills/blog-tags/SKILL.md)). Discord and Telegram discussion links and the
newsletter (the wirecat-api URL and the Turnstile site key) are set in `site.config.json` (`community`,
`newsletter`); each appears only once its values are set.

## Adding a tool

1. Lay out its `docs/` by [STRUCTURE.md](docs/STRUCTURE.md), with `docs/meta.json`, and have its
   `pnpm docs:check` run `cli-dev docs-check --pages`.
2. Release it, so a tag carries those pages.
3. Add it to [tools.json](tools.json): name, repository, npm package, the language its pages are
   written in, and a one-line summary in English, Russian and Spanish.
4. In its release workflow, after publishing, send the signal that rebuilds this site:
   `gh api repos/WireCatLabs/cli-docs/dispatches -f event_type=docs` with a token allowed to do that.

## Deploying

[deploy.yml](.github/workflows/deploy.yml) builds from the release tags and publishes `out/` to
Cloudflare Pages (project `cli-docs`, served at wirecat.dev) on a push to `main`, daily, and on a
tool's release signal; a failed run publishes nothing. It needs the secrets `CLOUDFLARE_API_TOKEN`
(permission: Cloudflare Pages — Edit) and `CLOUDFLARE_ACCOUNT_ID` in the `production` environment,
which only `main` can deploy to; without the token the deploy job fails. Run it by hand with
`ref: main` to publish what the tools are about to release.

## Licence

[Apache License 2.0](LICENSE).

The landing time estimate lives in `components/time-savings.tsx` and `lib/time-savings.ts`. Its timing assumptions are editable, and it shows when manual work would be quicker. Daily/monthly figures are scenario estimates, not product benchmarks.

The scenario top bar switches Telegram/MAX while retaining the current stable scenario ID. Prompts are copyable and link to the matching installation guide. Source links expand illustrated message excerpts with chat/date labels. Shared-store search keeps each result’s original provider and locator; MAX moderation/download syntax is adapted explicitly rather than only renaming the executable.

Documentation presentation is shared in `lib/remark-doc-usability.ts`: inline command mentions link
only to commands present in the current reference, existing links and executable fences stay intact,
and source-build sections on tool installation pages are collapsed. `components/docs-disclosures.tsx`
opens those sections for incoming anchors and TOC links. OS path tables retain all original Markdown
cells and add `components/platform-paths.tsx` for an automatic OS choice and manual comparison.
User-facing release copy adjustments live in `scripts/docs-corrections.json`; they apply after strict
translation validation, so sync preserves both the changes and the untouched upstream references.

Search vocabulary lives in `lib/search-intents.json`: reviewed task descriptions and error wording
are indexed on the matching existing pages in English, Russian and Spanish. `{tool}` becomes the
page's messenger command. Search prioritizes the current messenger unless the query names another;
this adds no model calls or embedding service. Add phrases here and rebuild to cover another task.

## Updating reviewed tool versions

`tools.json` pins each translated tool’s reviewed `docsRef`. Update that tag only after reviewing
every affected locale, its source fingerprint and any portal errata. Tool pages display the reviewed
version and link GitHub views to that tag. This makes daily/release-triggered deploys reproducible
when a newer CLI is released before its translations are reviewed. `--ref` remains an explicit
preview override; unreviewed source changes still fail the translation gate.

Telegram’s generated Bot API method appendix retains the pinned English schema descriptions.
Russian and Spanish pages label that section explicitly and mark it `lang="en"`; the bot guide,
installation steps and surrounding reference remain localized. This is recorded in the reviewed
portal corrections after source-preservation validation.

The reviewed releases are the `docsRef` values in `tools.json` (synced tools) and `authored-docs.json`
(memo and zoom, whose guides are written here), in English, Russian and Spanish.
The [October 8 guide review](docs/reviews/2026-10-08-reviewed-tool-guides.md) records the source boundary, translation review and retained errata.

### Keeping published documentation current

`tools.json` pins reviewed GitHub releases. The **Documentation release check** workflow checks GitHub stable releases and npm every day, on demand, and whenever the pins change. It maintains one tracking issue with source comparisons, changed public pages and a translation/errata checklist. It also raises the pins with `--prepare` and keeps one draft pull request from the `docs-updates/next` branch, with the same checklist as its description. CI rejects that pull request until the translations are reviewed: finish it on that branch, and the job stops rewriting the branch once someone else has pushed to it. When every tool is current, it closes its own tracking issue and the pull request. The report is also available in the workflow summary. Opening the pull request needs the repository setting "Allow GitHub Actions to create and approve pull requests"; without it the job warns and only the issue is kept. Checks on a pull request the job pushes wait for **Approve workflows to run**; a push by a person starts them as usual. It needs only the repository's built-in token; no translation-service key is required.

Run the same check locally:

```sh
pnpm docs:updates
```

Prepare an update in an isolated checkout:

```sh
pnpm docs:updates --prepare
```

Preparation verifies that GitHub and npm agree, captures the new upstream pages, and advances the proposed `docsRef` values. It leaves translations, correction rules and review fingerprints unchanged. Reports are written to ignored `.docs-updates/report.md` and `.docs-updates/updates.json`. Review changed pages, translate new or changed prose, and check command examples and errata before marking fingerprints reviewed. Unchanged content keeps its existing fingerprint.

`pnpm docs:freshness` compares every recorded `docsRef`, in both files, with npm's latest release and
exits non-zero when a tool's docs lag. It needs the network, so it is not part of `ci:quick` or the tests.
After updating the memo or zoom guides, raise their `docsRef` in `authored-docs.json`.

To capture one released tool without replacing the localized site pages:

```sh
pnpm sync --tool tg --capture-only
```

The remaining review gates are `pnpm docs:localize`, lint, tests, `pnpm search:check`, type checking, build, link checks and browser checks. CI rejects missing, stale or structurally changed translations. The scheduled workflow reports updates; it does not merge or deploy unreviewed documentation.

### Analytics and agent-readable documentation

Analytics use PostHog Cloud EU. The public project key and host live in `site.config.json`
(`analytics.posthogKey`, `analytics.posthogHost`); with an empty key nothing loads and no consent
banner appears. PostHog loads at idle, only on the configured production hostname. Visitors who
decline or do not answer are counted cookieless; Accept adds a persistent identifier and masked
session recording. Browser checks intercept the PostHog hosts. Owner setup in the PostHog UI:
[docs/POSTHOG.md](docs/POSTHOG.md).

Markdown twins resolve documentation links to their own Markdown URLs and expand the shared
installation component into instructions and agent prompts. `pnpm check:links` validates HTML
and Markdown targets and keeps code blocks intact. Deployment runs lint, tests, reviewed-release
sync, type checking, build, link/SEO checks and production browser checks before publication.

Localized search and social metadata are assembled in `lib/seo.ts`; reviewed descriptions live in
`lib/seo-copy.json`. Sitemap and robots routes export from the same public documentation source.
Social cards are generated locally at `/og/{en,ru,es}.png`. JSON-LD describes pages, breadcrumbs and
released source facts. Adding an undocumented tool reference without reviewed description copy
fails the build. Production builds also reject a missing or local public origin.

Documentation and the public pages use Inter from `@fontsource-variable/inter` (OFL), stored under
`public/fonts/docs-inter/` with its source hashes and licence. `scripts/docs-inter-font.test.ts` checks
the hashes and that each subset keeps its `prep` table: the older build assets lacked it and spaced
letters apart at small sizes. Docs routes preload their Latin/Cyrillic subsets through the shared layout;
landing routes use the existing selected heading/body fonts.

The browser quality suite checks representative landing, installation and long-reference pages
in every language at desktop/mobile widths, plus deferred search, keyboard dismissal and native
agent resources. `PLAYWRIGHT_EXPORT=1` serves `out/` with real 404s; the default browser configuration
continues to support development checks. Private full-site audit tools, credentials instructions
and detailed evidence live in the owner's separate `max-cli/docs_ai` repository.

### Inline documentation explanations

Use `<DocTerm term="local-agent" lang="ru" label="локального агента" />` in authored MDX to add
an inline information button. The popover supports hover, click, keyboard and touch, with Escape
and a close button. Definitions and localized guide destinations live in `lib/doc-terms.ts`.
Markdown twins expand the same definitions into readable text; code examples remain intact.
Use `<NodeSetupPrompt lang="ru" />` for the copied prerequisite-installation request; its
localized text lives in `lib/words.ts` and is also expanded into Markdown twins. Node.js and npm
explanations use the same term dictionary. The getting-started page introduces the outcome and
account connection before explaining CLI, skill and MCP. Documentation links use color, hover
and keyboard focus without underlines.
Installation prompts are short and platform-neutral. Windows environment recovery stays in each
cli's installation reference, rather than in the copied prompt.

`public/telegram-app-login.png` is an unmodified screenshot of the public
[my.telegram.org/apps login page](https://my.telegram.org/apps), captured on 2026-10-04 in a fresh
unauthenticated browser. No phone number, login code, API credentials or account QR was entered.
Its localized captions are reviewed portal corrections for the Telegram sessions page.

Documentation authoring: [rules](docs/AUTHORING.md), [task index](docs/README.md) and
[tooling](docs/TOOLING.md). The [implementation plan](https://github.com/WireCatLabs/cli-private/blob/main/archive/public-repo-workfiles/cli-docs/docs/plans/2026-10-07-documentation-system.md)
(private) records the source baseline and validation.

## Maintainers

- [Viacheslav Ptsarev](https://github.com/leemour) — founder and maintainer
