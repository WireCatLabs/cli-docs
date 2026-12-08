# Reading wirecat.dev analytics

How to find out how the site is doing: traffic, search, behaviour and conversions, and how to compare a release
against the weeks before it. Setting up PostHog is a separate page: [POSTHOG.md](POSTHOG.md).

Everything here is read-only. Creating goals, dashboards, insights or notebooks in any of these tools is a change
to the owner's account: ask first.

## Which tool answers what

| Question | Tool | Data since |
| --- | --- | --- |
| How many people visit, from where, which pages, what they click | PostHog EU | 2026-10-11 |
| Did they copy an install command or open the setup guide | PostHog events (below) | 2026-10-11 |
| Which Google queries show the site, clicks, CTR, position, by page and country | Google Search Console | 2026-09-30 |
| Is a page indexed by Google, how Google sees its canonical | Search Console URL inspection | live |
| Yandex shows and clicks, pages in Yandex search, crawl errors, sitemap problems | Yandex Webmaster | 2026-10-12 |
| How many Desktop installers were downloaded | GitHub release asset counts (`wirecat-desktop`) | all time |
| Trend of CLI installs | npm downloads API | all time |

Google Analytics 4 (`G-GKZ1KFCJ0E`) and Yandex Metrika (`113377132`) were on the site only from 2026-10-04 to
2026-10-11, when PostHog replaced them. They hold one week of history, most of it robots. Nothing current.

### Limits worth knowing

- Search Console has no API for the Page indexing (coverage) report. Indexed and excluded page counts are in the
  UI only. The sitemap's "indexed" field in the API reads 0 and should be ignored.
- Search Console hides rare queries. On a small site a large share of clicks has no query attached.
- Yandex Webmaster's `search-queries/popular` returns an empty list while the site's totals are small. The totals
  (`search-queries/all/history`) still work.
- GitHub release counts include the Desktop auto-updater, and npm counts include CI and registry mirrors. Use both
  as trends, not as numbers of people.
- PostHog counts visitors who declined cookies only if cookieless mode is on in the project
  ([POSTHOG.md](POSTHOG.md), step 2). Compare PostHog pageviews with a Google referrer against Search Console
  clicks for the same days to check it.

## Site events

Defined in [`lib/site-events.ts`](../lib/site-events.ts), sent through PostHog with `tool`, `locale` and
`surface` (`hero`, `header`, `footer`, `closing`, `installation`):

| Event | Fires when |
| --- | --- |
| `installation_command_copy` | an install command for tg, max or wa is copied (home or docs) |
| `setup_guide_open` | a link to `/docs/installation` is clicked on the home page |
| `desktop_download_open` | a link to `/download` is clicked on the home page |
| `first_prompt_copy` | one of the home page's ready first requests is copied |

PostHog also records `$pageview`. Autocapture is off in code ([`lib/analytics.ts`](../lib/analytics.ts)), so
there is no event for outbound links (GitHub, npm, Discord), for clicks on the installer files on `/download`,
for scroll depth, or for copies of other tools' install commands. A question about those cannot be answered from
PostHog until an event is added.

Before reading an event's numbers, check it exists in the deployed build: search the live JS for its name, or
check PostHog's event list. An event that is defined on a branch but not released has no data, which is not zero.

## Where the keys live

Never print a key, never put it in a URL or on a command line. Read it inside a small script from its file or the
keyring.

| Tool | Credential |
| --- | --- |
| PostHog | personal API token stored by `posthog-cli login` (EU host), or `POSTHOG_CLI_API_KEY` and `POSTHOG_CLI_PROJECT_ID` in the environment |
| Search Console, GA4 | the SEO service account listed in the owner's key index (`~/.claude/keys.md`), a mode 600 JSON file in `~/.config/`. It needs read access on the `sc-domain:wirecat.dev` property and the GA4 property |
| Yandex Webmaster, Metrika | `webmaster_token` in the Yandex key file listed in `~/.claude/keys.md`. Only the token of the Yandex login that owns the wirecat.dev host works |
| GitHub releases | `gh` login |
| npm downloads | no key |

## How to query

### PostHog

Use `posthog-cli api`, not the MCP server. Run `npx @posthog/cli api --agent-help` once and follow it.

```sh
npx @posthog/cli --host https://eu.posthog.com login        # once, opens the browser
npx @posthog/cli api call read-data-schema '{"query": {"kind": "events"}}'
npx @posthog/cli api info execute-sql
npx @posthog/cli api call execute-sql '{"query": "SELECT toDate(timestamp) d, count() FROM events WHERE event = '\''$pageview'\'' AND timestamp > now() - INTERVAL 28 DAY GROUP BY d ORDER BY d"}'
```

Useful queries, each for 28 and 90 days:

- `$pageview` by day, by `properties.$pathname`, by `properties.$referring_domain`.
- Each site event above by `properties.tool`, `properties.surface`, `properties.locale`.
- Funnel: `$pageview` on `/`, `/ru` or `/es` → `installation_command_copy` or `setup_guide_open` →
  `$pageview` on a `/docs/` path.

`npx @posthog/cli api skill list` lists PostHog's agent skills. `events-audit` inventories every event in the
code with its volume, but its last step creates a dashboard and a notebook: stop before that step unless the
owner agreed.

### Google Search Console

Search Console API v1 with the service account and the scope `webmasters.readonly`
([API reference](https://developers.google.com/webmaster-tools/v1/api_reference_index)):

- `sites.list`: which properties the account sees. wirecat.dev is `sc-domain:wirecat.dev`.
- `searchanalytics.query` with `startDate`, `endDate` and `dimensions` of `date`, `query`, `page`, `country`,
  `device`. End two days before today: the last two days are incomplete.
- `sitemaps.list`: sitemap read status and errors.
- `urlInspection.index.inspect` with `inspectionUrl` and `siteUrl`: indexed or not, last crawl, Google's canonical.

### Google Analytics 4

Analytics Data API v1beta, `properties.runReport`, scope `analytics.readonly`. History only (one week in October
2026). Export it before the property is deleted (POSTHOG.md step 11) if that week matters.

### Yandex Webmaster

`https://api.webmaster.yandex.net/v4`, header `Authorization: OAuth <token>` (not `Bearer`)
([API docs](https://yandex.ru/dev/webmaster/doc/en/)). The host id is `https:wirecat.dev:443`.

- `GET /user`: the `user_id` used in every other path.
- `GET /user/{uid}/hosts`: check that `https:wirecat.dev:443` is there.
- `.../hosts/{host}/summary`: pages in search, excluded pages, problem counts, SQI.
- `.../search-queries/all/history?query_indicator=TOTAL_SHOWS&query_indicator=TOTAL_CLICKS&date_from=…&date_to=…`:
  daily shows and clicks.
- `.../search-queries/popular`: per-query list (empty while volume is low).
- `.../search-urls/in-search/history`, `.../indexing/history`, `.../search-urls/events/samples`: pages in search
  over time, crawl answers by HTTP code, pages added to and removed from search.
- `.../diagnostics`, `.../sitemaps`, `.../user-added-sitemaps`: problems Yandex flags.

### Yandex Metrika

`https://api-metrika.yandex.net/stat/v1/data?ids=113377132&metrics=ym:s:visits,ym:s:users&dimensions=ym:s:date`
with the same OAuth header. History only.

### Downloads

```sh
gh api --paginate 'repos/WireCatLabs/wirecat-desktop/releases?per_page=100' --jq '.[] | [.tag_name, ([.assets[] | select(.name | test("\\.(dmg|exe|deb|rpm|AppImage)$")) | .download_count] | add)] | @tsv'
curl -s https://api.npmjs.org/downloads/point/last-month/@wirecat/tg-cli
curl -s https://api.npmjs.org/downloads/range/2026-11-01:2026-11-30/@wirecat/tg-cli
```

## Comparing before and after a release

1. **Before the release**, save a baseline: Search Console totals and by-page numbers for the last 28 days, Yandex
   history for the same days, and PostHog pageviews, site events and the funnel above. Keep the raw responses.
   Record the date of the deploy, not of the merge.
2. **Wait four full weeks** after the deploy. Search numbers move slowly and a week is mostly noise on a site this
   size.
3. **Compare equal windows**: 28 days before against 28 days after, same weekdays, ending two days before the
   query date for Search Console.
4. **Separate brand from non-brand search.** Clicks on the query `wirecat` follow announcements, not the page.
   Compare non-brand clicks and impressions on their own.
5. **Compare rates, not counts**, for behaviour: install-command copies per home pageview, setup-guide opens per
   home pageview, docs pageviews per visitor. A traffic spike from a post moves counts but not rates.
6. **Check event coverage first.** An event added in the release has no "before". Say so instead of reporting
   growth from zero.
7. **Compare totals, not `surface` values, across a home redesign.** The CSS classes that decide `surface` change
   with the layout, so the same button can report `hero` before and `closing` after.

Numbers and findings from these comparisons are private and go to the private reports repository, not here.
