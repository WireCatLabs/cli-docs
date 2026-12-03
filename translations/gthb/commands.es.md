---
title: "Comandos de gthb"
---

<!-- Generated from the command tree by pnpm generate. Do not edit. -->


Busca cualquier comando de gthb, sus opciones y sus códigos de salida, con la seguridad de que coinciden con
tu versión: esta página se genera a partir del propio programa. Para la misma lista en JSON, ejecuta
`gthb commands --json`. Las descripciones conservan el idioma de la ayuda.

**La primera palabra es el perfil**, un nombre que eliges tú: `gthb personal config show`. `GTHB_PROFILE`
hace lo mismo para toda una sesión de la terminal. Nunca se da un perfil por supuesto: un comando que usa una cuenta
se detiene si no lo tiene y muestra los perfiles de este ordenador.

## Opciones para todos los comandos

| Option | What it does |
|---|---|
| `-V, --version` | output the version number. |
| `-v, --verbose` | more detail in what is shown: -v ids, -vv everything we know. Default: `0`. |
| `--json` | machine-readable output: one JSON value on stdout; --json=id,text keeps only those fields. |
| `--jsonl` | machine-readable output: one JSON object per line, for streaming and jq. |
| `--quiet` | diagnostics off; a failure is still said. |
| `--trace` | the connection's own log lines on stderr — never content. |
| `--debug` | on a failure, its whole record — cause and stack — in place of the short line. |
| `--timeout <duration>` | give up on the whole command after this — 30s, 2m, 500ms. |
| `--offline` | answer from what was recorded and never connect; fails if nothing was. |
| `--no-input` | never prompt or open interactive login; piped input remains available. |
| `--max-input-bytes <bytes>` | maximum buffered input bytes (default: 16777216). |
| `--max-output-bytes <bytes>` | maximum machine output bytes (default: 4194304; 0 disables). |
| `--brief` | found items as reference, title, time, author and excerpt only. |
| `--full` | found items with their whole text and every provider field. |
| `--compact` | one line per item for an agent: reference first, text last, paging and next steps as # lines. |
| `--dry-run` | preview parsed arguments and permissions before running the action. |
| `--yes` | go ahead without the question an ask level puts before a write. |
| `--record` | keep this run even where the config says record false; record_input false leaves the typed words out. |
| `--no-record` | do not keep this run, even if it fails. |

## `gthb commands`

every command by section; --json prints its contract, one path per call

### `gthb commands info`

one command contract, or all schemas, error reasons and explicit overrides

```sh
gthb commands info [path]
```

| Argument | | What it is |
|---|---|---|
| `path` | optional | one command path; without one, export schemas, error reasons and explicit overrides. |

**Example:** `gthb commands info commands`

## `gthb session`

keep this profile's GitHub fine-grained personal access token in the OS keyring

### `gthb session start`

sign this profile in: the GitHub fine-grained personal access token is asked hidden or read from stdin, never taken as an argument, checked with GitHub, and only then kept in the keyring, or in a private file. A fine-grained token, read-only, for one owner's chosen repositories; --owner names that owner.

**Changes something on this computer only.**

```sh
gthb session start [options]
```

| Option | What it does |
|---|---|
| `--credential-storage <storage>` | where the token is kept: keyring, which falls back to a private file by itself, or file. Default: `keyring`. |
| `--owner <name>` | the user or organization whose data the token reads, as octo-org. |

**Example:** `gthb personal session start --owner octo-org`, `gthb personal session start --credential-storage file`

### `gthb session status`

show where this profile's token comes from: GTHB_TOKEN, the keyring or a file, never the token; --check asks GitHub whose token it is

```sh
gthb session status [options]
```

| Option | What it does |
|---|---|
| `--check` | ask GitHub whether the token still works, and whose it is. |

**Example:** `gthb personal session status`, `gthb personal session status --check --json`

### `gthb session end`

forget this profile's token on this computer; the token itself stays valid in GitHub

**Changes something on this computer only.**

```sh
gthb session end
```

**Example:** `gthb personal session end`

### `gthb session list`

list the profiles on this computer and whether each has a token; picks none

```sh
gthb session list
```

**Example:** `gthb session list`, `gthb session list --json`

## `gthb api`

the raw GitHub API, one command per operation of its OpenAPI document

### `gthb api list`

list every GitHub API operation this CLI offers, without calling GitHub

```sh
gthb api list [query]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

**Example:** `gthb personal api list`, `gthb personal api list effect:destructive --json=command,path`

### `gthb api show`

show one operation's parameters and request schema, without calling GitHub

```sh
gthb api show <operation>
```

| Argument | | What it is |
|---|---|---|
| `operation` | required | the operation as api list prints it (quoted), its old name, or its operation id. |

**Example:** `gthb personal api show "meta-root" --json`

### `gthb api meta-root`

GitHub API Root — read (GET /)

```sh
gthb api meta-root
```

**Example:** `gthb personal api meta-root`

### `gthb api advisories-list`

List global security advisories — read (GET /advisories)

```sh
gthb api advisories-list [options]
```

| Option | What it does |
|---|---|
| `--ghsa-id <value>` | If specified, only advisories with this GHSA (GitHub Security Advisory) identifier will be returned. |
| `--type <value>` | If specified, only advisories of this type will be returned. By default, a request with no other parameters defined will only return reviewed advisories that are not malware. |
| `--cve-id <value>` | If specified, only advisories with this CVE (Common Vulnerabilities and Exposures) identifier will be returned. |
| `--ecosystem <value>` | If specified, only advisories for these ecosystems will be returned. |
| `--severity <value>` | If specified, only advisories with these severities will be returned. |
| `--cwes <value>` | If specified, only advisories with these Common Weakness Enumerations (CWEs) will be returned. |
| `--is-withdrawn <value>` | Whether to only return advisories that have been withdrawn. |
| `--affects <value>` | If specified, only return advisories that affect any of `package` or `package@version`. A maximum of 1000 packages can be specified. |
| `--published <value>` | If specified, only return advisories that were published on a date or date range. |
| `--updated <value>` | If specified, only return advisories that were updated on a date or date range. |
| `--modified <value>` | If specified, only show advisories that were updated or published on a date or date range. |
| `--epss-percentage <value>` | If specified, only return advisories that have an EPSS percentage score that matches the provided value. |
| `--epss-percentile <value>` | If specified, only return advisories that have an EPSS percentile score that matches the provided value. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--direction <value>` | The direction to sort the results by. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--sort <value>` | The property to sort the results by. |

**Example:** `gthb personal api advisories-list`

### `gthb api advisories-get`

Get a global security advisory — read (GET /advisories/{ghsa_id})

```sh
gthb api advisories-get [options]
```

| Option | What it does |
|---|---|
| `--ghsa-id <value>` | The GHSA (GitHub Security Advisory) identifier of the advisory. |

**Example:** `gthb personal api advisories-get --ghsa-id <value>`

### `gthb api agents-automations-list`

List automations for user — read (GET /agents/automations)

```sh
gthb api agents-automations-list [options]
```

| Option | What it does |
|---|---|
| `--page <value>` | The page number of the results to fetch. |
| `--per-page <value>` | The number of results per page (max 100). |
| `--type <value>` | Filter automations by type. `personal` returns automations owned by their creator, `shared` returns automations owned by the repository. Omit to return both. |

**Example:** `gthb personal api agents-automations-list`

### `gthb api agents-repos-automations-list`

List automations for a repository — read (GET /agents/repos/{owner}/{repo}/automations)

```sh
gthb api agents-repos-automations-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. |
| `--per-page <value>` | The number of results per page (max 100). |
| `--type <value>` | Filter automations by type. `personal` returns automations owned by their creator, `shared` returns automations owned by the repository. Omit to return both. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api agents-repos-automations-list --owner <value> --repo <value>`

### `gthb api agents-repos-automations-available-tools-list`

List available automation tools for a repository — read (GET /agents/repos/{owner}/{repo}/automations/available-tools)

```sh
gthb api agents-repos-automations-available-tools-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |

**Example:** `gthb personal api agents-repos-automations-available-tools-list --owner <value> --repo <value>`

### `gthb api agents-repos-automations-available-triggers-list`

List available automation triggers for a repository — read (GET /agents/repos/{owner}/{repo}/automations/available-triggers)

```sh
gthb api agents-repos-automations-available-triggers-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |

**Example:** `gthb personal api agents-repos-automations-available-triggers-list --owner <value> --repo <value>`

### `gthb api agents-repos-automations-get`

Get an automation — read (GET /agents/repos/{owner}/{repo}/automations/{automation_id})

```sh
gthb api agents-repos-automations-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |
| `--automation-id <value>` | The unique identifier of the automation. |

**Example:** `gthb personal api agents-repos-automations-get --owner <value> --repo <value> --automation-id <value>`

### `gthb api agents-repos-automations-revisions-list`

List revisions for an automation — read (GET /agents/repos/{owner}/{repo}/automations/{automation_id}/revisions)

```sh
gthb api agents-repos-automations-revisions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |
| `--automation-id <value>` | The unique identifier of the automation. |
| `--cursor <value>` | Opaque cursor identifying where to continue reading revision history,. |
| `--per-page <value>` | The number of results per page (max 100). |

**Example:** `gthb personal api agents-repos-automations-revisions-list --owner <value> --repo <value> --automation-id <value>`

### `gthb api agents-repos-automations-revisions-get`

Get an automation revision — read (GET /agents/repos/{owner}/{repo}/automations/{automation_id}/revisions/{revision_id})

```sh
gthb api agents-repos-automations-revisions-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |
| `--automation-id <value>` | The unique identifier of the automation. |
| `--revision-id <value>` | The unique identifier of the automation revision. |

**Example:** `gthb personal api agents-repos-automations-revisions-get --owner <value> --repo <value> --automation-id <value> --revision-id <value>`

### `gthb api agents-repos-automations-tasks-list`

List tasks for an automation in a repository — read (GET /agents/repos/{owner}/{repo}/automations/{automation_id}/tasks)

```sh
gthb api agents-repos-automations-tasks-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |
| `--automation-id <value>` | The unique identifier of the automation. |
| `--per-page <value>` | The number of results per page (max 100). |
| `--page <value>` | The page number of the results to fetch. |
| `--sort <value>` | The field to sort results by. Can be `updated_at` or `created_at`. |
| `--direction <value>` | The direction to sort results. Can be `asc` or `desc`. |
| `--state <value>` | Comma-separated list of task states to filter by. Can be any combination of: `queued`, `in_progress`, `completed`, `failed`, `idle`, `waiting_for_user`, `timed_out`, `cancelled`. |
| `--is-archived <value>` | Filter by archived status. When `true`, returns only archived tasks. When `false` or omitted, returns only non-archived tasks. Defaults to `false`. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api agents-repos-automations-tasks-list --owner <value> --repo <value> --automation-id <value>`

### `gthb api agents-repos-pulls-agent-merge-list`

Get Agent Merge configuration for a pull request — read (GET /agents/repos/{owner}/{repo}/pulls/{pull_number}/agent-merge)

```sh
gthb api agents-repos-pulls-agent-merge-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |

**Example:** `gthb personal api agents-repos-pulls-agent-merge-list --owner <value> --repo <value> --pull-number <value>`

### `gthb api agents-repos-tasks-list`

List tasks for repository — read (GET /agents/repos/{owner}/{repo}/tasks)

```sh
gthb api agents-repos-tasks-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). |
| `--page <value>` | The page number of the results to fetch. |
| `--sort <value>` | The field to sort results by. Can be `updated_at` or `created_at`. |
| `--direction <value>` | The direction to sort results. Can be `asc` or `desc`. |
| `--state <value>` | Comma-separated list of task states to filter by. Can be any combination of: `queued`, `in_progress`, `completed`, `failed`, `idle`, `waiting_for_user`, `timed_out`, `cancelled`. |
| `--is-archived <value>` | Filter by archived status. When `true`, returns only archived tasks. When `false` or omitted, returns only non-archived tasks. Defaults to `false`. |
| `--since <value>` | Only show tasks updated at or after this time (ISO 8601 timestamp). |
| `--creator-id <value>` | Filter tasks by creator user ID. Accepts one or more user IDs. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api agents-repos-tasks-list --owner <value> --repo <value>`

### `gthb api agents-repos-tasks-get`

Get a task by repo — read (GET /agents/repos/{owner}/{repo}/tasks/{task_id})

```sh
gthb api agents-repos-tasks-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository. The name is not case sensitive. |
| `--task-id <value>` | The unique identifier of the task. |

**Example:** `gthb personal api agents-repos-tasks-get --owner <value> --repo <value> --task-id <value>`

### `gthb api agents-tasks-list`

List tasks — read (GET /agents/tasks)

```sh
gthb api agents-tasks-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). |
| `--page <value>` | The page number of the results to fetch. |
| `--sort <value>` | The field to sort results by. Can be `updated_at` or `created_at`. |
| `--direction <value>` | The direction to sort results. Can be `asc` or `desc`. |
| `--state <value>` | Comma-separated list of task states to filter by. Can be any combination of: `queued`, `in_progress`, `completed`, `failed`, `idle`, `waiting_for_user`, `timed_out`, `cancelled`. |
| `--is-archived <value>` | Filter by archived status. When `true`, returns only archived tasks. When `false` or omitted, returns only non-archived tasks. Defaults to `false`. |
| `--since <value>` | Only show tasks updated at or after this time (ISO 8601 timestamp). |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api agents-tasks-list`

### `gthb api agents-tasks-get`

Get a task by ID — read (GET /agents/tasks/{task_id})

```sh
gthb api agents-tasks-get [options]
```

| Option | What it does |
|---|---|
| `--task-id <value>` | The unique identifier of the task. |

**Example:** `gthb personal api agents-tasks-get --task-id <value>`

### `gthb api app-list`

Get the authenticated app — read (GET /app)

```sh
gthb api app-list
```

**Example:** `gthb personal api app-list`

### `gthb api app-installation-requests-list`

List installation requests for the authenticated app — read (GET /app/installation-requests)

```sh
gthb api app-installation-requests-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api app-installation-requests-list`

### `gthb api app-installations-list`

List installations for the authenticated app — read (GET /app/installations)

```sh
gthb api app-installations-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--outdated <value>` | outdated. |

**Example:** `gthb personal api app-installations-list`

### `gthb api app-installations-get`

Get an installation for the authenticated app — read (GET /app/installations/{installation_id})

```sh
gthb api app-installations-get [options]
```

| Option | What it does |
|---|---|
| `--installation-id <value>` | The unique identifier of the installation. |

**Example:** `gthb personal api app-installations-get --installation-id <value>`

### `gthb api apps-get`

Get an app — read (GET /apps/{app_slug})

```sh
gthb api apps-get [options]
```

| Option | What it does |
|---|---|
| `--app-slug <value>` | app_slug. |

**Example:** `gthb personal api apps-get --app-slug <value>`

### `gthb api assignments-get`

Closed - Get an assignment — read (GET /assignments/{assignment_id})

```sh
gthb api assignments-get [options]
```

| Option | What it does |
|---|---|
| `--assignment-id <value>` | The unique identifier of the classroom assignment. |

**Example:** `gthb personal api assignments-get --assignment-id <value>`

### `gthb api assignments-accepted-assignments-list`

Closed - List accepted assignments for an assignment — read (GET /assignments/{assignment_id}/accepted_assignments)

```sh
gthb api assignments-accepted-assignments-list [options]
```

| Option | What it does |
|---|---|
| `--assignment-id <value>` | The unique identifier of the classroom assignment. |

**Example:** `gthb personal api assignments-accepted-assignments-list --assignment-id <value>`

### `gthb api assignments-grades-list`

Closed - Get assignment grades — read (GET /assignments/{assignment_id}/grades)

```sh
gthb api assignments-grades-list [options]
```

| Option | What it does |
|---|---|
| `--assignment-id <value>` | The unique identifier of the classroom assignment. |

**Example:** `gthb personal api assignments-grades-list --assignment-id <value>`

### `gthb api classrooms-list`

Closed - List classrooms — read (GET /classrooms)

```sh
gthb api classrooms-list
```

**Example:** `gthb personal api classrooms-list`

### `gthb api classrooms-get`

Closed - Get a classroom — read (GET /classrooms/{classroom_id})

```sh
gthb api classrooms-get [options]
```

| Option | What it does |
|---|---|
| `--classroom-id <value>` | The unique identifier of the classroom. |

**Example:** `gthb personal api classrooms-get --classroom-id <value>`

### `gthb api classrooms-assignments-list`

Closed - List assignments for a classroom — read (GET /classrooms/{classroom_id}/assignments)

```sh
gthb api classrooms-assignments-list [options]
```

| Option | What it does |
|---|---|
| `--classroom-id <value>` | The unique identifier of the classroom. |

**Example:** `gthb personal api classrooms-assignments-list --classroom-id <value>`

### `gthb api codes-of-conduct-list`

Get all codes of conduct — read (GET /codes_of_conduct)

```sh
gthb api codes-of-conduct-list
```

**Example:** `gthb personal api codes-of-conduct-list`

### `gthb api codes-of-conduct-get`

Get a code of conduct — read (GET /codes_of_conduct/{key})

```sh
gthb api codes-of-conduct-get [options]
```

| Option | What it does |
|---|---|
| `--key <value>` | key. |

**Example:** `gthb personal api codes-of-conduct-get --key <value>`

### `gthb api emojis-list`

Get emojis — read (GET /emojis)

```sh
gthb api emojis-list
```

**Example:** `gthb personal api emojis-list`

### `gthb api enterprises-actions-cache-retention-limit-list`

Get GitHub Actions cache retention limit for an enterprise — read (GET /enterprises/{enterprise}/actions/cache/retention-limit)

```sh
gthb api enterprises-actions-cache-retention-limit-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |

**Example:** `gthb personal api enterprises-actions-cache-retention-limit-list --enterprise <value>`

### `gthb api enterprises-actions-cache-storage-limit-list`

Get GitHub Actions cache storage limit for an enterprise — read (GET /enterprises/{enterprise}/actions/cache/storage-limit)

```sh
gthb api enterprises-actions-cache-storage-limit-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |

**Example:** `gthb personal api enterprises-actions-cache-storage-limit-list --enterprise <value>`

### `gthb api enterprises-actions-oidc-customization-properties-repo-list`

List OIDC custom property inclusions for an enterprise — read (GET /enterprises/{enterprise}/actions/oidc/customization/properties/repo)

```sh
gthb api enterprises-actions-oidc-customization-properties-repo-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |

**Example:** `gthb personal api enterprises-actions-oidc-customization-properties-repo-list --enterprise <value>`

### `gthb api enterprises-code-security-configurations-list`

Get code security configurations for an enterprise — read (GET /enterprises/{enterprise}/code-security/configurations)

```sh
gthb api enterprises-code-security-configurations-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api enterprises-code-security-configurations-list --enterprise <value>`

### `gthb api enterprises-code-security-configurations-defaults-list`

Get default code security configurations for an enterprise — read (GET /enterprises/{enterprise}/code-security/configurations/defaults)

```sh
gthb api enterprises-code-security-configurations-defaults-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |

**Example:** `gthb personal api enterprises-code-security-configurations-defaults-list --enterprise <value>`

### `gthb api enterprises-code-security-configurations-get`

Retrieve a code security configuration of an enterprise — read (GET /enterprises/{enterprise}/code-security/configurations/{configuration_id})

```sh
gthb api enterprises-code-security-configurations-get [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |
| `--configuration-id <value>` | The unique identifier of the code security configuration. |

**Example:** `gthb personal api enterprises-code-security-configurations-get --enterprise <value> --configuration-id <value>`

### `gthb api enterprises-code-security-configurations-repositories-list`

Get repositories associated with an enterprise code security configuration — read (GET /enterprises/{enterprise}/code-security/configurations/{configuration_id}/repositories)

```sh
gthb api enterprises-code-security-configurations-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |
| `--configuration-id <value>` | The unique identifier of the code security configuration. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--status <value>` | A comma-separated list of statuses. If specified, only repositories with these attachment statuses will be returned. |

**Example:** `gthb personal api enterprises-code-security-configurations-repositories-list --enterprise <value> --configuration-id <value>`

### `gthb api enterprises-copilot-metrics-reports-enterprise-1-day-list`

Get Copilot enterprise usage metrics for a specific day — read (GET /enterprises/{enterprise}/copilot/metrics/reports/enterprise-1-day)

```sh
gthb api enterprises-copilot-metrics-reports-enterprise-1-day-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |
| `--day <value>` | The day to request data for, in `YYYY-MM-DD` format. |

**Example:** `gthb personal api enterprises-copilot-metrics-reports-enterprise-1-day-list --enterprise <value> --day <value>`

### `gthb api enterprises-copilot-metrics-reports-enterprise-28-day-latest-list`

Get Copilot enterprise usage metrics — read (GET /enterprises/{enterprise}/copilot/metrics/reports/enterprise-28-day/latest)

```sh
gthb api enterprises-copilot-metrics-reports-enterprise-28-day-latest-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |

**Example:** `gthb personal api enterprises-copilot-metrics-reports-enterprise-28-day-latest-list --enterprise <value>`

### `gthb api enterprises-copilot-metrics-reports-repos-1-day-list`

Get Copilot enterprise repository report for a specific day — read (GET /enterprises/{enterprise}/copilot/metrics/reports/repos-1-day)

```sh
gthb api enterprises-copilot-metrics-reports-repos-1-day-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |
| `--day <value>` | The day to request data for, in `YYYY-MM-DD` format. |

**Example:** `gthb personal api enterprises-copilot-metrics-reports-repos-1-day-list --enterprise <value> --day <value>`

### `gthb api enterprises-copilot-metrics-reports-user-teams-1-day-list`

Get Copilot enterprise user-teams report for a specific day — read (GET /enterprises/{enterprise}/copilot/metrics/reports/user-teams-1-day)

```sh
gthb api enterprises-copilot-metrics-reports-user-teams-1-day-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |
| `--day <value>` | The day to request data for, in `YYYY-MM-DD` format. |

**Example:** `gthb personal api enterprises-copilot-metrics-reports-user-teams-1-day-list --enterprise <value> --day <value>`

### `gthb api enterprises-copilot-metrics-reports-users-1-day-list`

Get Copilot users usage metrics for a specific day — read (GET /enterprises/{enterprise}/copilot/metrics/reports/users-1-day)

```sh
gthb api enterprises-copilot-metrics-reports-users-1-day-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |
| `--day <value>` | The day to request data for, in `YYYY-MM-DD` format. |

**Example:** `gthb personal api enterprises-copilot-metrics-reports-users-1-day-list --enterprise <value> --day <value>`

### `gthb api enterprises-copilot-metrics-reports-users-28-day-latest-list`

Get Copilot users usage metrics — read (GET /enterprises/{enterprise}/copilot/metrics/reports/users-28-day/latest)

```sh
gthb api enterprises-copilot-metrics-reports-users-28-day-latest-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |

**Example:** `gthb personal api enterprises-copilot-metrics-reports-users-28-day-latest-list --enterprise <value>`

### `gthb api enterprises-copilot-policies-code-review-list`

Get the Copilot code review policy for an enterprise — read (GET /enterprises/{enterprise}/copilot/policies/code-review)

```sh
gthb api enterprises-copilot-policies-code-review-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |

**Example:** `gthb personal api enterprises-copilot-policies-code-review-list --enterprise <value>`

### `gthb api enterprises-dependabot-alerts-list`

List Dependabot alerts for an enterprise — read (GET /enterprises/{enterprise}/dependabot/alerts)

```sh
gthb api enterprises-dependabot-alerts-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |
| `--classification <value>` | A comma-separated list of vulnerability classifications. If specified, only alerts for vulnerabilities with these classifications will be returned. |
| `--state <value>` | A comma-separated list of states. If specified, only alerts with these states will be returned. |
| `--severity <value>` | A comma-separated list of severities. If specified, only alerts with these severities will be returned. |
| `--ecosystem <value>` | A comma-separated list of ecosystems. If specified, only alerts for these ecosystems will be returned. |
| `--package <value>` | A comma-separated list of package names. If specified, only alerts for these packages will be returned. |
| `--epss-percentage <value>` | CVE Exploit Prediction Scoring System (EPSS) percentage. Can be specified as:. |
| `--has <value>` | Filters the list of alerts based on whether the alert has the given value. If specified, only alerts meeting this criterion will be returned. |
| `--assignee <value>` | Filter alerts by assignees. |
| `--scope <value>` | The scope of the vulnerable dependency. If specified, only alerts with this scope will be returned. |
| `--relationship <value>` | A comma-separated list of relationships of the vulnerable dependency to your project. If specified, only alerts with these relationships will be returned. |
| `--sort <value>` | The property by which to sort the results. |
| `--direction <value>` | The direction to sort the results by. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api enterprises-dependabot-alerts-list --enterprise <value>`

### `gthb api enterprises-dependabot-repository-access-list`

Lists the repositories Dependabot can access in an enterprise — read (GET /enterprises/{enterprise}/dependabot/repository-access)

```sh
gthb api enterprises-dependabot-repository-access-list [options]
```

| Option | What it does |
|---|---|
| `--enterprise <value>` | The slug version of the enterprise name. |
| `--page <value>` | The page number of results to fetch. |
| `--per-page <value>` | Number of results per page. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api enterprises-dependabot-repository-access-list --enterprise <value>`

### `gthb api events-list`

List public events — read (GET /events)

```sh
gthb api events-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api events-list`

### `gthb api feeds-list`

Get feeds — read (GET /feeds)

```sh
gthb api feeds-list
```

**Example:** `gthb personal api feeds-list`

### `gthb api gitignore-templates-list`

Get all gitignore templates — read (GET /gitignore/templates)

```sh
gthb api gitignore-templates-list
```

**Example:** `gthb personal api gitignore-templates-list`

### `gthb api gitignore-templates-get`

Get a gitignore template — read (GET /gitignore/templates/{name})

```sh
gthb api gitignore-templates-get [options]
```

| Option | What it does |
|---|---|
| `--name <value>` | name. |

**Example:** `gthb personal api gitignore-templates-get --name <value>`

### `gthb api installation-repositories-list`

List repositories accessible to the app installation — read (GET /installation/repositories)

```sh
gthb api installation-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api installation-repositories-list`

### `gthb api issues-list`

List issues assigned to the authenticated user — read (GET /issues)

```sh
gthb api issues-list [options]
```

| Option | What it does |
|---|---|
| `--filter <value>` | Indicates which sorts of issues to return. `assigned` means issues assigned to you. `created` means issues created by you. `mentioned` means issues mentioning you. `subscribed` means issues you're subscribed to updates for. `all` or `repos` means all issues you can see, regardless of participation or creation. |
| `--state <value>` | Indicates the state of the issues to return. |
| `--labels <value>` | A list of comma separated label names. Example: `bug,ui,@high`. |
| `--sort <value>` | What to sort results by. |
| `--direction <value>` | The direction to sort the results by. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--collab <value>` | collab. |
| `--orgs <value>` | orgs. |
| `--owned <value>` | owned. |
| `--pulls <value>` | pulls. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api issues-list`

### `gthb api licenses-list`

Get all commonly used licenses — read (GET /licenses)

```sh
gthb api licenses-list [options]
```

| Option | What it does |
|---|---|
| `--featured <value>` | featured. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api licenses-list`

### `gthb api licenses-get`

Get a license — read (GET /licenses/{license})

```sh
gthb api licenses-get [options]
```

| Option | What it does |
|---|---|
| `--license <value>` | license. |

**Example:** `gthb personal api licenses-get --license <value>`

### `gthb api marketplace-listing-accounts-get`

Get a subscription plan for an account — read (GET /marketplace_listing/accounts/{account_id})

```sh
gthb api marketplace-listing-accounts-get [options]
```

| Option | What it does |
|---|---|
| `--account-id <value>` | account_id parameter. |

**Example:** `gthb personal api marketplace-listing-accounts-get --account-id <value>`

### `gthb api marketplace-listing-plans-list`

List plans — read (GET /marketplace_listing/plans)

```sh
gthb api marketplace-listing-plans-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api marketplace-listing-plans-list`

### `gthb api marketplace-listing-plans-accounts-list`

List accounts for a plan — read (GET /marketplace_listing/plans/{plan_id}/accounts)

```sh
gthb api marketplace-listing-plans-accounts-list [options]
```

| Option | What it does |
|---|---|
| `--plan-id <value>` | The unique identifier of the plan. |
| `--sort <value>` | The property to sort the results by. |
| `--direction <value>` | To return the oldest accounts first, set to `asc`. Ignored without the `sort` parameter. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api marketplace-listing-plans-accounts-list --plan-id <value>`

### `gthb api marketplace-listing-stubbed-accounts-get`

Get a subscription plan for an account (stubbed) — read (GET /marketplace_listing/stubbed/accounts/{account_id})

```sh
gthb api marketplace-listing-stubbed-accounts-get [options]
```

| Option | What it does |
|---|---|
| `--account-id <value>` | account_id parameter. |

**Example:** `gthb personal api marketplace-listing-stubbed-accounts-get --account-id <value>`

### `gthb api marketplace-listing-stubbed-plans-list`

List plans (stubbed) — read (GET /marketplace_listing/stubbed/plans)

```sh
gthb api marketplace-listing-stubbed-plans-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api marketplace-listing-stubbed-plans-list`

### `gthb api marketplace-listing-stubbed-plans-accounts-list`

List accounts for a plan (stubbed) — read (GET /marketplace_listing/stubbed/plans/{plan_id}/accounts)

```sh
gthb api marketplace-listing-stubbed-plans-accounts-list [options]
```

| Option | What it does |
|---|---|
| `--plan-id <value>` | The unique identifier of the plan. |
| `--sort <value>` | The property to sort the results by. |
| `--direction <value>` | To return the oldest accounts first, set to `asc`. Ignored without the `sort` parameter. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api marketplace-listing-stubbed-plans-accounts-list --plan-id <value>`

### `gthb api meta-list`

Get GitHub meta information — read (GET /meta)

```sh
gthb api meta-list
```

**Example:** `gthb personal api meta-list`

### `gthb api networks-events-list`

List public events for a network of repositories — read (GET /networks/{owner}/{repo}/events)

```sh
gthb api networks-events-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api networks-events-list --owner <value> --repo <value>`

### `gthb api notifications-list`

List notifications for the authenticated user — read (GET /notifications)

```sh
gthb api notifications-list [options]
```

| Option | What it does |
|---|---|
| `--all <value>` | If `true`, show notifications marked as read. |
| `--is-done <value>` | Whether to return only done notifications (`true`) or exclude them (`false`). When omitted, notifications are not filtered by done status. Use `all=true&is_done=true` for done notifications or `all=true&is_done=false` for both read and unread inbox notifications. If `all` is omitted or `false`, `is_done=true` returns no notifications. |
| `--participating <value>` | If `true`, only shows notifications in which the user is directly participating or mentioned. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--before <value>` | Only show notifications updated before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 50). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api notifications-list`

### `gthb api notifications-threads-get`

Get a thread — read (GET /notifications/threads/{thread_id})

```sh
gthb api notifications-threads-get [options]
```

| Option | What it does |
|---|---|
| `--thread-id <value>` | The unique identifier of the notification thread. This corresponds to the value returned in the `id` field when you retrieve notifications (for example with the [`GET /notifications` operation](https://docs.github.com/rest/activity/notifications#list-notifications-for-the-authenticated-user)). |

**Example:** `gthb personal api notifications-threads-get --thread-id <value>`

### `gthb api notifications-threads-subscription-list`

Get a thread subscription for the authenticated user — read (GET /notifications/threads/{thread_id}/subscription)

```sh
gthb api notifications-threads-subscription-list [options]
```

| Option | What it does |
|---|---|
| `--thread-id <value>` | The unique identifier of the notification thread. This corresponds to the value returned in the `id` field when you retrieve notifications (for example with the [`GET /notifications` operation](https://docs.github.com/rest/activity/notifications#list-notifications-for-the-authenticated-user)). |

**Example:** `gthb personal api notifications-threads-subscription-list --thread-id <value>`

### `gthb api octocat-list`

Get Octocat — read (GET /octocat)

```sh
gthb api octocat-list [options]
```

| Option | What it does |
|---|---|
| `--s <value>` | The words to show in Octocat's speech bubble. |

**Example:** `gthb personal api octocat-list`

### `gthb api organizations-list`

List organizations — read (GET /organizations)

```sh
gthb api organizations-list [options]
```

| Option | What it does |
|---|---|
| `--since <value>` | An organization ID. Only return organizations with an ID greater than this ID. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api organizations-list`

### `gthb api organizations-actions-cache-retention-limit-list`

Get GitHub Actions cache retention limit for an organization — read (GET /organizations/{org}/actions/cache/retention-limit)

```sh
gthb api organizations-actions-cache-retention-limit-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api organizations-actions-cache-retention-limit-list --org <value>`

### `gthb api organizations-actions-cache-storage-limit-list`

Get GitHub Actions cache storage limit for an organization — read (GET /organizations/{org}/actions/cache/storage-limit)

```sh
gthb api organizations-actions-cache-storage-limit-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api organizations-actions-cache-storage-limit-list --org <value>`

### `gthb api organizations-settings-billing-ai-credit-usage-list`

Get billing AI credit usage report for an organization — read (GET /organizations/{org}/settings/billing/ai_credit/usage)

```sh
gthb api organizations-settings-billing-ai-credit-usage-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--year <value>` | If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year. |
| `--month <value>` | If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used. |
| `--day <value>` | If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used. |
| `--user <value>` | The user name to query usage for. The name is not case sensitive. |
| `--model <value>` | The model name to query usage for. The name is not case sensitive. |
| `--product <value>` | The product name to query usage for. The name is not case sensitive. |

**Example:** `gthb personal api organizations-settings-billing-ai-credit-usage-list --org <value>`

### `gthb api organizations-settings-billing-budgets-list`

Get all budgets for an organization — read (GET /organizations/{org}/settings/billing/budgets)

```sh
gthb api organizations-settings-billing-budgets-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. |
| `--per-page <value>` | The number of results per page (max 100). |
| `--scope <value>` | Filter budgets by scope type. |
| `--user <value>` | Filter consumed amount details for budgets by the specified user login. |

**Example:** `gthb personal api organizations-settings-billing-budgets-list --org <value>`

### `gthb api organizations-settings-billing-budgets-get`

Get a budget by ID for an organization — read (GET /organizations/{org}/settings/billing/budgets/{budget_id})

```sh
gthb api organizations-settings-billing-budgets-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--budget-id <value>` | The ID corresponding to the budget. |

**Example:** `gthb personal api organizations-settings-billing-budgets-get --org <value> --budget-id <value>`

### `gthb api organizations-settings-billing-premium-request-usage-list`

Get billing premium request usage report for an organization — read (GET /organizations/{org}/settings/billing/premium_request/usage)

```sh
gthb api organizations-settings-billing-premium-request-usage-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--year <value>` | If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year. |
| `--month <value>` | If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used. |
| `--day <value>` | If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used. |
| `--user <value>` | The user name to query usage for. The name is not case sensitive. |
| `--model <value>` | The model name to query usage for. The name is not case sensitive. |
| `--product <value>` | The product name to query usage for. The name is not case sensitive. |

**Example:** `gthb personal api organizations-settings-billing-premium-request-usage-list --org <value>`

### `gthb api organizations-settings-billing-usage-list`

Get billing usage report for an organization — read (GET /organizations/{org}/settings/billing/usage)

```sh
gthb api organizations-settings-billing-usage-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--year <value>` | If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year. |
| `--month <value>` | If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. If no year is specified the default `year` is used. |
| `--day <value>` | If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used. |

**Example:** `gthb personal api organizations-settings-billing-usage-list --org <value>`

### `gthb api organizations-settings-billing-usage-summary-list`

Get billing usage summary for an organization — read (GET /organizations/{org}/settings/billing/usage/summary)

```sh
gthb api organizations-settings-billing-usage-summary-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--year <value>` | If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year. |
| `--month <value>` | If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used. |
| `--day <value>` | If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used. |
| `--repository <value>` | The repository name to query for usage in the format owner/repository. |
| `--product <value>` | The product name to query usage for. The name is not case sensitive. |
| `--sku <value>` | The SKU to query for usage. |

**Example:** `gthb personal api organizations-settings-billing-usage-summary-list --org <value>`

### `gthb api orgs-get`

Get an organization — read (GET /orgs/{org})

```sh
gthb api orgs-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-get --org <value>`

### `gthb api orgs-actions-cache-usage-list`

Get GitHub Actions cache usage for an organization — read (GET /orgs/{org}/actions/cache/usage)

```sh
gthb api orgs-actions-cache-usage-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-cache-usage-list --org <value>`

### `gthb api orgs-actions-cache-usage-by-repository-list`

List repositories with GitHub Actions cache usage for an organization — read (GET /orgs/{org}/actions/cache/usage-by-repository)

```sh
gthb api orgs-actions-cache-usage-by-repository-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-cache-usage-by-repository-list --org <value>`

### `gthb api orgs-actions-hosted-runners-list`

List GitHub-hosted runners for an organization — read (GET /orgs/{org}/actions/hosted-runners)

```sh
gthb api orgs-actions-hosted-runners-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-hosted-runners-list --org <value>`

### `gthb api orgs-actions-hosted-runners-images-custom-list`

List custom images for an organization — read (GET /orgs/{org}/actions/hosted-runners/images/custom)

```sh
gthb api orgs-actions-hosted-runners-images-custom-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-hosted-runners-images-custom-list --org <value>`

### `gthb api orgs-actions-hosted-runners-images-custom-get`

Get a custom image definition for GitHub Actions Hosted Runners — read (GET /orgs/{org}/actions/hosted-runners/images/custom/{image_definition_id})

```sh
gthb api orgs-actions-hosted-runners-images-custom-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--image-definition-id <value>` | Image definition ID of custom image. |

**Example:** `gthb personal api orgs-actions-hosted-runners-images-custom-get --org <value> --image-definition-id <value>`

### `gthb api orgs-actions-hosted-runners-images-custom-versions-list`

List image versions of a custom image for an organization — read (GET /orgs/{org}/actions/hosted-runners/images/custom/{image_definition_id}/versions)

```sh
gthb api orgs-actions-hosted-runners-images-custom-versions-list [options]
```

| Option | What it does |
|---|---|
| `--image-definition-id <value>` | Image definition ID of custom image. |
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-hosted-runners-images-custom-versions-list --image-definition-id <value> --org <value>`

### `gthb api orgs-actions-hosted-runners-images-custom-versions-get`

Get an image version of a custom image for GitHub Actions Hosted Runners — read (GET /orgs/{org}/actions/hosted-runners/images/custom/{image_definition_id}/versions/{version})

```sh
gthb api orgs-actions-hosted-runners-images-custom-versions-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--image-definition-id <value>` | Image definition ID of custom image. |
| `--version-name <value>` | Version of a custom image. |

**Example:** `gthb personal api orgs-actions-hosted-runners-images-custom-versions-get --org <value> --image-definition-id <value> --version-name <value>`

### `gthb api orgs-actions-hosted-runners-images-github-owned-list`

Get GitHub-owned images for GitHub-hosted runners in an organization — read (GET /orgs/{org}/actions/hosted-runners/images/github-owned)

```sh
gthb api orgs-actions-hosted-runners-images-github-owned-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-hosted-runners-images-github-owned-list --org <value>`

### `gthb api orgs-actions-hosted-runners-images-partner-list`

Get partner images for GitHub-hosted runners in an organization — read (GET /orgs/{org}/actions/hosted-runners/images/partner)

```sh
gthb api orgs-actions-hosted-runners-images-partner-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-hosted-runners-images-partner-list --org <value>`

### `gthb api orgs-actions-hosted-runners-limits-list`

Get limits on GitHub-hosted runners for an organization — read (GET /orgs/{org}/actions/hosted-runners/limits)

```sh
gthb api orgs-actions-hosted-runners-limits-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-hosted-runners-limits-list --org <value>`

### `gthb api orgs-actions-hosted-runners-machine-sizes-list`

Get GitHub-hosted runners machine specs for an organization — read (GET /orgs/{org}/actions/hosted-runners/machine-sizes)

```sh
gthb api orgs-actions-hosted-runners-machine-sizes-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-hosted-runners-machine-sizes-list --org <value>`

### `gthb api orgs-actions-hosted-runners-platforms-list`

Get platforms for GitHub-hosted runners in an organization — read (GET /orgs/{org}/actions/hosted-runners/platforms)

```sh
gthb api orgs-actions-hosted-runners-platforms-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-hosted-runners-platforms-list --org <value>`

### `gthb api orgs-actions-hosted-runners-get`

Get a GitHub-hosted runner for an organization — read (GET /orgs/{org}/actions/hosted-runners/{hosted_runner_id})

```sh
gthb api orgs-actions-hosted-runners-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--hosted-runner-id <value>` | Unique identifier of the GitHub-hosted runner. |

**Example:** `gthb personal api orgs-actions-hosted-runners-get --org <value> --hosted-runner-id <value>`

### `gthb api orgs-actions-oidc-customization-properties-repo-list`

List OIDC custom property inclusions for an organization — read (GET /orgs/{org}/actions/oidc/customization/properties/repo)

```sh
gthb api orgs-actions-oidc-customization-properties-repo-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-oidc-customization-properties-repo-list --org <value>`

### `gthb api orgs-actions-oidc-customization-sub-list`

Get the customization template for an OIDC subject claim for an organization — read (GET /orgs/{org}/actions/oidc/customization/sub)

```sh
gthb api orgs-actions-oidc-customization-sub-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-oidc-customization-sub-list --org <value>`

### `gthb api orgs-actions-permissions-list`

Get GitHub Actions permissions for an organization — read (GET /orgs/{org}/actions/permissions)

```sh
gthb api orgs-actions-permissions-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-permissions-list --org <value>`

### `gthb api orgs-actions-permissions-artifact-and-log-retention-list`

Get artifact and log retention settings for an organization — read (GET /orgs/{org}/actions/permissions/artifact-and-log-retention)

```sh
gthb api orgs-actions-permissions-artifact-and-log-retention-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-permissions-artifact-and-log-retention-list --org <value>`

### `gthb api orgs-actions-permissions-fork-pr-contributor-approval-list`

Get fork PR contributor approval permissions for an organization — read (GET /orgs/{org}/actions/permissions/fork-pr-contributor-approval)

```sh
gthb api orgs-actions-permissions-fork-pr-contributor-approval-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-permissions-fork-pr-contributor-approval-list --org <value>`

### `gthb api orgs-actions-permissions-fork-pr-workflows-private-repos-list`

Get private repo fork PR workflow settings for an organization — read (GET /orgs/{org}/actions/permissions/fork-pr-workflows-private-repos)

```sh
gthb api orgs-actions-permissions-fork-pr-workflows-private-repos-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-permissions-fork-pr-workflows-private-repos-list --org <value>`

### `gthb api orgs-actions-permissions-repositories-list`

List selected repositories enabled for GitHub Actions in an organization — read (GET /orgs/{org}/actions/permissions/repositories)

```sh
gthb api orgs-actions-permissions-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-permissions-repositories-list --org <value>`

### `gthb api orgs-actions-permissions-selected-actions-list`

Get allowed actions and reusable workflows for an organization — read (GET /orgs/{org}/actions/permissions/selected-actions)

```sh
gthb api orgs-actions-permissions-selected-actions-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-permissions-selected-actions-list --org <value>`

### `gthb api orgs-actions-permissions-self-hosted-runners-list`

Get self-hosted runners settings for an organization — read (GET /orgs/{org}/actions/permissions/self-hosted-runners)

```sh
gthb api orgs-actions-permissions-self-hosted-runners-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-permissions-self-hosted-runners-list --org <value>`

### `gthb api orgs-actions-permissions-self-hosted-runners-repositories-list`

List repositories allowed to use self-hosted runners in an organization — read (GET /orgs/{org}/actions/permissions/self-hosted-runners/repositories)

```sh
gthb api orgs-actions-permissions-self-hosted-runners-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-permissions-self-hosted-runners-repositories-list --org <value>`

### `gthb api orgs-actions-permissions-workflow-list`

Get default workflow permissions for an organization — read (GET /orgs/{org}/actions/permissions/workflow)

```sh
gthb api orgs-actions-permissions-workflow-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-permissions-workflow-list --org <value>`

### `gthb api orgs-actions-policies-list`

List organization Actions policies — read (GET /orgs/{org}/actions/policies)

```sh
gthb api orgs-actions-policies-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--has-parents <value>` | Include policies configured at higher levels that apply to this organization. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-policies-list --org <value>`

### `gthb api orgs-actions-policies-get`

Get an organization Actions policy — read (GET /orgs/{org}/actions/policies/{policy_id})

```sh
gthb api orgs-actions-policies-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--policy-id <value>` | The ID of the policy. |

**Example:** `gthb personal api orgs-actions-policies-get --org <value> --policy-id <value>`

### `gthb api orgs-actions-runner-groups-list`

List self-hosted runner groups for an organization — read (GET /orgs/{org}/actions/runner-groups)

```sh
gthb api orgs-actions-runner-groups-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--visible-to-repository <value>` | Only return runner groups that are allowed to be used by this repository. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-runner-groups-list --org <value>`

### `gthb api orgs-actions-runner-groups-get`

Get a self-hosted runner group for an organization — read (GET /orgs/{org}/actions/runner-groups/{runner_group_id})

```sh
gthb api orgs-actions-runner-groups-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--runner-group-id <value>` | Unique identifier of the self-hosted runner group. |

**Example:** `gthb personal api orgs-actions-runner-groups-get --org <value> --runner-group-id <value>`

### `gthb api orgs-actions-runner-groups-hosted-runners-list`

List GitHub-hosted runners in a group for an organization — read (GET /orgs/{org}/actions/runner-groups/{runner_group_id}/hosted-runners)

```sh
gthb api orgs-actions-runner-groups-hosted-runners-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--runner-group-id <value>` | Unique identifier of the self-hosted runner group. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-runner-groups-hosted-runners-list --org <value> --runner-group-id <value>`

### `gthb api orgs-actions-runner-groups-repositories-list`

List repository access to a self-hosted runner group in an organization — read (GET /orgs/{org}/actions/runner-groups/{runner_group_id}/repositories)

```sh
gthb api orgs-actions-runner-groups-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--runner-group-id <value>` | Unique identifier of the self-hosted runner group. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-runner-groups-repositories-list --org <value> --runner-group-id <value>`

### `gthb api orgs-actions-runner-groups-runners-list`

List self-hosted runners in a group for an organization — read (GET /orgs/{org}/actions/runner-groups/{runner_group_id}/runners)

```sh
gthb api orgs-actions-runner-groups-runners-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--runner-group-id <value>` | Unique identifier of the self-hosted runner group. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-runner-groups-runners-list --org <value> --runner-group-id <value>`

### `gthb api orgs-actions-runners-list`

List self-hosted runners for an organization — read (GET /orgs/{org}/actions/runners)

```sh
gthb api orgs-actions-runners-list [options]
```

| Option | What it does |
|---|---|
| `--name <value>` | The name of a self-hosted runner. |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-runners-list --org <value>`

### `gthb api orgs-actions-runners-deprecations-get`

Get runner version end-of-life schedule for an organization — read (GET /orgs/{org}/actions/runners/deprecations/{version})

```sh
gthb api orgs-actions-runners-deprecations-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--version-name <value>` | The runner version to look up. |

**Example:** `gthb personal api orgs-actions-runners-deprecations-get --org <value> --version-name <value>`

### `gthb api orgs-actions-runners-downloads-list`

List runner applications for an organization — read (GET /orgs/{org}/actions/runners/downloads)

```sh
gthb api orgs-actions-runners-downloads-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-runners-downloads-list --org <value>`

### `gthb api orgs-actions-runners-get`

Get a self-hosted runner for an organization — read (GET /orgs/{org}/actions/runners/{runner_id})

```sh
gthb api orgs-actions-runners-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--runner-id <value>` | Unique identifier of the self-hosted runner. |

**Example:** `gthb personal api orgs-actions-runners-get --org <value> --runner-id <value>`

### `gthb api orgs-actions-runners-labels-list`

List labels for a self-hosted runner for an organization — read (GET /orgs/{org}/actions/runners/{runner_id}/labels)

```sh
gthb api orgs-actions-runners-labels-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--runner-id <value>` | Unique identifier of the self-hosted runner. |

**Example:** `gthb personal api orgs-actions-runners-labels-list --org <value> --runner-id <value>`

### `gthb api orgs-actions-secrets-list`

List organization secrets — read (GET /orgs/{org}/actions/secrets)

```sh
gthb api orgs-actions-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-secrets-list --org <value>`

### `gthb api orgs-actions-secrets-public-key-list`

Get an organization public key — read (GET /orgs/{org}/actions/secrets/public-key)

```sh
gthb api orgs-actions-secrets-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-actions-secrets-public-key-list --org <value>`

### `gthb api orgs-actions-secrets-get`

Get an organization secret — read (GET /orgs/{org}/actions/secrets/{secret_name})

```sh
gthb api orgs-actions-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api orgs-actions-secrets-get --org <value> --secret-name <value>`

### `gthb api orgs-actions-secrets-repositories-list`

List selected repositories for an organization secret — read (GET /orgs/{org}/actions/secrets/{secret_name}/repositories)

```sh
gthb api orgs-actions-secrets-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-actions-secrets-repositories-list --org <value> --secret-name <value>`

### `gthb api orgs-agents-secrets-list`

List organization secrets — read (GET /orgs/{org}/agents/secrets)

```sh
gthb api orgs-agents-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-agents-secrets-list --org <value>`

### `gthb api orgs-agents-secrets-public-key-list`

Get an organization public key — read (GET /orgs/{org}/agents/secrets/public-key)

```sh
gthb api orgs-agents-secrets-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-agents-secrets-public-key-list --org <value>`

### `gthb api orgs-agents-secrets-get`

Get an organization secret — read (GET /orgs/{org}/agents/secrets/{secret_name})

```sh
gthb api orgs-agents-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api orgs-agents-secrets-get --org <value> --secret-name <value>`

### `gthb api orgs-agents-secrets-repositories-list`

List selected repositories for an organization secret — read (GET /orgs/{org}/agents/secrets/{secret_name}/repositories)

```sh
gthb api orgs-agents-secrets-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-agents-secrets-repositories-list --org <value> --secret-name <value>`

### `gthb api orgs-artifacts-metadata-deployment-record-cluster-jobs-get`

Get cluster deployment records job status — read (GET /orgs/{org}/artifacts/metadata/deployment-record/cluster/{cluster}/jobs/{job_id})

```sh
gthb api orgs-artifacts-metadata-deployment-record-cluster-jobs-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--cluster <value>` | The cluster name. |
| `--job-id <value>` | The ID of the job. |

**Example:** `gthb personal api orgs-artifacts-metadata-deployment-record-cluster-jobs-get --org <value> --cluster <value> --job-id <value>`

### `gthb api orgs-artifacts-metadata-deployment-records-list`

List artifact deployment records — read (GET /orgs/{org}/artifacts/{subject_digest}/metadata/deployment-records)

```sh
gthb api orgs-artifacts-metadata-deployment-records-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--subject-digest <value>` | The SHA256 digest of the artifact, in the form `sha256:HEX_DIGEST`. |

**Example:** `gthb personal api orgs-artifacts-metadata-deployment-records-list --org <value> --subject-digest <value>`

### `gthb api orgs-artifacts-metadata-storage-records-list`

List artifact storage records — read (GET /orgs/{org}/artifacts/{subject_digest}/metadata/storage-records)

```sh
gthb api orgs-artifacts-metadata-storage-records-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--subject-digest <value>` | The parameter should be set to the attestation's subject's SHA256 digest, in the form `sha256:HEX_DIGEST`. |

**Example:** `gthb personal api orgs-artifacts-metadata-storage-records-list --org <value> --subject-digest <value>`

### `gthb api orgs-attestations-repositories-list`

List attestation repositories — read (GET /orgs/{org}/attestations/repositories)

```sh
gthb api orgs-attestations-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--predicate-type <value>` | Optional filter for fetching attestations with a given predicate type. |

**Example:** `gthb personal api orgs-attestations-repositories-list --org <value>`

### `gthb api orgs-attestations-get`

List attestations — read (GET /orgs/{org}/attestations/{subject_digest})

```sh
gthb api orgs-attestations-get [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--subject-digest <value>` | The parameter should be set to the attestation's subject's SHA256 digest, in the form `sha256:HEX_DIGEST`. |
| `--predicate-type <value>` | Optional filter for fetching attestations with a given predicate type. |

**Example:** `gthb personal api orgs-attestations-get --org <value> --subject-digest <value>`

### `gthb api orgs-blocks-list`

List users blocked by an organization — read (GET /orgs/{org}/blocks)

```sh
gthb api orgs-blocks-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-blocks-list --org <value>`

### `gthb api orgs-blocks-get`

Check if a user is blocked by an organization — read (GET /orgs/{org}/blocks/{username})

```sh
gthb api orgs-blocks-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api orgs-blocks-get --org <value> --username <value>`

### `gthb api orgs-campaigns-list`

List campaigns for an organization — read (GET /orgs/{org}/campaigns)

```sh
gthb api orgs-campaigns-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--direction <value>` | The direction to sort the results by. |
| `--state <value>` | If specified, only campaigns with this state will be returned. |
| `--sort <value>` | The property by which to sort the results. |

**Example:** `gthb personal api orgs-campaigns-list --org <value>`

### `gthb api orgs-campaigns-get`

Get a campaign for an organization — read (GET /orgs/{org}/campaigns/{campaign_number})

```sh
gthb api orgs-campaigns-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--campaign-number <value>` | The campaign number. |

**Example:** `gthb personal api orgs-campaigns-get --org <value> --campaign-number <value>`

### `gthb api orgs-code-scanning-ai-scan-list`

Get the AI Scan setting for an organization — read (GET /orgs/{org}/code-scanning/ai-scan)

```sh
gthb api orgs-code-scanning-ai-scan-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-code-scanning-ai-scan-list --org <value>`

### `gthb api orgs-code-scanning-alerts-list`

List code scanning alerts for an organization — read (GET /orgs/{org}/code-scanning/alerts)

```sh
gthb api orgs-code-scanning-alerts-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--tool-name <value>` | The name of a code scanning tool. Only results by this tool will be listed. You can specify the tool by using either `tool_name` or `tool_guid`, but not both. |
| `--tool-guid <value>` | The GUID of a code scanning tool. Only results by this tool will be listed. Note that some code scanning tools may not include a GUID in their analysis data. You can specify the tool by using either `tool_guid` or `tool_name`, but not both. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--direction <value>` | The direction to sort the results by. |
| `--state <value>` | If specified, only code scanning alerts with this state will be returned. |
| `--sort <value>` | The property by which to sort the results. |
| `--severity <value>` | If specified, only code scanning alerts with this severity will be returned. |
| `--assignees <value>` | Filter alerts by assignees. Provide a comma-separated list of user handles (e.g., `octocat` or `octocat,hubot`). |

**Example:** `gthb personal api orgs-code-scanning-alerts-list --org <value>`

### `gthb api orgs-code-security-configurations-list`

Get code security configurations for an organization — read (GET /orgs/{org}/code-security/configurations)

```sh
gthb api orgs-code-security-configurations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--target-type <value>` | The target type of the code security configuration. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-code-security-configurations-list --org <value>`

### `gthb api orgs-code-security-configurations-defaults-list`

Get default code security configurations — read (GET /orgs/{org}/code-security/configurations/defaults)

```sh
gthb api orgs-code-security-configurations-defaults-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-code-security-configurations-defaults-list --org <value>`

### `gthb api orgs-code-security-configurations-get`

Get a code security configuration — read (GET /orgs/{org}/code-security/configurations/{configuration_id})

```sh
gthb api orgs-code-security-configurations-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--configuration-id <value>` | The unique identifier of the code security configuration. |

**Example:** `gthb personal api orgs-code-security-configurations-get --org <value> --configuration-id <value>`

### `gthb api orgs-code-security-configurations-repositories-list`

Get repositories associated with a code security configuration — read (GET /orgs/{org}/code-security/configurations/{configuration_id}/repositories)

```sh
gthb api orgs-code-security-configurations-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--configuration-id <value>` | The unique identifier of the code security configuration. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--status <value>` | A comma-separated list of statuses. If specified, only repositories with these attachment statuses will be returned. |

**Example:** `gthb personal api orgs-code-security-configurations-repositories-list --org <value> --configuration-id <value>`

### `gthb api orgs-codespaces-list`

List codespaces for the organization — read (GET /orgs/{org}/codespaces)

```sh
gthb api orgs-codespaces-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-codespaces-list --org <value>`

### `gthb api orgs-codespaces-secrets-list`

List organization secrets — read (GET /orgs/{org}/codespaces/secrets)

```sh
gthb api orgs-codespaces-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-codespaces-secrets-list --org <value>`

### `gthb api orgs-codespaces-secrets-public-key-list`

Get an organization public key — read (GET /orgs/{org}/codespaces/secrets/public-key)

```sh
gthb api orgs-codespaces-secrets-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-codespaces-secrets-public-key-list --org <value>`

### `gthb api orgs-codespaces-secrets-get`

Get an organization secret — read (GET /orgs/{org}/codespaces/secrets/{secret_name})

```sh
gthb api orgs-codespaces-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api orgs-codespaces-secrets-get --org <value> --secret-name <value>`

### `gthb api orgs-codespaces-secrets-repositories-list`

List selected repositories for an organization secret — read (GET /orgs/{org}/codespaces/secrets/{secret_name}/repositories)

```sh
gthb api orgs-codespaces-secrets-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-codespaces-secrets-repositories-list --org <value> --secret-name <value>`

### `gthb api orgs-copilot-spaces-list`

List organization Copilot Spaces — read (GET /orgs/{org}/copilot-spaces)

```sh
gthb api orgs-copilot-spaces-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. |

**Example:** `gthb personal api orgs-copilot-spaces-list --org <value>`

### `gthb api orgs-copilot-spaces-get`

Get an organization Copilot Space — read (GET /orgs/{org}/copilot-spaces/{space_number})

```sh
gthb api orgs-copilot-spaces-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--space-number <value>` | The unique identifier of the Copilot Space. |

**Example:** `gthb personal api orgs-copilot-spaces-get --org <value> --space-number <value>`

### `gthb api orgs-copilot-spaces-collaborators-list`

List collaborators for an organization Copilot Space — read (GET /orgs/{org}/copilot-spaces/{space_number}/collaborators)

```sh
gthb api orgs-copilot-spaces-collaborators-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--space-number <value>` | The unique identifier of the Copilot Space. |

**Example:** `gthb personal api orgs-copilot-spaces-collaborators-list --org <value> --space-number <value>`

### `gthb api orgs-copilot-billing-list`

Get Copilot seat information and settings for an organization — read (GET /orgs/{org}/copilot/billing)

```sh
gthb api orgs-copilot-billing-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-copilot-billing-list --org <value>`

### `gthb api orgs-copilot-billing-seats-list`

List all Copilot seat assignments for an organization — read (GET /orgs/{org}/copilot/billing/seats)

```sh
gthb api orgs-copilot-billing-seats-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-copilot-billing-seats-list --org <value>`

### `gthb api orgs-copilot-code-review-runner-list`

Get the Copilot code review runner configuration for an organization — read (GET /orgs/{org}/copilot/code-review/runner)

```sh
gthb api orgs-copilot-code-review-runner-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-copilot-code-review-runner-list --org <value>`

### `gthb api orgs-copilot-code-review-settings-list`

Get Copilot code review settings for an organization — read (GET /orgs/{org}/copilot/code-review/settings)

```sh
gthb api orgs-copilot-code-review-settings-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-copilot-code-review-settings-list --org <value>`

### `gthb api orgs-copilot-coding-agent-permissions-list`

Get Copilot cloud agent permissions for an organization — read (GET /orgs/{org}/copilot/coding-agent/permissions)

```sh
gthb api orgs-copilot-coding-agent-permissions-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-copilot-coding-agent-permissions-list --org <value>`

### `gthb api orgs-copilot-coding-agent-permissions-repositories-list`

List repositories enabled for Copilot cloud agent in an organization — read (GET /orgs/{org}/copilot/coding-agent/permissions/repositories)

```sh
gthb api orgs-copilot-coding-agent-permissions-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-copilot-coding-agent-permissions-repositories-list --org <value>`

### `gthb api orgs-copilot-content-exclusion-list`

Get Copilot content exclusion rules for an organization — read (GET /orgs/{org}/copilot/content_exclusion)

```sh
gthb api orgs-copilot-content-exclusion-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-copilot-content-exclusion-list --org <value>`

### `gthb api orgs-copilot-metrics-reports-organization-1-day-list`

Get Copilot organization usage metrics for a specific day — read (GET /orgs/{org}/copilot/metrics/reports/organization-1-day)

```sh
gthb api orgs-copilot-metrics-reports-organization-1-day-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--day <value>` | The day to request data for, in `YYYY-MM-DD` format. |

**Example:** `gthb personal api orgs-copilot-metrics-reports-organization-1-day-list --org <value> --day <value>`

### `gthb api orgs-copilot-metrics-reports-organization-28-day-latest-list`

Get Copilot organization usage metrics — read (GET /orgs/{org}/copilot/metrics/reports/organization-28-day/latest)

```sh
gthb api orgs-copilot-metrics-reports-organization-28-day-latest-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-copilot-metrics-reports-organization-28-day-latest-list --org <value>`

### `gthb api orgs-copilot-metrics-reports-repos-1-day-list`

Get Copilot organization repository report for a specific day — read (GET /orgs/{org}/copilot/metrics/reports/repos-1-day)

```sh
gthb api orgs-copilot-metrics-reports-repos-1-day-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--day <value>` | The day to request data for, in `YYYY-MM-DD` format. |

**Example:** `gthb personal api orgs-copilot-metrics-reports-repos-1-day-list --org <value> --day <value>`

### `gthb api orgs-copilot-metrics-reports-user-teams-1-day-list`

Get Copilot organization user-teams report for a specific day — read (GET /orgs/{org}/copilot/metrics/reports/user-teams-1-day)

```sh
gthb api orgs-copilot-metrics-reports-user-teams-1-day-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--day <value>` | The day to request data for, in `YYYY-MM-DD` format. |

**Example:** `gthb personal api orgs-copilot-metrics-reports-user-teams-1-day-list --org <value> --day <value>`

### `gthb api orgs-copilot-metrics-reports-users-1-day-list`

Get Copilot organization users usage metrics for a specific day — read (GET /orgs/{org}/copilot/metrics/reports/users-1-day)

```sh
gthb api orgs-copilot-metrics-reports-users-1-day-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--day <value>` | The day to request data for, in `YYYY-MM-DD` format. |

**Example:** `gthb personal api orgs-copilot-metrics-reports-users-1-day-list --org <value> --day <value>`

### `gthb api orgs-copilot-metrics-reports-users-28-day-latest-list`

Get Copilot organization users usage metrics — read (GET /orgs/{org}/copilot/metrics/reports/users-28-day/latest)

```sh
gthb api orgs-copilot-metrics-reports-users-28-day-latest-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-copilot-metrics-reports-users-28-day-latest-list --org <value>`

### `gthb api orgs-copilot-policies-code-review-list`

Get the Copilot code review policy for an organization — read (GET /orgs/{org}/copilot/policies/code-review)

```sh
gthb api orgs-copilot-policies-code-review-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-copilot-policies-code-review-list --org <value>`

### `gthb api orgs-dependabot-alerts-list`

List Dependabot alerts for an organization — read (GET /orgs/{org}/dependabot/alerts)

```sh
gthb api orgs-dependabot-alerts-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--classification <value>` | A comma-separated list of vulnerability classifications. If specified, only alerts for vulnerabilities with these classifications will be returned. |
| `--state <value>` | A comma-separated list of states. If specified, only alerts with these states will be returned. |
| `--severity <value>` | A comma-separated list of severities. If specified, only alerts with these severities will be returned. |
| `--ecosystem <value>` | A comma-separated list of ecosystems. If specified, only alerts for these ecosystems will be returned. |
| `--package <value>` | A comma-separated list of package names. If specified, only alerts for these packages will be returned. |
| `--epss-percentage <value>` | CVE Exploit Prediction Scoring System (EPSS) percentage. Can be specified as:. |
| `--artifact-registry-url <value>` | A comma-separated list of artifact registry URLs. If specified, only alerts for repositories with storage records matching these URLs will be returned. |
| `--artifact-registry <value>` | A comma-separated list of Artifact Registry name strings. If specified, only alerts for repositories with storage records matching these registries will be returned. |
| `--has <value>` | Filters the list of alerts based on whether the alert has the given value. If specified, only alerts meeting this criterion will be returned. |
| `--assignee <value>` | Filter alerts by assignees. |
| `--runtime-risk <value>` | A comma-separated list of runtime risk strings. If specified, only alerts for repositories with deployment records matching these risks will be returned. |
| `--scope <value>` | The scope of the vulnerable dependency. If specified, only alerts with this scope will be returned. |
| `--relationship <value>` | A comma-separated list of relationships of the vulnerable dependency to your project. If specified, only alerts with these relationships will be returned. |
| `--sort <value>` | The property by which to sort the results. |
| `--direction <value>` | The direction to sort the results by. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-dependabot-alerts-list --org <value>`

### `gthb api orgs-dependabot-repository-access-list`

Lists the repositories Dependabot can access in an organization — read (GET /orgs/{org}/dependabot/repository-access)

```sh
gthb api orgs-dependabot-repository-access-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--page <value>` | The page number of results to fetch. |
| `--per-page <value>` | Number of results per page. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-dependabot-repository-access-list --org <value>`

### `gthb api orgs-dependabot-secrets-list`

List organization secrets — read (GET /orgs/{org}/dependabot/secrets)

```sh
gthb api orgs-dependabot-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-dependabot-secrets-list --org <value>`

### `gthb api orgs-dependabot-secrets-public-key-list`

Get an organization public key — read (GET /orgs/{org}/dependabot/secrets/public-key)

```sh
gthb api orgs-dependabot-secrets-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-dependabot-secrets-public-key-list --org <value>`

### `gthb api orgs-dependabot-secrets-get`

Get an organization secret — read (GET /orgs/{org}/dependabot/secrets/{secret_name})

```sh
gthb api orgs-dependabot-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api orgs-dependabot-secrets-get --org <value> --secret-name <value>`

### `gthb api orgs-dependabot-secrets-repositories-list`

List selected repositories for an organization secret — read (GET /orgs/{org}/dependabot/secrets/{secret_name}/repositories)

```sh
gthb api orgs-dependabot-secrets-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-dependabot-secrets-repositories-list --org <value> --secret-name <value>`

### `gthb api orgs-docker-conflicts-list`

Get list of conflicting packages during Docker migration for organization — read (GET /orgs/{org}/docker/conflicts)

```sh
gthb api orgs-docker-conflicts-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-docker-conflicts-list --org <value>`

### `gthb api orgs-events-list`

List public organization events — read (GET /orgs/{org}/events)

```sh
gthb api orgs-events-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-events-list --org <value>`

### `gthb api orgs-failed-invitations-list`

List failed organization invitations — read (GET /orgs/{org}/failed_invitations)

```sh
gthb api orgs-failed-invitations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-failed-invitations-list --org <value>`

### `gthb api orgs-insights-api-route-stats-get`

Get route stats by actor — read (GET /orgs/{org}/insights/api/route-stats/{actor_type}/{actor_id})

```sh
gthb api orgs-insights-api-route-stats-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--actor-type <value>` | The type of the actor. |
| `--actor-id <value>` | The ID of the actor. |
| `--min-timestamp <value>` | The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--max-timestamp <value>` | The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--direction <value>` | The direction to sort the results by. |
| `--sort <value>` | The property to sort the results by. |
| `--api-route-substring <value>` | Providing a substring will filter results where the API route contains the substring. This is a case-insensitive search. |

**Example:** `gthb personal api orgs-insights-api-route-stats-get --org <value> --actor-type <value> --actor-id <value> --min-timestamp <value>`

### `gthb api orgs-insights-api-subject-stats-list`

Get subject stats — read (GET /orgs/{org}/insights/api/subject-stats)

```sh
gthb api orgs-insights-api-subject-stats-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--min-timestamp <value>` | The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--max-timestamp <value>` | The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--direction <value>` | The direction to sort the results by. |
| `--sort <value>` | The property to sort the results by. |
| `--subject-name-substring <value>` | Providing a substring will filter results where the subject name contains the substring. This is a case-insensitive search. |

**Example:** `gthb personal api orgs-insights-api-subject-stats-list --org <value> --min-timestamp <value>`

### `gthb api orgs-insights-api-summary-stats-list`

Get summary stats — read (GET /orgs/{org}/insights/api/summary-stats)

```sh
gthb api orgs-insights-api-summary-stats-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--min-timestamp <value>` | The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--max-timestamp <value>` | The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |

**Example:** `gthb personal api orgs-insights-api-summary-stats-list --org <value> --min-timestamp <value>`

### `gthb api orgs-insights-api-summary-stats-users-get`

Get summary stats by user — read (GET /orgs/{org}/insights/api/summary-stats/users/{user_id})

```sh
gthb api orgs-insights-api-summary-stats-users-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--user-id <value>` | The ID of the user to query for stats. |
| `--min-timestamp <value>` | The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--max-timestamp <value>` | The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |

**Example:** `gthb personal api orgs-insights-api-summary-stats-users-get --org <value> --user-id <value> --min-timestamp <value>`

### `gthb api orgs-insights-api-summary-stats-get`

Get summary stats by actor — read (GET /orgs/{org}/insights/api/summary-stats/{actor_type}/{actor_id})

```sh
gthb api orgs-insights-api-summary-stats-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--min-timestamp <value>` | The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--max-timestamp <value>` | The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--actor-type <value>` | The type of the actor. |
| `--actor-id <value>` | The ID of the actor. |

**Example:** `gthb personal api orgs-insights-api-summary-stats-get --org <value> --min-timestamp <value> --actor-type <value> --actor-id <value>`

### `gthb api orgs-insights-api-time-stats-list`

Get time stats — read (GET /orgs/{org}/insights/api/time-stats)

```sh
gthb api orgs-insights-api-time-stats-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--min-timestamp <value>` | The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--max-timestamp <value>` | The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--timestamp-increment <value>` | The increment of time used to breakdown the query results (5m, 10m, 1h, etc.). |

**Example:** `gthb personal api orgs-insights-api-time-stats-list --org <value> --min-timestamp <value> --timestamp-increment <value>`

### `gthb api orgs-insights-api-time-stats-users-get`

Get time stats by user — read (GET /orgs/{org}/insights/api/time-stats/users/{user_id})

```sh
gthb api orgs-insights-api-time-stats-users-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--user-id <value>` | The ID of the user to query for stats. |
| `--min-timestamp <value>` | The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--max-timestamp <value>` | The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--timestamp-increment <value>` | The increment of time used to breakdown the query results (5m, 10m, 1h, etc.). |

**Example:** `gthb personal api orgs-insights-api-time-stats-users-get --org <value> --user-id <value> --min-timestamp <value> --timestamp-increment <value>`

### `gthb api orgs-insights-api-time-stats-get`

Get time stats by actor — read (GET /orgs/{org}/insights/api/time-stats/{actor_type}/{actor_id})

```sh
gthb api orgs-insights-api-time-stats-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--actor-type <value>` | The type of the actor. |
| `--actor-id <value>` | The ID of the actor. |
| `--min-timestamp <value>` | The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--max-timestamp <value>` | The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--timestamp-increment <value>` | The increment of time used to breakdown the query results (5m, 10m, 1h, etc.). |

**Example:** `gthb personal api orgs-insights-api-time-stats-get --org <value> --actor-type <value> --actor-id <value> --min-timestamp <value> --timestamp-increment <value>`

### `gthb api orgs-insights-api-user-stats-get`

Get user stats — read (GET /orgs/{org}/insights/api/user-stats/{user_id})

```sh
gthb api orgs-insights-api-user-stats-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--user-id <value>` | The ID of the user to query for stats. |
| `--min-timestamp <value>` | The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--max-timestamp <value>` | The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--direction <value>` | The direction to sort the results by. |
| `--sort <value>` | The property to sort the results by. |
| `--actor-name-substring <value>` | Providing a substring will filter results where the actor name contains the substring. This is a case-insensitive search. |

**Example:** `gthb personal api orgs-insights-api-user-stats-get --org <value> --user-id <value> --min-timestamp <value>`

### `gthb api orgs-installation-list`

Get an organization installation for the authenticated app — read (GET /orgs/{org}/installation)

```sh
gthb api orgs-installation-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-installation-list --org <value>`

### `gthb api orgs-installations-list`

List app installations for an organization — read (GET /orgs/{org}/installations)

```sh
gthb api orgs-installations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-installations-list --org <value>`

### `gthb api orgs-interaction-limits-list`

Get interaction restrictions for an organization — read (GET /orgs/{org}/interaction-limits)

```sh
gthb api orgs-interaction-limits-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-interaction-limits-list --org <value>`

### `gthb api orgs-interaction-limits-pulls-creation-cap-list`

Get pull request creation cap for an org — read (GET /orgs/{org}/interaction-limits/pulls/creation-cap)

```sh
gthb api orgs-interaction-limits-pulls-creation-cap-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-interaction-limits-pulls-creation-cap-list --org <value>`

### `gthb api orgs-invitations-list`

List pending organization invitations — read (GET /orgs/{org}/invitations)

```sh
gthb api orgs-invitations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--role <value>` | Filter invitations by their member role. |
| `--invitation-source <value>` | Filter invitations by their invitation source. |

**Example:** `gthb personal api orgs-invitations-list --org <value>`

### `gthb api orgs-invitations-teams-list`

List organization invitation teams — read (GET /orgs/{org}/invitations/{invitation_id}/teams)

```sh
gthb api orgs-invitations-teams-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--invitation-id <value>` | The unique identifier of the invitation. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-invitations-teams-list --org <value> --invitation-id <value>`

### `gthb api orgs-issue-fields-list`

List issue fields for an organization — read (GET /orgs/{org}/issue-fields)

```sh
gthb api orgs-issue-fields-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-issue-fields-list --org <value>`

### `gthb api orgs-issue-types-list`

List issue types for an organization — read (GET /orgs/{org}/issue-types)

```sh
gthb api orgs-issue-types-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-issue-types-list --org <value>`

### `gthb api orgs-issues-list`

List organization issues assigned to the authenticated user — read (GET /orgs/{org}/issues)

```sh
gthb api orgs-issues-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--filter <value>` | Indicates which sorts of issues to return. `assigned` means issues assigned to you. `created` means issues created by you. `mentioned` means issues mentioning you. `subscribed` means issues you're subscribed to updates for. `all` or `repos` means all issues you can see, regardless of participation or creation. |
| `--state <value>` | Indicates the state of the issues to return. |
| `--labels <value>` | A list of comma separated label names. Example: `bug,ui,@high`. |
| `--type <value>` | Can be the name of an issue type. |
| `--sort <value>` | What to sort results by. |
| `--direction <value>` | The direction to sort the results by. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-issues-list --org <value>`

### `gthb api orgs-members-list`

List organization members — read (GET /orgs/{org}/members)

```sh
gthb api orgs-members-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--filter <value>` | Filter members returned in the list. `2fa_disabled` means that only members without [two-factor authentication](https://github.com/blog/1614-two-factor-authentication) enabled will be returned. `2fa_insecure` means that only members with [insecure 2FA methods](https://docs.github.com/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization#requiring-secure-methods-of-two-factor-authentication-in-your-organization) will be returned. These options are only available for organization owners. |
| `--role <value>` | Filter members returned by their role. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-members-list --org <value>`

### `gthb api orgs-members-get`

Check organization membership for a user — read (GET /orgs/{org}/members/{username})

```sh
gthb api orgs-members-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api orgs-members-get --org <value> --username <value>`

### `gthb api orgs-members-codespaces-list`

List codespaces for a user in organization — read (GET /orgs/{org}/members/{username}/codespaces)

```sh
gthb api orgs-members-codespaces-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--username <value>` | The handle for the GitHub user account. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-members-codespaces-list --org <value> --username <value>`

### `gthb api orgs-members-copilot-list`

Get Copilot seat assignment details for a user — read (GET /orgs/{org}/members/{username}/copilot)

```sh
gthb api orgs-members-copilot-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api orgs-members-copilot-list --org <value> --username <value>`

### `gthb api orgs-memberships-get`

Get organization membership for a user — read (GET /orgs/{org}/memberships/{username})

```sh
gthb api orgs-memberships-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api orgs-memberships-get --org <value> --username <value>`

### `gthb api orgs-migrations-list`

List organization migrations — read (GET /orgs/{org}/migrations)

```sh
gthb api orgs-migrations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--exclude <value>` | Exclude attributes from the API response to improve performance. |

**Example:** `gthb personal api orgs-migrations-list --org <value>`

### `gthb api orgs-migrations-get`

Get an organization migration status — read (GET /orgs/{org}/migrations/{migration_id})

```sh
gthb api orgs-migrations-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--migration-id <value>` | The unique identifier of the migration. |
| `--exclude <value>` | Exclude attributes from the API response to improve performance. |

**Example:** `gthb personal api orgs-migrations-get --org <value> --migration-id <value>`

### `gthb api orgs-migrations-repositories-list`

List repositories in an organization migration — read (GET /orgs/{org}/migrations/{migration_id}/repositories)

```sh
gthb api orgs-migrations-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--migration-id <value>` | The unique identifier of the migration. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-migrations-repositories-list --org <value> --migration-id <value>`

### `gthb api orgs-organization-roles-list`

Get all organization roles for an organization — read (GET /orgs/{org}/organization-roles)

```sh
gthb api orgs-organization-roles-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-organization-roles-list --org <value>`

### `gthb api orgs-organization-roles-get`

Get an organization role — read (GET /orgs/{org}/organization-roles/{role_id})

```sh
gthb api orgs-organization-roles-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--role-id <value>` | The unique identifier of the role. |

**Example:** `gthb personal api orgs-organization-roles-get --org <value> --role-id <value>`

### `gthb api orgs-organization-roles-teams-list`

List teams that are assigned to an organization role — read (GET /orgs/{org}/organization-roles/{role_id}/teams)

```sh
gthb api orgs-organization-roles-teams-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--role-id <value>` | The unique identifier of the role. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-organization-roles-teams-list --org <value> --role-id <value>`

### `gthb api orgs-organization-roles-users-list`

List users that are assigned to an organization role — read (GET /orgs/{org}/organization-roles/{role_id}/users)

```sh
gthb api orgs-organization-roles-users-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--role-id <value>` | The unique identifier of the role. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-organization-roles-users-list --org <value> --role-id <value>`

### `gthb api orgs-outside-collaborators-list`

List outside collaborators for an organization — read (GET /orgs/{org}/outside_collaborators)

```sh
gthb api orgs-outside-collaborators-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--filter <value>` | Filter the list of outside collaborators. `2fa_disabled` means that only outside collaborators without [two-factor authentication](https://github.com/blog/1614-two-factor-authentication) enabled will be returned. `2fa_insecure` means that only outside collaborators with [insecure 2FA methods](https://docs.github.com/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization#requiring-secure-methods-of-two-factor-authentication-in-your-organization) will be returned. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-outside-collaborators-list --org <value>`

### `gthb api orgs-packages-list`

List packages for an organization — read (GET /orgs/{org}/packages)

```sh
gthb api orgs-packages-list [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--visibility <value>` | The selected visibility of the packages.  This parameter is optional and only filters an existing result set. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-packages-list --package-type <value> --org <value>`

### `gthb api orgs-packages-get`

Get a package for an organization — read (GET /orgs/{org}/packages/{package_type}/{package_name})

```sh
gthb api orgs-packages-get [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--package-name <value>` | The name of the package. |
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-packages-get --package-type <value> --package-name <value> --org <value>`

### `gthb api orgs-packages-versions-list`

List package versions for a package owned by an organization — read (GET /orgs/{org}/packages/{package_type}/{package_name}/versions)

```sh
gthb api orgs-packages-versions-list [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--package-name <value>` | The name of the package. |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--state <value>` | The state of the package, either active or deleted. |

**Example:** `gthb personal api orgs-packages-versions-list --package-type <value> --package-name <value> --org <value>`

### `gthb api orgs-packages-versions-get`

Get a package version for an organization — read (GET /orgs/{org}/packages/{package_type}/{package_name}/versions/{package_version_id})

```sh
gthb api orgs-packages-versions-get [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--package-name <value>` | The name of the package. |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--package-version-id <value>` | Unique identifier of the package version. |

**Example:** `gthb personal api orgs-packages-versions-get --package-type <value> --package-name <value> --org <value> --package-version-id <value>`

### `gthb api orgs-personal-access-token-requests-list`

List requests to access organization resources with fine-grained personal access tokens — read (GET /orgs/{org}/personal-access-token-requests)

```sh
gthb api orgs-personal-access-token-requests-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--sort <value>` | The property by which to sort the results. |
| `--direction <value>` | The direction to sort the results by. |
| `--owner <value>` | A list of owner usernames to use to filter the results. |
| `--repository <value>` | The name of the repository to use to filter the results. |
| `--permission <value>` | The permission to use to filter the results. |
| `--last-used-before <value>` | Only show fine-grained personal access tokens used before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--last-used-after <value>` | Only show fine-grained personal access tokens used after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--token-id <value>` | The ID of the token. |

**Example:** `gthb personal api orgs-personal-access-token-requests-list --org <value>`

### `gthb api orgs-personal-access-token-requests-repositories-list`

List repositories requested to be accessed by a fine-grained personal access token — read (GET /orgs/{org}/personal-access-token-requests/{pat_request_id}/repositories)

```sh
gthb api orgs-personal-access-token-requests-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--pat-request-id <value>` | Unique identifier of the request for access via fine-grained personal access token. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-personal-access-token-requests-repositories-list --org <value> --pat-request-id <value>`

### `gthb api orgs-personal-access-tokens-list`

List fine-grained personal access tokens with access to organization resources — read (GET /orgs/{org}/personal-access-tokens)

```sh
gthb api orgs-personal-access-tokens-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--sort <value>` | The property by which to sort the results. |
| `--direction <value>` | The direction to sort the results by. |
| `--owner <value>` | A list of owner usernames to use to filter the results. |
| `--repository <value>` | The name of the repository to use to filter the results. |
| `--permission <value>` | The permission to use to filter the results. |
| `--last-used-before <value>` | Only show fine-grained personal access tokens used before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--last-used-after <value>` | Only show fine-grained personal access tokens used after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--token-id <value>` | The ID of the token. |

**Example:** `gthb personal api orgs-personal-access-tokens-list --org <value>`

### `gthb api orgs-personal-access-tokens-repositories-list`

List repositories a fine-grained personal access token has access to — read (GET /orgs/{org}/personal-access-tokens/{pat_id}/repositories)

```sh
gthb api orgs-personal-access-tokens-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--pat-id <value>` | Unique identifier of the fine-grained personal access token. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-personal-access-tokens-repositories-list --org <value> --pat-id <value>`

### `gthb api orgs-private-registries-list`

List private registries for an organization — read (GET /orgs/{org}/private-registries)

```sh
gthb api orgs-private-registries-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-private-registries-list --org <value>`

### `gthb api orgs-private-registries-public-key-list`

Get private registries public key for an organization — read (GET /orgs/{org}/private-registries/public-key)

```sh
gthb api orgs-private-registries-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-private-registries-public-key-list --org <value>`

### `gthb api orgs-private-registries-get`

Get a private registry for an organization — read (GET /orgs/{org}/private-registries/{secret_name})

```sh
gthb api orgs-private-registries-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api orgs-private-registries-get --org <value> --secret-name <value>`

### `gthb api orgs-projects-v2-list`

List projects for organization — read (GET /orgs/{org}/projectsV2)

```sh
gthb api orgs-projects-v2-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--q <value>` | Limit results to projects of the specified type. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-projects-v2-list --org <value>`

### `gthb api orgs-projects-v2-get`

Get project for organization — read (GET /orgs/{org}/projectsV2/{project_number})

```sh
gthb api orgs-projects-v2-get [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-projects-v2-get --project-number <value> --org <value>`

### `gthb api orgs-projects-v2-fields-list`

List project fields for organization — read (GET /orgs/{org}/projectsV2/{project_number}/fields)

```sh
gthb api orgs-projects-v2-fields-list [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-projects-v2-fields-list --project-number <value> --org <value>`

### `gthb api orgs-projects-v2-fields-get`

Get project field for organization — read (GET /orgs/{org}/projectsV2/{project_number}/fields/{field_id})

```sh
gthb api orgs-projects-v2-fields-get [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--field-id <value>` | The unique identifier of the field. |
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-projects-v2-fields-get --project-number <value> --field-id <value> --org <value>`

### `gthb api orgs-projects-v2-items-list`

List items for an organization owned project — read (GET /orgs/{org}/projectsV2/{project_number}/items)

```sh
gthb api orgs-projects-v2-items-list [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--q <value>` | Search query to filter items, see [Filtering projects](https://docs.github.com/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/filtering-projects) for more information. |
| `--fields <value>` | Limit results to specific fields, by their IDs. If not specified, the title field will be returned. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-projects-v2-items-list --project-number <value> --org <value>`

### `gthb api orgs-projects-v2-items-get`

Get an item for an organization owned project — read (GET /orgs/{org}/projectsV2/{project_number}/items/{item_id})

```sh
gthb api orgs-projects-v2-items-get [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--item-id <value>` | The unique identifier of the project item. |
| `--fields <value>` | Limit results to specific fields, by their IDs. If not specified, the title field will be returned. |

**Example:** `gthb personal api orgs-projects-v2-items-get --project-number <value> --org <value> --item-id <value>`

### `gthb api orgs-projects-v2-views-items-list`

List items for an organization project view — read (GET /orgs/{org}/projectsV2/{project_number}/views/{view_number}/items)

```sh
gthb api orgs-projects-v2-views-items-list [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--view-number <value>` | The number that identifies the project view. |
| `--fields <value>` | Limit results to specific fields, by their IDs. If not specified, the. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-projects-v2-views-items-list --project-number <value> --org <value> --view-number <value>`

### `gthb api orgs-properties-installations-list`

Get registered app installations for external custom properties — read (GET /orgs/{org}/properties/installations)

```sh
gthb api orgs-properties-installations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-properties-installations-list --org <value>`

### `gthb api orgs-properties-installations-schema-list`

Get all external custom properties for a GitHub App installation in an organization — read (GET /orgs/{org}/properties/installations/schema)

```sh
gthb api orgs-properties-installations-schema-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-properties-installations-schema-list --org <value>`

### `gthb api orgs-properties-schema-list`

Get all custom properties for an organization — read (GET /orgs/{org}/properties/schema)

```sh
gthb api orgs-properties-schema-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-properties-schema-list --org <value>`

### `gthb api orgs-properties-schema-get`

Get a custom property for an organization — read (GET /orgs/{org}/properties/schema/{custom_property_name})

```sh
gthb api orgs-properties-schema-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--custom-property-name <value>` | The custom property name. |

**Example:** `gthb personal api orgs-properties-schema-get --org <value> --custom-property-name <value>`

### `gthb api orgs-properties-values-list`

List custom property values for organization repositories — read (GET /orgs/{org}/properties/values)

```sh
gthb api orgs-properties-values-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--repository-query <value>` | Finds repositories in the organization with a query containing one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching for repositories](https://docs.github.com/articles/searching-for-repositories/)" for a detailed list of qualifiers. |

**Example:** `gthb personal api orgs-properties-values-list --org <value>`

### `gthb api orgs-public-members-list`

List public organization members — read (GET /orgs/{org}/public_members)

```sh
gthb api orgs-public-members-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-public-members-list --org <value>`

### `gthb api orgs-public-members-get`

Check public organization membership for a user — read (GET /orgs/{org}/public_members/{username})

```sh
gthb api orgs-public-members-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api orgs-public-members-get --org <value> --username <value>`

### `gthb api orgs-repos-list`

List organization repositories — read (GET /orgs/{org}/repos)

```sh
gthb api orgs-repos-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--type <value>` | Specifies the types of repositories you want returned. |
| `--sort <value>` | The property to sort the results by. |
| `--direction <value>` | The order to sort by. Default: `asc` when using `full_name`, otherwise `desc`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-repos-list --org <value>`

### `gthb api orgs-rulesets-list`

Get all organization repository rulesets — read (GET /orgs/{org}/rulesets)

```sh
gthb api orgs-rulesets-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--targets <value>` | A comma-separated list of rule targets to filter by. |

**Example:** `gthb personal api orgs-rulesets-list --org <value>`

### `gthb api orgs-rulesets-rule-suites-list`

List organization rule suites — read (GET /orgs/{org}/rulesets/rule-suites)

```sh
gthb api orgs-rulesets-rule-suites-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--ref <value>` | The name of the ref. Cannot contain wildcard characters. Optionally prefix with `refs/heads/` to limit to branches or `refs/tags/` to limit to tags. Omit the prefix to search across all refs. When specified, only rule evaluations triggered for this ref will be returned. |
| `--repository-name <value>` | The name of the repository to filter on. |
| `--time-period <value>` | The time period to filter by. |
| `--actor-name <value>` | The handle for the GitHub user account to filter on. When specified, only rule evaluations triggered by this actor will be returned. |
| `--rule-suite-result <value>` | The rule suite results to filter on. When specified, only suites with this result will be returned. |
| `--evaluate-status <value>` | The evaluate status to filter on. When specified, only rule suites resulting from rulesets with the specified evaluate status will be returned. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-rulesets-rule-suites-list --org <value>`

### `gthb api orgs-rulesets-rule-suites-get`

Get an organization rule suite — read (GET /orgs/{org}/rulesets/rule-suites/{rule_suite_id})

```sh
gthb api orgs-rulesets-rule-suites-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--rule-suite-id <value>` | The unique identifier of the rule suite result. |
| `--include-metadata <value>` | When set to `true`, the response will include additional metadata for pull request and required status check rule evaluation. |

**Example:** `gthb personal api orgs-rulesets-rule-suites-get --org <value> --rule-suite-id <value>`

### `gthb api orgs-rulesets-get`

Get an organization repository ruleset — read (GET /orgs/{org}/rulesets/{ruleset_id})

```sh
gthb api orgs-rulesets-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--ruleset-id <value>` | The ID of the ruleset. |

**Example:** `gthb personal api orgs-rulesets-get --org <value> --ruleset-id <value>`

### `gthb api orgs-rulesets-history-list`

Get organization ruleset history — read (GET /orgs/{org}/rulesets/{ruleset_id}/history)

```sh
gthb api orgs-rulesets-history-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--ruleset-id <value>` | The ID of the ruleset. |

**Example:** `gthb personal api orgs-rulesets-history-list --org <value> --ruleset-id <value>`

### `gthb api orgs-rulesets-history-get`

Get organization ruleset version — read (GET /orgs/{org}/rulesets/{ruleset_id}/history/{version_id})

```sh
gthb api orgs-rulesets-history-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--ruleset-id <value>` | The ID of the ruleset. |
| `--version-id <value>` | The ID of the version. |

**Example:** `gthb personal api orgs-rulesets-history-get --org <value> --ruleset-id <value> --version-id <value>`

### `gthb api orgs-secret-scanning-alerts-list`

List secret scanning alerts for an organization — read (GET /orgs/{org}/secret-scanning/alerts)

```sh
gthb api orgs-secret-scanning-alerts-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--state <value>` | Set to `open` or `resolved` to only list secret scanning alerts in a specific state. |
| `--secret-type <value>` | A comma-separated list of secret types to return. All default secret patterns are returned. To return generic patterns, pass the token name(s) in the parameter. See "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)" for a complete list of secret types. |
| `--exclude-secret-types <value>` | A comma-separated list of secret types to exclude from the results. All default secret patterns are returned except those matching the specified types. Cannot be combined with the `secret_type` parameter. See "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)" for a complete list of secret types. |
| `--exclude-providers <value>` | A comma-separated list of provider slugs to exclude from the results. |
| `--providers <value>` | A comma-separated list of provider slugs to filter by. |
| `--resolution <value>` | A comma-separated list of resolutions. Only secret scanning alerts with one of these resolutions are listed. Valid resolutions are `false_positive`, `wont_fix`, `revoked`, `pattern_edited`, `pattern_deleted` or `used_in_tests`. |
| `--assignee <value>` | Filters alerts by assignee. Use `*` to get all assigned alerts, `none` to get all unassigned alerts, or a GitHub username to get alerts assigned to a specific user. |
| `--sort <value>` | The property to sort the results by. `created` means when the alert was created. `updated` means when the alert was updated or resolved. |
| `--direction <value>` | The direction to sort the results by. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for events before this cursor. To receive an initial cursor on your first request, include an empty "before" query string. |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for events after this cursor.  To receive an initial cursor on your first request, include an empty "after" query string. |
| `--validity <value>` | A comma-separated list of validities that, when present, will return alerts that match the validities in this list. Valid options are `active`, `inactive`, and `unknown`. |
| `--is-publicly-leaked <value>` | A boolean value representing whether or not to filter alerts by the publicly-leaked tag being present. |
| `--is-multi-repo <value>` | A boolean value representing whether or not to filter alerts by the multi-repo tag being present. |
| `--hide-secret <value>` | A boolean value representing whether or not to hide literal secrets in the results. |
| `--is-bypassed <value>` | A boolean value (`true` or `false`) indicating whether to filter alerts by their push protection bypass status. When set to `true`, only alerts that were created because a push protection rule was bypassed will be returned. When set to `false`, only alerts that were not caused by a push protection bypass will be returned. |
| `--included-metadata <value>` | A comma-separated list of metadata fields to filter alerts by. Only alerts that have all of the. |
| `--owner-email-hash <value>` | Filters alerts to only those whose attached `owner_email` metadata field matches the. |

**Example:** `gthb personal api orgs-secret-scanning-alerts-list --org <value>`

### `gthb api orgs-secret-scanning-custom-patterns-list`

List organization custom patterns — read (GET /orgs/{org}/secret-scanning/custom-patterns)

```sh
gthb api orgs-secret-scanning-custom-patterns-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--state <value>` | Filter custom patterns by state. When absent, returns patterns in all states. |
| `--push-protection <value>` | Filter custom patterns by whether push protection is enabled. When absent, returns patterns regardless of push protection status. |
| `--sort <value>` | The property to sort the results by. |
| `--direction <value>` | The direction to sort the results by. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-secret-scanning-custom-patterns-list --org <value>`

### `gthb api orgs-secret-scanning-pattern-configurations-list`

List organization pattern configurations — read (GET /orgs/{org}/secret-scanning/pattern-configurations)

```sh
gthb api orgs-secret-scanning-pattern-configurations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-secret-scanning-pattern-configurations-list --org <value>`

### `gthb api orgs-security-advisories-list`

List repository security advisories for an organization — read (GET /orgs/{org}/security-advisories)

```sh
gthb api orgs-security-advisories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--direction <value>` | The direction to sort the results by. |
| `--sort <value>` | The property to sort the results by. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of advisories to return per page. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--state <value>` | Filter by the state of the repository advisories. Only advisories of this state will be returned. |

**Example:** `gthb personal api orgs-security-advisories-list --org <value>`

### `gthb api orgs-security-managers-list`

List security manager teams — read (GET /orgs/{org}/security-managers)

```sh
gthb api orgs-security-managers-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-security-managers-list --org <value>`

### `gthb api orgs-settings-immutable-releases-list`

Get immutable releases settings for an organization — read (GET /orgs/{org}/settings/immutable-releases)

```sh
gthb api orgs-settings-immutable-releases-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api orgs-settings-immutable-releases-list --org <value>`

### `gthb api orgs-settings-immutable-releases-repositories-list`

List selected repositories for immutable releases enforcement — read (GET /orgs/{org}/settings/immutable-releases/repositories)

```sh
gthb api orgs-settings-immutable-releases-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-settings-immutable-releases-repositories-list --org <value>`

### `gthb api orgs-settings-network-configurations-list`

List hosted compute network configurations for an organization — read (GET /orgs/{org}/settings/network-configurations)

```sh
gthb api orgs-settings-network-configurations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api orgs-settings-network-configurations-list --org <value>`

### `gthb api orgs-settings-network-configurations-get`

Get a hosted compute network configuration for an organization — read (GET /orgs/{org}/settings/network-configurations/{network_configuration_id})

```sh
gthb api orgs-settings-network-configurations-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--network-configuration-id <value>` | Unique identifier of the hosted compute network configuration. |

**Example:** `gthb personal api orgs-settings-network-configurations-get --org <value> --network-configuration-id <value>`

### `gthb api orgs-settings-network-settings-get`

Get a hosted compute network settings resource for an organization — read (GET /orgs/{org}/settings/network-settings/{network_settings_id})

```sh
gthb api orgs-settings-network-settings-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--network-settings-id <value>` | Unique identifier of the hosted compute network settings. |

**Example:** `gthb personal api orgs-settings-network-settings-get --org <value> --network-settings-id <value>`

### `gthb api orgs-teams-list`

List teams — read (GET /orgs/{org}/teams)

```sh
gthb api orgs-teams-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--team-type <value>` | Filter team results by their type. For more information, see "[What kind of team should I use?](https://docs.github.com/admin/concepts/enterprise-fundamentals/teams-in-an-enterprise#what-kind-of-team-should-i-use)". |

**Example:** `gthb personal api orgs-teams-list --org <value>`

### `gthb api orgs-teams-get`

Get a team by name — read (GET /orgs/{org}/teams/{team_slug})

```sh
gthb api orgs-teams-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--team-slug <value>` | The slug of the team name. |

**Example:** `gthb personal api orgs-teams-get --org <value> --team-slug <value>`

### `gthb api orgs-teams-copilot-customizations-list`

Get Copilot customizations for a team — read (GET /orgs/{org}/teams/{team_slug}/copilot/customizations)

```sh
gthb api orgs-teams-copilot-customizations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--team-slug <value>` | The slug of the team name. |

**Example:** `gthb personal api orgs-teams-copilot-customizations-list --org <value> --team-slug <value>`

### `gthb api orgs-teams-invitations-list`

List pending team invitations — read (GET /orgs/{org}/teams/{team_slug}/invitations)

```sh
gthb api orgs-teams-invitations-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--team-slug <value>` | The slug of the team name. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-teams-invitations-list --org <value> --team-slug <value>`

### `gthb api orgs-teams-members-list`

List team members — read (GET /orgs/{org}/teams/{team_slug}/members)

```sh
gthb api orgs-teams-members-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--team-slug <value>` | The slug of the team name. |
| `--role <value>` | Filters members returned by their role in the team. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-teams-members-list --org <value> --team-slug <value>`

### `gthb api orgs-teams-memberships-get`

Get team membership for a user — read (GET /orgs/{org}/teams/{team_slug}/memberships/{username})

```sh
gthb api orgs-teams-memberships-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--team-slug <value>` | The slug of the team name. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api orgs-teams-memberships-get --org <value> --team-slug <value> --username <value>`

### `gthb api orgs-teams-repos-list`

List team repositories — read (GET /orgs/{org}/teams/{team_slug}/repos)

```sh
gthb api orgs-teams-repos-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--team-slug <value>` | The slug of the team name. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-teams-repos-list --org <value> --team-slug <value>`

### `gthb api orgs-teams-repos-get`

Check team permissions for a repository — read (GET /orgs/{org}/teams/{team_slug}/repos/{owner}/{repo})

```sh
gthb api orgs-teams-repos-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--team-slug <value>` | The slug of the team name. |
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api orgs-teams-repos-get --org <value> --team-slug <value> --owner <value> --repo <value>`

### `gthb api orgs-teams-teams-list`

List child teams — read (GET /orgs/{org}/teams/{team_slug}/teams)

```sh
gthb api orgs-teams-teams-list [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--team-slug <value>` | The slug of the team name. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api orgs-teams-teams-list --org <value> --team-slug <value>`

### `gthb api rate-limit-list`

Get rate limit status for the authenticated user — read (GET /rate_limit)

```sh
gthb api rate-limit-list
```

**Example:** `gthb personal api rate-limit-list`

### `gthb api repos-get`

Get a repository — read (GET /repos/{owner}/{repo})

```sh
gthb api repos-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-get --owner <value> --repo <value>`

### `gthb api repos-actions-artifacts-list`

List artifacts for a repository — read (GET /repos/{owner}/{repo}/actions/artifacts)

```sh
gthb api repos-actions-artifacts-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--name <value>` | The name field of an artifact. When specified, only artifacts with this name will be returned. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-artifacts-list --owner <value> --repo <value>`

### `gthb api repos-actions-artifacts-list-artifact-id`

Get an artifact — read (GET /repos/{owner}/{repo}/actions/artifacts/{artifact_id})

```sh
gthb api repos-actions-artifacts-list-artifact-id [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--artifact-id <value>` | The unique identifier of the artifact. |

**Example:** `gthb personal api repos-actions-artifacts-list-artifact-id --owner <value> --repo <value> --artifact-id <value>`

### `gthb api repos-actions-cache-retention-limit-list`

Get GitHub Actions cache retention limit for a repository — read (GET /repos/{owner}/{repo}/actions/cache/retention-limit)

```sh
gthb api repos-actions-cache-retention-limit-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-cache-retention-limit-list --owner <value> --repo <value>`

### `gthb api repos-actions-cache-storage-limit-list`

Get GitHub Actions cache storage limit for a repository — read (GET /repos/{owner}/{repo}/actions/cache/storage-limit)

```sh
gthb api repos-actions-cache-storage-limit-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-cache-storage-limit-list --owner <value> --repo <value>`

### `gthb api repos-actions-cache-usage-list`

Get GitHub Actions cache usage for a repository — read (GET /repos/{owner}/{repo}/actions/cache/usage)

```sh
gthb api repos-actions-cache-usage-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-cache-usage-list --owner <value> --repo <value>`

### `gthb api repos-actions-caches-list`

List GitHub Actions caches for a repository — read (GET /repos/{owner}/{repo}/actions/caches)

```sh
gthb api repos-actions-caches-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--ref <value>` | The full Git reference for narrowing down the cache. The `ref` for a branch should be formatted as `refs/heads/<branch name>`. To reference a pull request use `refs/pull/<number>/merge`. |
| `--key <value>` | An explicit key or prefix for identifying the cache. |
| `--sort <value>` | The property to sort the results by. `created_at` means when the cache was created. `last_accessed_at` means when the cache was last accessed. `size_in_bytes` is the size of the cache in bytes. |
| `--direction <value>` | The direction to sort the results by. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-caches-list --owner <value> --repo <value>`

### `gthb api repos-actions-concurrency-groups-list`

List concurrency groups for a repository — read (GET /repos/{owner}/{repo}/actions/concurrency_groups)

```sh
gthb api repos-actions-concurrency-groups-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-actions-concurrency-groups-list --owner <value> --repo <value>`

### `gthb api repos-actions-concurrency-groups-get`

Get a concurrency group for a repository — read (GET /repos/{owner}/{repo}/actions/concurrency_groups/{concurrency_group_name})

```sh
gthb api repos-actions-concurrency-groups-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--concurrency-group-name <value>` | The name of the concurrency group. |
| `--ahead-of-run <value>` | Filter to items ahead of this workflow run ID in the queue, plus the run itself. |
| `--ahead-of-job <value>` | Filter to items ahead of this job ID in the queue, plus the job itself. |

**Example:** `gthb personal api repos-actions-concurrency-groups-get --owner <value> --repo <value> --concurrency-group-name <value>`

### `gthb api repos-actions-jobs-get`

Get a job for a workflow run — read (GET /repos/{owner}/{repo}/actions/jobs/{job_id})

```sh
gthb api repos-actions-jobs-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--job-id <value>` | The unique identifier of the job. |

**Example:** `gthb personal api repos-actions-jobs-get --owner <value> --repo <value> --job-id <value>`

### `gthb api repos-actions-oidc-customization-sub-list`

Get the customization template for an OIDC subject claim for a repository — read (GET /repos/{owner}/{repo}/actions/oidc/customization/sub)

```sh
gthb api repos-actions-oidc-customization-sub-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-oidc-customization-sub-list --owner <value> --repo <value>`

### `gthb api repos-actions-organization-secrets-list`

List repository organization secrets — read (GET /repos/{owner}/{repo}/actions/organization-secrets)

```sh
gthb api repos-actions-organization-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-organization-secrets-list --owner <value> --repo <value>`

### `gthb api repos-actions-permissions-list`

Get GitHub Actions permissions for a repository — read (GET /repos/{owner}/{repo}/actions/permissions)

```sh
gthb api repos-actions-permissions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-permissions-list --owner <value> --repo <value>`

### `gthb api repos-actions-permissions-access-list`

Get the level of access for workflows outside of the repository — read (GET /repos/{owner}/{repo}/actions/permissions/access)

```sh
gthb api repos-actions-permissions-access-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-permissions-access-list --owner <value> --repo <value>`

### `gthb api repos-actions-permissions-artifact-and-log-retention-list`

Get artifact and log retention settings for a repository — read (GET /repos/{owner}/{repo}/actions/permissions/artifact-and-log-retention)

```sh
gthb api repos-actions-permissions-artifact-and-log-retention-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-permissions-artifact-and-log-retention-list --owner <value> --repo <value>`

### `gthb api repos-actions-permissions-fork-pr-contributor-approval-list`

Get fork PR contributor approval permissions for a repository — read (GET /repos/{owner}/{repo}/actions/permissions/fork-pr-contributor-approval)

```sh
gthb api repos-actions-permissions-fork-pr-contributor-approval-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-permissions-fork-pr-contributor-approval-list --owner <value> --repo <value>`

### `gthb api repos-actions-permissions-fork-pr-workflows-private-repos-list`

Get private repo fork PR workflow settings for a repository — read (GET /repos/{owner}/{repo}/actions/permissions/fork-pr-workflows-private-repos)

```sh
gthb api repos-actions-permissions-fork-pr-workflows-private-repos-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-permissions-fork-pr-workflows-private-repos-list --owner <value> --repo <value>`

### `gthb api repos-actions-permissions-selected-actions-list`

Get allowed actions and reusable workflows for a repository — read (GET /repos/{owner}/{repo}/actions/permissions/selected-actions)

```sh
gthb api repos-actions-permissions-selected-actions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-permissions-selected-actions-list --owner <value> --repo <value>`

### `gthb api repos-actions-permissions-workflow-list`

Get default workflow permissions for a repository — read (GET /repos/{owner}/{repo}/actions/permissions/workflow)

```sh
gthb api repos-actions-permissions-workflow-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-permissions-workflow-list --owner <value> --repo <value>`

### `gthb api repos-actions-policies-list`

List repository Actions policies — read (GET /repos/{owner}/{repo}/actions/policies)

```sh
gthb api repos-actions-policies-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--has-parents <value>` | Include policies configured at higher levels that apply to this repository. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-policies-list --owner <value> --repo <value>`

### `gthb api repos-actions-policies-get`

Get a repository Actions policy — read (GET /repos/{owner}/{repo}/actions/policies/{policy_id})

```sh
gthb api repos-actions-policies-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--policy-id <value>` | The ID of the policy. |

**Example:** `gthb personal api repos-actions-policies-get --owner <value> --repo <value> --policy-id <value>`

### `gthb api repos-actions-runners-list`

List self-hosted runners for a repository — read (GET /repos/{owner}/{repo}/actions/runners)

```sh
gthb api repos-actions-runners-list [options]
```

| Option | What it does |
|---|---|
| `--name <value>` | The name of a self-hosted runner. |
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-runners-list --owner <value> --repo <value>`

### `gthb api repos-actions-runners-deprecations-get`

Get runner version end-of-life schedule for a repository — read (GET /repos/{owner}/{repo}/actions/runners/deprecations/{version})

```sh
gthb api repos-actions-runners-deprecations-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--version-name <value>` | The runner version to look up. |

**Example:** `gthb personal api repos-actions-runners-deprecations-get --owner <value> --repo <value> --version-name <value>`

### `gthb api repos-actions-runners-downloads-list`

List runner applications for a repository — read (GET /repos/{owner}/{repo}/actions/runners/downloads)

```sh
gthb api repos-actions-runners-downloads-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-runners-downloads-list --owner <value> --repo <value>`

### `gthb api repos-actions-runners-get`

Get a self-hosted runner for a repository — read (GET /repos/{owner}/{repo}/actions/runners/{runner_id})

```sh
gthb api repos-actions-runners-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--runner-id <value>` | Unique identifier of the self-hosted runner. |

**Example:** `gthb personal api repos-actions-runners-get --owner <value> --repo <value> --runner-id <value>`

### `gthb api repos-actions-runners-labels-list`

List labels for a self-hosted runner for a repository — read (GET /repos/{owner}/{repo}/actions/runners/{runner_id}/labels)

```sh
gthb api repos-actions-runners-labels-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--runner-id <value>` | Unique identifier of the self-hosted runner. |

**Example:** `gthb personal api repos-actions-runners-labels-list --owner <value> --repo <value> --runner-id <value>`

### `gthb api repos-actions-runs-list`

List workflow runs for a repository — read (GET /repos/{owner}/{repo}/actions/runs)

```sh
gthb api repos-actions-runs-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--actor <value>` | Returns someone's workflow runs. Use the login for the user who created the `push` associated with the check suite or workflow run. |
| `--branch <value>` | Returns workflow runs associated with a branch. Use the name of the branch of the `push`. |
| `--event <value>` | Returns workflow run triggered by the event you specify. For example, `push`, `pull_request` or `issue`. For more information, see "[Events that trigger workflows](https://docs.github.com/actions/automating-your-workflow-with-github-actions/events-that-trigger-workflows).". |
| `--status <value>` | Returns workflow runs with the check run `status` or `conclusion` that you specify. For example, a conclusion can be `success` or a status can be `in_progress`. Only GitHub Actions can set a status of `waiting`, `pending`, or `requested`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--created <value>` | Returns workflow runs created within the given date-time range. For more information on the syntax, see "[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates).". |
| `--exclude-pull-requests <value>` | If `true` pull requests are omitted from the response (empty array). |
| `--check-suite-id <value>` | Returns workflow runs with the `check_suite_id` that you specify. |
| `--head-sha <value>` | Only returns workflow runs that are associated with the specified `head_sha`. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-runs-list --owner <value> --repo <value>`

### `gthb api repos-actions-runs-get`

Get a workflow run — read (GET /repos/{owner}/{repo}/actions/runs/{run_id})

```sh
gthb api repos-actions-runs-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--run-id <value>` | The unique identifier of the workflow run. |
| `--exclude-pull-requests <value>` | If `true` pull requests are omitted from the response (empty array). |

**Example:** `gthb personal api repos-actions-runs-get --owner <value> --repo <value> --run-id <value>`

### `gthb api repos-actions-runs-approvals-list`

Get the review history for a workflow run — read (GET /repos/{owner}/{repo}/actions/runs/{run_id}/approvals)

```sh
gthb api repos-actions-runs-approvals-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--run-id <value>` | The unique identifier of the workflow run. |

**Example:** `gthb personal api repos-actions-runs-approvals-list --owner <value> --repo <value> --run-id <value>`

### `gthb api repos-actions-runs-artifacts-list`

List workflow run artifacts — read (GET /repos/{owner}/{repo}/actions/runs/{run_id}/artifacts)

```sh
gthb api repos-actions-runs-artifacts-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--run-id <value>` | The unique identifier of the workflow run. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--name <value>` | The name field of an artifact. When specified, only artifacts with this name will be returned. |
| `--direction <value>` | The direction to sort the results by. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-runs-artifacts-list --owner <value> --repo <value> --run-id <value>`

### `gthb api repos-actions-runs-attempts-get`

Get a workflow run attempt — read (GET /repos/{owner}/{repo}/actions/runs/{run_id}/attempts/{attempt_number})

```sh
gthb api repos-actions-runs-attempts-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--run-id <value>` | The unique identifier of the workflow run. |
| `--attempt-number <value>` | The attempt number of the workflow run. |
| `--exclude-pull-requests <value>` | If `true` pull requests are omitted from the response (empty array). |

**Example:** `gthb personal api repos-actions-runs-attempts-get --owner <value> --repo <value> --run-id <value> --attempt-number <value>`

### `gthb api repos-actions-runs-attempts-jobs-list`

List jobs for a workflow run attempt — read (GET /repos/{owner}/{repo}/actions/runs/{run_id}/attempts/{attempt_number}/jobs)

```sh
gthb api repos-actions-runs-attempts-jobs-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--run-id <value>` | The unique identifier of the workflow run. |
| `--attempt-number <value>` | The attempt number of the workflow run. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-runs-attempts-jobs-list --owner <value> --repo <value> --run-id <value> --attempt-number <value>`

### `gthb api repos-actions-runs-concurrency-groups-list`

List concurrency groups for a workflow run — read (GET /repos/{owner}/{repo}/actions/runs/{run_id}/concurrency_groups)

```sh
gthb api repos-actions-runs-concurrency-groups-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--run-id <value>` | The unique identifier of the workflow run. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-actions-runs-concurrency-groups-list --owner <value> --repo <value> --run-id <value>`

### `gthb api repos-actions-runs-jobs-list`

List jobs for a workflow run — read (GET /repos/{owner}/{repo}/actions/runs/{run_id}/jobs)

```sh
gthb api repos-actions-runs-jobs-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--run-id <value>` | The unique identifier of the workflow run. |
| `--filter <value>` | Filters jobs by their `completed_at` timestamp. `latest` returns jobs from the most recent execution of the workflow run. `all` returns all jobs for a workflow run, including from old executions of the workflow run. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-runs-jobs-list --owner <value> --repo <value> --run-id <value>`

### `gthb api repos-actions-runs-pending-deployments-list`

Get pending deployments for a workflow run — read (GET /repos/{owner}/{repo}/actions/runs/{run_id}/pending_deployments)

```sh
gthb api repos-actions-runs-pending-deployments-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--run-id <value>` | The unique identifier of the workflow run. |

**Example:** `gthb personal api repos-actions-runs-pending-deployments-list --owner <value> --repo <value> --run-id <value>`

### `gthb api repos-actions-runs-timing-list`

Get workflow run usage — read (GET /repos/{owner}/{repo}/actions/runs/{run_id}/timing)

```sh
gthb api repos-actions-runs-timing-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--run-id <value>` | The unique identifier of the workflow run. |

**Example:** `gthb personal api repos-actions-runs-timing-list --owner <value> --repo <value> --run-id <value>`

### `gthb api repos-actions-secrets-list`

List repository secrets — read (GET /repos/{owner}/{repo}/actions/secrets)

```sh
gthb api repos-actions-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-secrets-list --owner <value> --repo <value>`

### `gthb api repos-actions-secrets-public-key-list`

Get a repository public key — read (GET /repos/{owner}/{repo}/actions/secrets/public-key)

```sh
gthb api repos-actions-secrets-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-actions-secrets-public-key-list --owner <value> --repo <value>`

### `gthb api repos-actions-secrets-get`

Get a repository secret — read (GET /repos/{owner}/{repo}/actions/secrets/{secret_name})

```sh
gthb api repos-actions-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api repos-actions-secrets-get --owner <value> --repo <value> --secret-name <value>`

### `gthb api repos-actions-workflows-list`

List repository workflows — read (GET /repos/{owner}/{repo}/actions/workflows)

```sh
gthb api repos-actions-workflows-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-workflows-list --owner <value> --repo <value>`

### `gthb api repos-actions-workflows-get`

Get a workflow — read (GET /repos/{owner}/{repo}/actions/workflows/{workflow_id})

```sh
gthb api repos-actions-workflows-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--workflow-id <value>` | The ID of the workflow. You can also pass the workflow file name as a string. |

**Example:** `gthb personal api repos-actions-workflows-get --owner <value> --repo <value> --workflow-id <value>`

### `gthb api repos-actions-workflows-runs-list`

List workflow runs for a workflow — read (GET /repos/{owner}/{repo}/actions/workflows/{workflow_id}/runs)

```sh
gthb api repos-actions-workflows-runs-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--workflow-id <value>` | The ID of the workflow. You can also pass the workflow file name as a string. |
| `--actor <value>` | Returns someone's workflow runs. Use the login for the user who created the `push` associated with the check suite or workflow run. |
| `--branch <value>` | Returns workflow runs associated with a branch. Use the name of the branch of the `push`. |
| `--event <value>` | Returns workflow run triggered by the event you specify. For example, `push`, `pull_request` or `issue`. For more information, see "[Events that trigger workflows](https://docs.github.com/actions/automating-your-workflow-with-github-actions/events-that-trigger-workflows).". |
| `--status <value>` | Returns workflow runs with the check run `status` or `conclusion` that you specify. For example, a conclusion can be `success` or a status can be `in_progress`. Only GitHub Actions can set a status of `waiting`, `pending`, or `requested`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--created <value>` | Returns workflow runs created within the given date-time range. For more information on the syntax, see "[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates).". |
| `--exclude-pull-requests <value>` | If `true` pull requests are omitted from the response (empty array). |
| `--check-suite-id <value>` | Returns workflow runs with the `check_suite_id` that you specify. |
| `--head-sha <value>` | Only returns workflow runs that are associated with the specified `head_sha`. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-actions-workflows-runs-list --owner <value> --repo <value> --workflow-id <value>`

### `gthb api repos-actions-workflows-timing-list`

Get workflow usage — read (GET /repos/{owner}/{repo}/actions/workflows/{workflow_id}/timing)

```sh
gthb api repos-actions-workflows-timing-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--workflow-id <value>` | The ID of the workflow. You can also pass the workflow file name as a string. |

**Example:** `gthb personal api repos-actions-workflows-timing-list --owner <value> --repo <value> --workflow-id <value>`

### `gthb api repos-activity-list`

List repository activities — read (GET /repos/{owner}/{repo}/activity)

```sh
gthb api repos-activity-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--direction <value>` | The direction to sort the results by. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--ref <value>` | The Git reference for the activities you want to list. |
| `--actor <value>` | The GitHub username to use to filter by the actor who performed the activity. |
| `--time-period <value>` | The time period to filter by. |
| `--activity-type <value>` | The activity type to filter by. |

**Example:** `gthb personal api repos-activity-list --owner <value> --repo <value>`

### `gthb api repos-agents-organization-secrets-list`

List repository organization secrets — read (GET /repos/{owner}/{repo}/agents/organization-secrets)

```sh
gthb api repos-agents-organization-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-agents-organization-secrets-list --owner <value> --repo <value>`

### `gthb api repos-agents-secrets-list`

List repository secrets — read (GET /repos/{owner}/{repo}/agents/secrets)

```sh
gthb api repos-agents-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-agents-secrets-list --owner <value> --repo <value>`

### `gthb api repos-agents-secrets-public-key-list`

Get a repository public key — read (GET /repos/{owner}/{repo}/agents/secrets/public-key)

```sh
gthb api repos-agents-secrets-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-agents-secrets-public-key-list --owner <value> --repo <value>`

### `gthb api repos-agents-secrets-get`

Get a repository secret — read (GET /repos/{owner}/{repo}/agents/secrets/{secret_name})

```sh
gthb api repos-agents-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api repos-agents-secrets-get --owner <value> --repo <value> --secret-name <value>`

### `gthb api repos-assignees-list`

List assignees — read (GET /repos/{owner}/{repo}/assignees)

```sh
gthb api repos-assignees-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-assignees-list --owner <value> --repo <value>`

### `gthb api repos-assignees-get`

Check if a user can be assigned — read (GET /repos/{owner}/{repo}/assignees/{assignee})

```sh
gthb api repos-assignees-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--assignee <value>` | assignee. |

**Example:** `gthb personal api repos-assignees-get --owner <value> --repo <value> --assignee <value>`

### `gthb api repos-attestations-get`

List attestations — read (GET /repos/{owner}/{repo}/attestations/{subject_digest})

```sh
gthb api repos-attestations-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--subject-digest <value>` | The parameter should be set to the attestation's subject's SHA256 digest, in the form `sha256:HEX_DIGEST`. |
| `--predicate-type <value>` | Optional filter for fetching attestations with a given predicate type. |

**Example:** `gthb personal api repos-attestations-get --owner <value> --repo <value> --subject-digest <value>`

### `gthb api repos-autolinks-list`

Get all autolinks of a repository — read (GET /repos/{owner}/{repo}/autolinks)

```sh
gthb api repos-autolinks-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-autolinks-list --owner <value> --repo <value>`

### `gthb api repos-autolinks-get`

Get an autolink reference of a repository — read (GET /repos/{owner}/{repo}/autolinks/{autolink_id})

```sh
gthb api repos-autolinks-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--autolink-id <value>` | The unique identifier of the autolink. |

**Example:** `gthb personal api repos-autolinks-get --owner <value> --repo <value> --autolink-id <value>`

### `gthb api repos-automated-security-fixes-list`

Check if Dependabot security updates are enabled for a repository — read (GET /repos/{owner}/{repo}/automated-security-fixes)

```sh
gthb api repos-automated-security-fixes-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-automated-security-fixes-list --owner <value> --repo <value>`

### `gthb api repos-branches-list`

List branches — read (GET /repos/{owner}/{repo}/branches)

```sh
gthb api repos-branches-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--protected <value>` | Setting to `true` returns only branches protected by branch protections or rulesets. When set to `false`, only unprotected branches are returned. Omitting this parameter returns all branches. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-branches-list --owner <value> --repo <value>`

### `gthb api repos-branches-get`

Get a branch — read (GET /repos/{owner}/{repo}/branches/{branch})

```sh
gthb api repos-branches-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-get --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-list`

Get branch protection — read (GET /repos/{owner}/{repo}/branches/{branch}/protection)

```sh
gthb api repos-branches-protection-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-enforce-admins-list`

Get admin branch protection — read (GET /repos/{owner}/{repo}/branches/{branch}/protection/enforce_admins)

```sh
gthb api repos-branches-protection-enforce-admins-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-enforce-admins-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-required-pull-request-reviews-list`

Get pull request review protection — read (GET /repos/{owner}/{repo}/branches/{branch}/protection/required_pull_request_reviews)

```sh
gthb api repos-branches-protection-required-pull-request-reviews-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-required-pull-request-reviews-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-required-signatures-list`

Get commit signature protection — read (GET /repos/{owner}/{repo}/branches/{branch}/protection/required_signatures)

```sh
gthb api repos-branches-protection-required-signatures-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-required-signatures-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-required-status-checks-list`

Get status checks protection — read (GET /repos/{owner}/{repo}/branches/{branch}/protection/required_status_checks)

```sh
gthb api repos-branches-protection-required-status-checks-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-required-status-checks-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-required-status-checks-contexts-list`

Get all status check contexts — read (GET /repos/{owner}/{repo}/branches/{branch}/protection/required_status_checks/contexts)

```sh
gthb api repos-branches-protection-required-status-checks-contexts-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-required-status-checks-contexts-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-restrictions-list`

Get access restrictions — read (GET /repos/{owner}/{repo}/branches/{branch}/protection/restrictions)

```sh
gthb api repos-branches-protection-restrictions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-restrictions-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-restrictions-apps-list`

Get apps with access to the protected branch — read (GET /repos/{owner}/{repo}/branches/{branch}/protection/restrictions/apps)

```sh
gthb api repos-branches-protection-restrictions-apps-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-restrictions-apps-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-restrictions-teams-list`

Get teams with access to the protected branch — read (GET /repos/{owner}/{repo}/branches/{branch}/protection/restrictions/teams)

```sh
gthb api repos-branches-protection-restrictions-teams-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-restrictions-teams-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-branches-protection-restrictions-users-list`

Get users with access to the protected branch — read (GET /repos/{owner}/{repo}/branches/{branch}/protection/restrictions/users)

```sh
gthb api repos-branches-protection-restrictions-users-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |

**Example:** `gthb personal api repos-branches-protection-restrictions-users-list --owner <value> --repo <value> --branch <value>`

### `gthb api repos-check-runs-get`

Get a check run — read (GET /repos/{owner}/{repo}/check-runs/{check_run_id})

```sh
gthb api repos-check-runs-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--check-run-id <value>` | The unique identifier of the check run. |

**Example:** `gthb personal api repos-check-runs-get --owner <value> --repo <value> --check-run-id <value>`

### `gthb api repos-check-suites-get`

Get a check suite — read (GET /repos/{owner}/{repo}/check-suites/{check_suite_id})

```sh
gthb api repos-check-suites-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--check-suite-id <value>` | The unique identifier of the check suite. |

**Example:** `gthb personal api repos-check-suites-get --owner <value> --repo <value> --check-suite-id <value>`

### `gthb api repos-check-suites-check-runs-list`

List check runs in a check suite — read (GET /repos/{owner}/{repo}/check-suites/{check_suite_id}/check-runs)

```sh
gthb api repos-check-suites-check-runs-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--check-suite-id <value>` | The unique identifier of the check suite. |
| `--check-name <value>` | Returns check runs with the specified `name`. |
| `--status <value>` | Returns check runs with the specified `status`. |
| `--filter <value>` | Filters check runs by their `completed_at` timestamp. `latest` returns the most recent check runs. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-check-suites-check-runs-list --owner <value> --repo <value> --check-suite-id <value>`

### `gthb api repos-code-quality-findings-list`

List code quality findings for a repository — read (GET /repos/{owner}/{repo}/code-quality/findings)

```sh
gthb api repos-code-quality-findings-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--direction <value>` | The direction to sort the results by. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--state <value>` | If specified, only code quality findings with this state will be returned. |

**Example:** `gthb personal api repos-code-quality-findings-list --owner <value> --repo <value>`

### `gthb api repos-code-quality-findings-get`

Get a code quality finding — read (GET /repos/{owner}/{repo}/code-quality/findings/{finding_number})

```sh
gthb api repos-code-quality-findings-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--finding-number <value>` | The number that identifies a finding. |

**Example:** `gthb personal api repos-code-quality-findings-get --owner <value> --repo <value> --finding-number <value>`

### `gthb api repos-code-quality-setup-list`

Get a code quality setup configuration — read (GET /repos/{owner}/{repo}/code-quality/setup)

```sh
gthb api repos-code-quality-setup-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-code-quality-setup-list --owner <value> --repo <value>`

### `gthb api repos-code-scanning-ai-scan-list`

Get AI Scan enablement for a repository — read (GET /repos/{owner}/{repo}/code-scanning/ai-scan)

```sh
gthb api repos-code-scanning-ai-scan-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-code-scanning-ai-scan-list --owner <value> --repo <value>`

### `gthb api repos-code-scanning-alerts-list`

List code scanning alerts for a repository — read (GET /repos/{owner}/{repo}/code-scanning/alerts)

```sh
gthb api repos-code-scanning-alerts-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--tool-name <value>` | The name of a code scanning tool. Only results by this tool will be listed. You can specify the tool by using either `tool_name` or `tool_guid`, but not both. |
| `--tool-guid <value>` | The GUID of a code scanning tool. Only results by this tool will be listed. Note that some code scanning tools may not include a GUID in their analysis data. You can specify the tool by using either `tool_guid` or `tool_name`, but not both. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--ref <value>` | The Git reference for the results you want to list. The `ref` for a branch can be formatted either as `refs/heads/<branch name>` or simply `<branch name>`. To reference a pull request use `refs/pull/<number>/merge`. |
| `--pr <value>` | The number of the pull request for the results you want to list. |
| `--direction <value>` | The direction to sort the results by. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--sort <value>` | The property by which to sort the results. |
| `--state <value>` | If specified, only code scanning alerts with this state will be returned. |
| `--severity <value>` | If specified, only code scanning alerts with this severity will be returned. |
| `--assignees <value>` | Filter alerts by assignees. Provide a comma-separated list of user handles (e.g., `octocat` or `octocat,hubot`). |

**Example:** `gthb personal api repos-code-scanning-alerts-list --owner <value> --repo <value>`

### `gthb api repos-code-scanning-alerts-get`

Get a code scanning alert — read (GET /repos/{owner}/{repo}/code-scanning/alerts/{alert_number})

```sh
gthb api repos-code-scanning-alerts-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--alert-number <value>` | The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation. |

**Example:** `gthb personal api repos-code-scanning-alerts-get --owner <value> --repo <value> --alert-number <value>`

### `gthb api repos-code-scanning-alerts-autofix-list`

Get the status of an autofix for a code scanning alert — read (GET /repos/{owner}/{repo}/code-scanning/alerts/{alert_number}/autofix)

```sh
gthb api repos-code-scanning-alerts-autofix-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--alert-number <value>` | The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation. |

**Example:** `gthb personal api repos-code-scanning-alerts-autofix-list --owner <value> --repo <value> --alert-number <value>`

### `gthb api repos-code-scanning-alerts-instances-list`

List instances of a code scanning alert — read (GET /repos/{owner}/{repo}/code-scanning/alerts/{alert_number}/instances)

```sh
gthb api repos-code-scanning-alerts-instances-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--alert-number <value>` | The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--ref <value>` | The Git reference for the results you want to list. The `ref` for a branch can be formatted either as `refs/heads/<branch name>` or simply `<branch name>`. To reference a pull request use `refs/pull/<number>/merge`. |
| `--pr <value>` | The number of the pull request for the results you want to list. |

**Example:** `gthb personal api repos-code-scanning-alerts-instances-list --owner <value> --repo <value> --alert-number <value>`

### `gthb api repos-code-scanning-analyses-list`

List code scanning analyses for a repository — read (GET /repos/{owner}/{repo}/code-scanning/analyses)

```sh
gthb api repos-code-scanning-analyses-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--tool-name <value>` | The name of a code scanning tool. Only results by this tool will be listed. You can specify the tool by using either `tool_name` or `tool_guid`, but not both. |
| `--tool-guid <value>` | The GUID of a code scanning tool. Only results by this tool will be listed. Note that some code scanning tools may not include a GUID in their analysis data. You can specify the tool by using either `tool_guid` or `tool_name`, but not both. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--pr <value>` | The number of the pull request for the results you want to list. |
| `--ref <value>` | The Git reference for the analyses you want to list. The `ref` for a branch can be formatted either as `refs/heads/<branch name>` or simply `<branch name>`. To reference a pull request use `refs/pull/<number>/merge`. |
| `--sarif-id <value>` | Filter analyses belonging to the same SARIF upload. |
| `--direction <value>` | The direction to sort the results by. |
| `--sort <value>` | The property by which to sort the results. |

**Example:** `gthb personal api repos-code-scanning-analyses-list --owner <value> --repo <value>`

### `gthb api repos-code-scanning-analyses-get`

Get a code scanning analysis for a repository — read (GET /repos/{owner}/{repo}/code-scanning/analyses/{analysis_id})

```sh
gthb api repos-code-scanning-analyses-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--analysis-id <value>` | The ID of the analysis, as returned from the `GET /repos/{owner}/{repo}/code-scanning/analyses` operation. |

**Example:** `gthb personal api repos-code-scanning-analyses-get --owner <value> --repo <value> --analysis-id <value>`

### `gthb api repos-code-scanning-codeql-databases-list`

List CodeQL databases for a repository — read (GET /repos/{owner}/{repo}/code-scanning/codeql/databases)

```sh
gthb api repos-code-scanning-codeql-databases-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-code-scanning-codeql-databases-list --owner <value> --repo <value>`

### `gthb api repos-code-scanning-codeql-databases-get`

Get a CodeQL database for a repository — read (GET /repos/{owner}/{repo}/code-scanning/codeql/databases/{language})

```sh
gthb api repos-code-scanning-codeql-databases-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--language <value>` | The language of the CodeQL database. |

**Example:** `gthb personal api repos-code-scanning-codeql-databases-get --owner <value> --repo <value> --language <value>`

### `gthb api repos-code-scanning-codeql-variant-analyses-get`

Get the summary of a CodeQL variant analysis — read (GET /repos/{owner}/{repo}/code-scanning/codeql/variant-analyses/{codeql_variant_analysis_id})

```sh
gthb api repos-code-scanning-codeql-variant-analyses-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--codeql-variant-analysis-id <value>` | The unique identifier of the variant analysis. |

**Example:** `gthb personal api repos-code-scanning-codeql-variant-analyses-get --owner <value> --repo <value> --codeql-variant-analysis-id <value>`

### `gthb api repos-code-scanning-codeql-variant-analyses-repos-get`

Get the analysis status of a repository in a CodeQL variant analysis — read (GET /repos/{owner}/{repo}/code-scanning/codeql/variant-analyses/{codeql_variant_analysis_id}/repos/{repo_owner}/{repo_name})

```sh
gthb api repos-code-scanning-codeql-variant-analyses-repos-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the controller repository. |
| `--codeql-variant-analysis-id <value>` | The ID of the variant analysis. |
| `--repo-owner <value>` | The account owner of the variant analysis repository. The name is not case sensitive. |
| `--repo-name <value>` | The name of the variant analysis repository. |

**Example:** `gthb personal api repos-code-scanning-codeql-variant-analyses-repos-get --owner <value> --repo <value> --codeql-variant-analysis-id <value> --repo-owner <value> --repo-name <value>`

### `gthb api repos-code-scanning-default-setup-list`

Get a code scanning default setup configuration — read (GET /repos/{owner}/{repo}/code-scanning/default-setup)

```sh
gthb api repos-code-scanning-default-setup-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-code-scanning-default-setup-list --owner <value> --repo <value>`

### `gthb api repos-code-scanning-sarifs-get`

Get information about a SARIF upload — read (GET /repos/{owner}/{repo}/code-scanning/sarifs/{sarif_id})

```sh
gthb api repos-code-scanning-sarifs-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--sarif-id <value>` | The SARIF ID obtained after uploading. |

**Example:** `gthb personal api repos-code-scanning-sarifs-get --owner <value> --repo <value> --sarif-id <value>`

### `gthb api repos-code-security-configuration-list`

Get the code security configuration associated with a repository — read (GET /repos/{owner}/{repo}/code-security-configuration)

```sh
gthb api repos-code-security-configuration-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-code-security-configuration-list --owner <value> --repo <value>`

### `gthb api repos-codespaces-list`

List codespaces in a repository for the authenticated user — read (GET /repos/{owner}/{repo}/codespaces)

```sh
gthb api repos-codespaces-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-codespaces-list --owner <value> --repo <value>`

### `gthb api repos-codespaces-devcontainers-list`

List devcontainer configurations in a repository for the authenticated user — read (GET /repos/{owner}/{repo}/codespaces/devcontainers)

```sh
gthb api repos-codespaces-devcontainers-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-codespaces-devcontainers-list --owner <value> --repo <value>`

### `gthb api repos-codespaces-machines-list`

List available machine types for a repository — read (GET /repos/{owner}/{repo}/codespaces/machines)

```sh
gthb api repos-codespaces-machines-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--location <value>` | The location to check for available machines. Assigned by IP if not provided. |
| `--client-ip <value>` | IP for location auto-detection when proxying a request. |
| `--ref <value>` | The branch or commit to check for prebuild availability and devcontainer restrictions. |

**Example:** `gthb personal api repos-codespaces-machines-list --owner <value> --repo <value>`

### `gthb api repos-codespaces-new-list`

Get default attributes for a codespace — read (GET /repos/{owner}/{repo}/codespaces/new)

```sh
gthb api repos-codespaces-new-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ref <value>` | The branch or commit to check for a default devcontainer path. If not specified, the default branch will be checked. |
| `--client-ip <value>` | An alternative IP for default location auto-detection, such as when proxying a request. |

**Example:** `gthb personal api repos-codespaces-new-list --owner <value> --repo <value>`

### `gthb api repos-codespaces-permissions-check-list`

Check if permissions defined by a devcontainer have been accepted by the authenticated user — read (GET /repos/{owner}/{repo}/codespaces/permissions_check)

```sh
gthb api repos-codespaces-permissions-check-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ref <value>` | The git reference that points to the location of the devcontainer configuration to use for the permission check. The value of `ref` will typically be a branch name (`heads/BRANCH_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation. |
| `--devcontainer-path <value>` | Path to the devcontainer.json configuration to use for the permission check. |

**Example:** `gthb personal api repos-codespaces-permissions-check-list --owner <value> --repo <value> --ref <value> --devcontainer-path <value>`

### `gthb api repos-codespaces-secrets-list`

List repository secrets — read (GET /repos/{owner}/{repo}/codespaces/secrets)

```sh
gthb api repos-codespaces-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-codespaces-secrets-list --owner <value> --repo <value>`

### `gthb api repos-codespaces-secrets-public-key-list`

Get a repository public key — read (GET /repos/{owner}/{repo}/codespaces/secrets/public-key)

```sh
gthb api repos-codespaces-secrets-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-codespaces-secrets-public-key-list --owner <value> --repo <value>`

### `gthb api repos-codespaces-secrets-get`

Get a repository secret — read (GET /repos/{owner}/{repo}/codespaces/secrets/{secret_name})

```sh
gthb api repos-codespaces-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api repos-codespaces-secrets-get --owner <value> --repo <value> --secret-name <value>`

### `gthb api repos-collaborators-list`

List repository collaborators — read (GET /repos/{owner}/{repo}/collaborators)

```sh
gthb api repos-collaborators-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--affiliation <value>` | Filter collaborators returned by their affiliation. `outside` means all outside collaborators of an organization-owned repository. `direct` means all collaborators with permissions to an organization-owned repository, regardless of organization membership status. `all` means all collaborators the authenticated user can see. |
| `--permission <value>` | Filter collaborators by the permissions they have on the repository. If not specified, all collaborators will be returned. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-collaborators-list --owner <value> --repo <value>`

### `gthb api repos-collaborators-get`

Check if a user is a repository collaborator — read (GET /repos/{owner}/{repo}/collaborators/{username})

```sh
gthb api repos-collaborators-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api repos-collaborators-get --owner <value> --repo <value> --username <value>`

### `gthb api repos-collaborators-permission-list`

Get repository permissions for a user — read (GET /repos/{owner}/{repo}/collaborators/{username}/permission)

```sh
gthb api repos-collaborators-permission-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api repos-collaborators-permission-list --owner <value> --repo <value> --username <value>`

### `gthb api repos-comments-list`

List commit comments for a repository — read (GET /repos/{owner}/{repo}/comments)

```sh
gthb api repos-comments-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-comments-list --owner <value> --repo <value>`

### `gthb api repos-comments-get`

Get a commit comment — read (GET /repos/{owner}/{repo}/comments/{comment_id})

```sh
gthb api repos-comments-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--comment-id <value>` | The unique identifier of the comment. |

**Example:** `gthb personal api repos-comments-get --owner <value> --repo <value> --comment-id <value>`

### `gthb api repos-comments-reactions-list`

List reactions for a commit comment — read (GET /repos/{owner}/{repo}/comments/{comment_id}/reactions)

```sh
gthb api repos-comments-reactions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--comment-id <value>` | The unique identifier of the comment. |
| `--content <value>` | Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to a commit comment. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-comments-reactions-list --owner <value> --repo <value> --comment-id <value>`

### `gthb api repos-commits-list`

List commits — read (GET /repos/{owner}/{repo}/commits)

```sh
gthb api repos-commits-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--sha <value>` | SHA or branch to start listing commits from. Default: the repository’s default branch (usually `main`). |
| `--path <value>` | Only commits containing this file path will be returned. |
| `--author <value>` | GitHub username or email address to use to filter by commit author. |
| `--committer <value>` | GitHub username or email address to use to filter by commit committer. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. Due to limitations of Git, timestamps must be between 1970-01-01 and 2099-12-31 (inclusive) or unexpected results may be returned. |
| `--until <value>` | Only commits before this date will be returned. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. Due to limitations of Git, timestamps must be between 1970-01-01 and 2099-12-31 (inclusive) or unexpected results may be returned. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-commits-list --owner <value> --repo <value>`

### `gthb api repos-commits-branches-where-head-list`

List branches for HEAD commit — read (GET /repos/{owner}/{repo}/commits/{commit_sha}/branches-where-head)

```sh
gthb api repos-commits-branches-where-head-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--commit-sha <value>` | The SHA of the commit. |

**Example:** `gthb personal api repos-commits-branches-where-head-list --owner <value> --repo <value> --commit-sha <value>`

### `gthb api repos-commits-comments-list`

List commit comments — read (GET /repos/{owner}/{repo}/commits/{commit_sha}/comments)

```sh
gthb api repos-commits-comments-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--commit-sha <value>` | The SHA of the commit. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-commits-comments-list --owner <value> --repo <value> --commit-sha <value>`

### `gthb api repos-commits-pulls-list`

List pull requests associated with a commit — read (GET /repos/{owner}/{repo}/commits/{commit_sha}/pulls)

```sh
gthb api repos-commits-pulls-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--commit-sha <value>` | The SHA of the commit. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-commits-pulls-list --owner <value> --repo <value> --commit-sha <value>`

### `gthb api repos-commits-get`

Get a commit — read (GET /repos/{owner}/{repo}/commits/{ref})

```sh
gthb api repos-commits-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--ref <value>` | The commit reference. Can be a commit SHA, branch name (`heads/BRANCH_NAME`), or tag name (`tags/TAG_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation. |

**Example:** `gthb personal api repos-commits-get --owner <value> --repo <value> --ref <value>`

### `gthb api repos-commits-check-runs-list`

List check runs for a Git reference — read (GET /repos/{owner}/{repo}/commits/{ref}/check-runs)

```sh
gthb api repos-commits-check-runs-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ref <value>` | The commit reference. Can be a commit SHA, branch name (`heads/BRANCH_NAME`), or tag name (`tags/TAG_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation. |
| `--check-name <value>` | Returns check runs with the specified `name`. |
| `--status <value>` | Returns check runs with the specified `status`. |
| `--filter <value>` | Filters check runs by their `completed_at` timestamp. `latest` returns the most recent check runs. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--app-id <value>` | app_id. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-commits-check-runs-list --owner <value> --repo <value> --ref <value>`

### `gthb api repos-commits-check-suites-list`

List check suites for a Git reference — read (GET /repos/{owner}/{repo}/commits/{ref}/check-suites)

```sh
gthb api repos-commits-check-suites-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ref <value>` | The commit reference. Can be a commit SHA, branch name (`heads/BRANCH_NAME`), or tag name (`tags/TAG_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation. |
| `--app-id <value>` | Filters check suites by GitHub App `id`. |
| `--check-name <value>` | Returns check runs with the specified `name`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-commits-check-suites-list --owner <value> --repo <value> --ref <value>`

### `gthb api repos-commits-status-list`

Get the combined status for a specific reference — read (GET /repos/{owner}/{repo}/commits/{ref}/status)

```sh
gthb api repos-commits-status-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ref <value>` | The commit reference. Can be a commit SHA, branch name (`heads/BRANCH_NAME`), or tag name (`tags/TAG_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-commits-status-list --owner <value> --repo <value> --ref <value>`

### `gthb api repos-commits-statuses-list`

List commit statuses for a reference — read (GET /repos/{owner}/{repo}/commits/{ref}/statuses)

```sh
gthb api repos-commits-statuses-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ref <value>` | The commit reference. Can be a commit SHA, branch name (`heads/BRANCH_NAME`), or tag name (`tags/TAG_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-commits-statuses-list --owner <value> --repo <value> --ref <value>`

### `gthb api repos-community-profile-list`

Get community profile metrics — read (GET /repos/{owner}/{repo}/community/profile)

```sh
gthb api repos-community-profile-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-community-profile-list --owner <value> --repo <value>`

### `gthb api repos-compare-get`

Compare two commits — read (GET /repos/{owner}/{repo}/compare/{basehead})

```sh
gthb api repos-compare-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--basehead <value>` | The base branch and head branch to compare. This parameter expects the format `BASE...HEAD`. Both must be branch names in `repo`. To compare with a branch that exists in a different repository in the same network as `repo`, the `basehead` parameter expects the format `USERNAME:BASE...USERNAME:HEAD`. |

**Example:** `gthb personal api repos-compare-get --owner <value> --repo <value> --basehead <value>`

### `gthb api repos-contributors-list`

List repository contributors — read (GET /repos/{owner}/{repo}/contributors)

```sh
gthb api repos-contributors-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--anon <value>` | Set to `1` or `true` to include anonymous contributors in results. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-contributors-list --owner <value> --repo <value>`

### `gthb api repos-copilot-cloud-agent-configuration-list`

Get Copilot cloud agent configuration for a repository — read (GET /repos/{owner}/{repo}/copilot/cloud-agent/configuration)

```sh
gthb api repos-copilot-cloud-agent-configuration-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-copilot-cloud-agent-configuration-list --owner <value> --repo <value>`

### `gthb api repos-copilot-code-review-settings-list`

Get Copilot code review settings for a repository — read (GET /repos/{owner}/{repo}/copilot/code-review/settings)

```sh
gthb api repos-copilot-code-review-settings-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-copilot-code-review-settings-list --owner <value> --repo <value>`

### `gthb api repos-dependabot-alerts-list`

List Dependabot alerts for a repository — read (GET /repos/{owner}/{repo}/dependabot/alerts)

```sh
gthb api repos-dependabot-alerts-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--classification <value>` | A comma-separated list of vulnerability classifications. If specified, only alerts for vulnerabilities with these classifications will be returned. |
| `--state <value>` | A comma-separated list of states. If specified, only alerts with these states will be returned. |
| `--severity <value>` | A comma-separated list of severities. If specified, only alerts with these severities will be returned. |
| `--ecosystem <value>` | A comma-separated list of ecosystems. If specified, only alerts for these ecosystems will be returned. |
| `--package <value>` | A comma-separated list of package names. If specified, only alerts for these packages will be returned. |
| `--manifest <value>` | A comma-separated list of full manifest paths. If specified, only alerts for these manifests will be returned. |
| `--epss-percentage <value>` | CVE Exploit Prediction Scoring System (EPSS) percentage. Can be specified as:. |
| `--has <value>` | Filters the list of alerts based on whether the alert has the given value. If specified, only alerts meeting this criterion will be returned. |
| `--assignee <value>` | Filter alerts by assignees. |
| `--scope <value>` | The scope of the vulnerable dependency. If specified, only alerts with this scope will be returned. |
| `--relationship <value>` | A comma-separated list of relationships of the vulnerable dependency to your project. If specified, only alerts with these relationships will be returned. |
| `--sort <value>` | The property by which to sort the results. |
| `--direction <value>` | The direction to sort the results by. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-dependabot-alerts-list --owner <value> --repo <value>`

### `gthb api repos-dependabot-alerts-get`

Get a Dependabot alert — read (GET /repos/{owner}/{repo}/dependabot/alerts/{alert_number})

```sh
gthb api repos-dependabot-alerts-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--alert-number <value>` | The number that identifies a Dependabot alert in its repository. |

**Example:** `gthb personal api repos-dependabot-alerts-get --owner <value> --repo <value> --alert-number <value>`

### `gthb api repos-dependabot-runner-settings-list`

Get repository Dependabot runner settings — read (GET /repos/{owner}/{repo}/dependabot/runner-settings)

```sh
gthb api repos-dependabot-runner-settings-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-dependabot-runner-settings-list --owner <value> --repo <value>`

### `gthb api repos-dependabot-secrets-list`

List repository secrets — read (GET /repos/{owner}/{repo}/dependabot/secrets)

```sh
gthb api repos-dependabot-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-dependabot-secrets-list --owner <value> --repo <value>`

### `gthb api repos-dependabot-secrets-public-key-list`

Get a repository public key — read (GET /repos/{owner}/{repo}/dependabot/secrets/public-key)

```sh
gthb api repos-dependabot-secrets-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-dependabot-secrets-public-key-list --owner <value> --repo <value>`

### `gthb api repos-dependabot-secrets-get`

Get a repository secret — read (GET /repos/{owner}/{repo}/dependabot/secrets/{secret_name})

```sh
gthb api repos-dependabot-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api repos-dependabot-secrets-get --owner <value> --repo <value> --secret-name <value>`

### `gthb api repos-dependency-graph-compare-get`

Get a diff of the dependencies between commits — read (GET /repos/{owner}/{repo}/dependency-graph/compare/{basehead})

```sh
gthb api repos-dependency-graph-compare-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--basehead <value>` | The base and head Git revisions to compare. The Git revisions will be resolved to commit SHAs. Named revisions will be resolved to their corresponding HEAD commits, and an appropriate merge base will be determined. This parameter expects the format `{base}...{head}`. |
| `--name <value>` | The full path, relative to the repository root, of the dependency manifest file. |

**Example:** `gthb personal api repos-dependency-graph-compare-get --owner <value> --repo <value> --basehead <value>`

### `gthb api repos-dependency-graph-sbom-list`

Export a software bill of materials (SBOM) for a repository. — read (GET /repos/{owner}/{repo}/dependency-graph/sbom)

```sh
gthb api repos-dependency-graph-sbom-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-dependency-graph-sbom-list --owner <value> --repo <value>`

### `gthb api repos-dependency-graph-sbom-generate-report-list`

Request generation of a software bill of materials (SBOM) for a repository. — read (GET /repos/{owner}/{repo}/dependency-graph/sbom/generate-report)

```sh
gthb api repos-dependency-graph-sbom-generate-report-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-dependency-graph-sbom-generate-report-list --owner <value> --repo <value>`

### `gthb api repos-deployments-list`

List deployments — read (GET /repos/{owner}/{repo}/deployments)

```sh
gthb api repos-deployments-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--sha <value>` | The SHA recorded at creation time. |
| `--ref <value>` | The name of the ref. This can be a branch, tag, or SHA. |
| `--task <value>` | The name of the task for the deployment (e.g., `deploy` or `deploy:migrations`). |
| `--environment <value>` | The name of the environment that was deployed to (e.g., `staging` or `production`). |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-deployments-list --owner <value> --repo <value>`

### `gthb api repos-deployments-get`

Get a deployment — read (GET /repos/{owner}/{repo}/deployments/{deployment_id})

```sh
gthb api repos-deployments-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--deployment-id <value>` | deployment_id parameter. |

**Example:** `gthb personal api repos-deployments-get --owner <value> --repo <value> --deployment-id <value>`

### `gthb api repos-deployments-statuses-list`

List deployment statuses — read (GET /repos/{owner}/{repo}/deployments/{deployment_id}/statuses)

```sh
gthb api repos-deployments-statuses-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--deployment-id <value>` | deployment_id parameter. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-deployments-statuses-list --owner <value> --repo <value> --deployment-id <value>`

### `gthb api repos-deployments-statuses-get`

Get a deployment status — read (GET /repos/{owner}/{repo}/deployments/{deployment_id}/statuses/{status_id})

```sh
gthb api repos-deployments-statuses-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--deployment-id <value>` | deployment_id parameter. |
| `--status-id <value>` | status_id. |

**Example:** `gthb personal api repos-deployments-statuses-get --owner <value> --repo <value> --deployment-id <value> --status-id <value>`

### `gthb api repos-environments-list`

List environments — read (GET /repos/{owner}/{repo}/environments)

```sh
gthb api repos-environments-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-environments-list --owner <value> --repo <value>`

### `gthb api repos-environments-get`

Get an environment — read (GET /repos/{owner}/{repo}/environments/{environment_name})

```sh
gthb api repos-environments-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--environment-name <value>` | The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`. |

**Example:** `gthb personal api repos-environments-get --owner <value> --repo <value> --environment-name <value>`

### `gthb api repos-environments-deployment-branch-policies-list`

List deployment branch policies — read (GET /repos/{owner}/{repo}/environments/{environment_name}/deployment-branch-policies)

```sh
gthb api repos-environments-deployment-branch-policies-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--environment-name <value>` | The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-environments-deployment-branch-policies-list --owner <value> --repo <value> --environment-name <value>`

### `gthb api repos-environments-deployment-branch-policies-get`

Get a deployment branch policy — read (GET /repos/{owner}/{repo}/environments/{environment_name}/deployment-branch-policies/{branch_policy_id})

```sh
gthb api repos-environments-deployment-branch-policies-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--environment-name <value>` | The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`. |
| `--branch-policy-id <value>` | The unique identifier of the branch policy. |

**Example:** `gthb personal api repos-environments-deployment-branch-policies-get --owner <value> --repo <value> --environment-name <value> --branch-policy-id <value>`

### `gthb api repos-environments-deployment-protection-rules-list`

Get all deployment protection rules for an environment — read (GET /repos/{owner}/{repo}/environments/{environment_name}/deployment_protection_rules)

```sh
gthb api repos-environments-deployment-protection-rules-list [options]
```

| Option | What it does |
|---|---|
| `--environment-name <value>` | The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |

**Example:** `gthb personal api repos-environments-deployment-protection-rules-list --environment-name <value> --repo <value> --owner <value>`

### `gthb api repos-environments-deployment-protection-rules-apps-list`

List custom deployment rule integrations available for an environment — read (GET /repos/{owner}/{repo}/environments/{environment_name}/deployment_protection_rules/apps)

```sh
gthb api repos-environments-deployment-protection-rules-apps-list [options]
```

| Option | What it does |
|---|---|
| `--environment-name <value>` | The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-environments-deployment-protection-rules-apps-list --environment-name <value> --repo <value> --owner <value>`

### `gthb api repos-environments-deployment-protection-rules-get`

Get a custom deployment protection rule — read (GET /repos/{owner}/{repo}/environments/{environment_name}/deployment_protection_rules/{protection_rule_id})

```sh
gthb api repos-environments-deployment-protection-rules-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--environment-name <value>` | The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`. |
| `--protection-rule-id <value>` | The unique identifier of the protection rule. |

**Example:** `gthb personal api repos-environments-deployment-protection-rules-get --owner <value> --repo <value> --environment-name <value> --protection-rule-id <value>`

### `gthb api repos-environments-secrets-list`

List environment secrets — read (GET /repos/{owner}/{repo}/environments/{environment_name}/secrets)

```sh
gthb api repos-environments-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--environment-name <value>` | The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-environments-secrets-list --owner <value> --repo <value> --environment-name <value>`

### `gthb api repos-environments-secrets-public-key-list`

Get an environment public key — read (GET /repos/{owner}/{repo}/environments/{environment_name}/secrets/public-key)

```sh
gthb api repos-environments-secrets-public-key-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--environment-name <value>` | The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`. |

**Example:** `gthb personal api repos-environments-secrets-public-key-list --owner <value> --repo <value> --environment-name <value>`

### `gthb api repos-environments-secrets-get`

Get an environment secret — read (GET /repos/{owner}/{repo}/environments/{environment_name}/secrets/{secret_name})

```sh
gthb api repos-environments-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--environment-name <value>` | The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`. |
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api repos-environments-secrets-get --owner <value> --repo <value> --environment-name <value> --secret-name <value>`

### `gthb api repos-events-list`

List repository events — read (GET /repos/{owner}/{repo}/events)

```sh
gthb api repos-events-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-events-list --owner <value> --repo <value>`

### `gthb api repos-forks-list`

List forks — read (GET /repos/{owner}/{repo}/forks)

```sh
gthb api repos-forks-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--sort <value>` | The sort order. `stargazers` will sort by star count. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-forks-list --owner <value> --repo <value>`

### `gthb api repos-hash-algorithm-list`

Get the hash algorithm for a repository — read (GET /repos/{owner}/{repo}/hash-algorithm)

```sh
gthb api repos-hash-algorithm-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-hash-algorithm-list --owner <value> --repo <value>`

### `gthb api repos-immutable-releases-list`

Check if immutable releases are enabled for a repository — read (GET /repos/{owner}/{repo}/immutable-releases)

```sh
gthb api repos-immutable-releases-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-immutable-releases-list --owner <value> --repo <value>`

### `gthb api repos-import-list`

Get an import status — read (GET /repos/{owner}/{repo}/import)

```sh
gthb api repos-import-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-import-list --owner <value> --repo <value>`

### `gthb api repos-import-authors-list`

Get commit authors — read (GET /repos/{owner}/{repo}/import/authors)

```sh
gthb api repos-import-authors-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--since <value>` | A user ID. Only return users with an ID greater than this ID. |

**Example:** `gthb personal api repos-import-authors-list --owner <value> --repo <value>`

### `gthb api repos-import-large-files-list`

Get large files — read (GET /repos/{owner}/{repo}/import/large_files)

```sh
gthb api repos-import-large-files-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-import-large-files-list --owner <value> --repo <value>`

### `gthb api repos-installation-list`

Get a repository installation for the authenticated app — read (GET /repos/{owner}/{repo}/installation)

```sh
gthb api repos-installation-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-installation-list --owner <value> --repo <value>`

### `gthb api repos-interaction-limits-list`

Get interaction restrictions for a repository — read (GET /repos/{owner}/{repo}/interaction-limits)

```sh
gthb api repos-interaction-limits-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-interaction-limits-list --owner <value> --repo <value>`

### `gthb api repos-interaction-limits-pulls-bypass-list-list`

Get pull request creation cap bypass list for a repository — read (GET /repos/{owner}/{repo}/interaction-limits/pulls/bypass-list)

```sh
gthb api repos-interaction-limits-pulls-bypass-list-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-interaction-limits-pulls-bypass-list-list --owner <value> --repo <value>`

### `gthb api repos-interaction-limits-pulls-creation-cap-list`

Get pull request creation cap for a repository — read (GET /repos/{owner}/{repo}/interaction-limits/pulls/creation-cap)

```sh
gthb api repos-interaction-limits-pulls-creation-cap-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-interaction-limits-pulls-creation-cap-list --owner <value> --repo <value>`

### `gthb api repos-invitations-list`

List repository invitations — read (GET /repos/{owner}/{repo}/invitations)

```sh
gthb api repos-invitations-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-invitations-list --owner <value> --repo <value>`

### `gthb api repos-issue-types-list`

List issue types for a repository — read (GET /repos/{owner}/{repo}/issue-types)

```sh
gthb api repos-issue-types-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-issue-types-list --owner <value> --repo <value>`

### `gthb api repos-issues-list`

List repository issues — read (GET /repos/{owner}/{repo}/issues)

```sh
gthb api repos-issues-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--milestone <value>` | If an `integer` is passed, it should refer to a milestone by its `number` field. If the string `*` is passed, issues with any milestone are accepted. If the string `none` is passed, issues without milestones are returned. |
| `--state <value>` | Indicates the state of the issues to return. |
| `--assignee <value>` | Can be the name of a user. Pass in `none` for issues with no assigned user, and `*` for issues assigned to any user. |
| `--type <value>` | Can be the name of an issue type. If the string `*` is passed, issues with any type are accepted. If the string `none` is passed, issues without type are returned. |
| `--creator <value>` | The user that created the issue. |
| `--mentioned <value>` | A user that's mentioned in the issue. |
| `--issue-field-values <value>` | A comma-separated list of issue field filters in `field_slug:value` format. |
| `--labels <value>` | A list of comma separated label names. Example: `bug,ui,@high`. |
| `--sort <value>` | What to sort results by. |
| `--direction <value>` | The direction to sort the results by. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-list --owner <value> --repo <value>`

### `gthb api repos-issues-comments-list-all`

List issue comments for a repository — read (GET /repos/{owner}/{repo}/issues/comments)

```sh
gthb api repos-issues-comments-list-all [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--sort <value>` | The property to sort the results by. |
| `--direction <value>` | Either `asc` or `desc`. Ignored without the `sort` parameter. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-comments-list-all --owner <value> --repo <value>`

### `gthb api repos-issues-comments-get`

Get an issue comment — read (GET /repos/{owner}/{repo}/issues/comments/{comment_id})

```sh
gthb api repos-issues-comments-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--comment-id <value>` | The unique identifier of the comment. |

**Example:** `gthb personal api repos-issues-comments-get --owner <value> --repo <value> --comment-id <value>`

### `gthb api repos-issues-comments-reactions-list`

List reactions for an issue comment — read (GET /repos/{owner}/{repo}/issues/comments/{comment_id}/reactions)

```sh
gthb api repos-issues-comments-reactions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--comment-id <value>` | The unique identifier of the comment. |
| `--content <value>` | Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to an issue comment. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-comments-reactions-list --owner <value> --repo <value> --comment-id <value>`

### `gthb api repos-issues-events-list-all`

List issue events for a repository — read (GET /repos/{owner}/{repo}/issues/events)

```sh
gthb api repos-issues-events-list-all [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-events-list-all --owner <value> --repo <value>`

### `gthb api repos-issues-events-get`

Get an issue event — read (GET /repos/{owner}/{repo}/issues/events/{event_id})

```sh
gthb api repos-issues-events-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--event-id <value>` | event_id. |

**Example:** `gthb personal api repos-issues-events-get --owner <value> --repo <value> --event-id <value>`

### `gthb api repos-issues-get`

Get an issue — read (GET /repos/{owner}/{repo}/issues/{issue_number})

```sh
gthb api repos-issues-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |

**Example:** `gthb personal api repos-issues-get --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-artifacts-list`

List issue artifacts — read (GET /repos/{owner}/{repo}/issues/{issue_number}/artifacts)

```sh
gthb api repos-issues-artifacts-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--type <value>` | The artifact type to return. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-artifacts-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-artifacts-get`

Get an issue artifact — read (GET /repos/{owner}/{repo}/issues/{issue_number}/artifacts/{artifact_number})

```sh
gthb api repos-issues-artifacts-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--artifact-number <value>` | The artifact number within the issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-artifacts-get --owner <value> --repo <value> --issue-number <value> --artifact-number <value>`

### `gthb api repos-issues-assignees-get`

Check if a user can be assigned to a issue — read (GET /repos/{owner}/{repo}/issues/{issue_number}/assignees/{assignee})

```sh
gthb api repos-issues-assignees-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--assignee <value>` | assignee. |

**Example:** `gthb personal api repos-issues-assignees-get --owner <value> --repo <value> --issue-number <value> --assignee <value>`

### `gthb api repos-issues-comments-list`

List issue comments — read (GET /repos/{owner}/{repo}/issues/{issue_number}/comments)

```sh
gthb api repos-issues-comments-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-comments-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-dependencies-blocked-by-list`

List dependencies an issue is blocked by — read (GET /repos/{owner}/{repo}/issues/{issue_number}/dependencies/blocked_by)

```sh
gthb api repos-issues-dependencies-blocked-by-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-dependencies-blocked-by-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-dependencies-blocking-list`

List dependencies an issue is blocking — read (GET /repos/{owner}/{repo}/issues/{issue_number}/dependencies/blocking)

```sh
gthb api repos-issues-dependencies-blocking-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-dependencies-blocking-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-events-list`

List issue events — read (GET /repos/{owner}/{repo}/issues/{issue_number}/events)

```sh
gthb api repos-issues-events-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-events-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-issue-field-values-list`

List issue field values for an issue — read (GET /repos/{owner}/{repo}/issues/{issue_number}/issue-field-values)

```sh
gthb api repos-issues-issue-field-values-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-issue-field-values-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-labels-list`

List labels for an issue — read (GET /repos/{owner}/{repo}/issues/{issue_number}/labels)

```sh
gthb api repos-issues-labels-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-labels-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-parent-list`

Get parent issue — read (GET /repos/{owner}/{repo}/issues/{issue_number}/parent)

```sh
gthb api repos-issues-parent-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |

**Example:** `gthb personal api repos-issues-parent-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-reactions-list`

List reactions for an issue — read (GET /repos/{owner}/{repo}/issues/{issue_number}/reactions)

```sh
gthb api repos-issues-reactions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--content <value>` | Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to an issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-reactions-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-relates-to-list`

List issues related to an issue — read (GET /repos/{owner}/{repo}/issues/{issue_number}/relates_to)

```sh
gthb api repos-issues-relates-to-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-relates-to-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-sub-issues-list`

List sub-issues — read (GET /repos/{owner}/{repo}/issues/{issue_number}/sub_issues)

```sh
gthb api repos-issues-sub-issues-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-sub-issues-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-suggestions-list`

List issue suggestions — read (GET /repos/{owner}/{repo}/issues/{issue_number}/suggestions)

```sh
gthb api repos-issues-suggestions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--state <value>` | Filter suggestions by their state. |
| `--action <value>` | Filter suggestions by the change they propose. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-issues-suggestions-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-issues-timeline-list`

List timeline events for an issue — read (GET /repos/{owner}/{repo}/issues/{issue_number}/timeline)

```sh
gthb api repos-issues-timeline-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--issue-number <value>` | The number that identifies the issue. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--exclude <value>` | A comma-separated list of timeline event names to exclude from the response. |

**Example:** `gthb personal api repos-issues-timeline-list --owner <value> --repo <value> --issue-number <value>`

### `gthb api repos-keys-list`

List deploy keys — read (GET /repos/{owner}/{repo}/keys)

```sh
gthb api repos-keys-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-keys-list --owner <value> --repo <value>`

### `gthb api repos-keys-get`

Get a deploy key — read (GET /repos/{owner}/{repo}/keys/{key_id})

```sh
gthb api repos-keys-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--key-id <value>` | The unique identifier of the key. |

**Example:** `gthb personal api repos-keys-get --owner <value> --repo <value> --key-id <value>`

### `gthb api repos-labels-list`

List labels for a repository — read (GET /repos/{owner}/{repo}/labels)

```sh
gthb api repos-labels-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-labels-list --owner <value> --repo <value>`

### `gthb api repos-labels-get`

Get a label — read (GET /repos/{owner}/{repo}/labels/{name})

```sh
gthb api repos-labels-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--name <value>` | name. |

**Example:** `gthb personal api repos-labels-get --owner <value> --repo <value> --name <value>`

### `gthb api repos-languages-list`

List repository languages — read (GET /repos/{owner}/{repo}/languages)

```sh
gthb api repos-languages-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-languages-list --owner <value> --repo <value>`

### `gthb api repos-milestones-list`

List milestones — read (GET /repos/{owner}/{repo}/milestones)

```sh
gthb api repos-milestones-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--state <value>` | The state of the milestone. Either `open`, `closed`, or `all`. |
| `--sort <value>` | What to sort results by. Either `due_on` or `completeness`. |
| `--direction <value>` | The direction of the sort. Either `asc` or `desc`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-milestones-list --owner <value> --repo <value>`

### `gthb api repos-milestones-get`

Get a milestone — read (GET /repos/{owner}/{repo}/milestones/{milestone_number})

```sh
gthb api repos-milestones-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--milestone-number <value>` | The number that identifies the milestone. |

**Example:** `gthb personal api repos-milestones-get --owner <value> --repo <value> --milestone-number <value>`

### `gthb api repos-milestones-labels-list`

List labels for issues in a milestone — read (GET /repos/{owner}/{repo}/milestones/{milestone_number}/labels)

```sh
gthb api repos-milestones-labels-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--milestone-number <value>` | The number that identifies the milestone. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-milestones-labels-list --owner <value> --repo <value> --milestone-number <value>`

### `gthb api repos-notifications-list`

List repository notifications for the authenticated user — read (GET /repos/{owner}/{repo}/notifications)

```sh
gthb api repos-notifications-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--all <value>` | If `true`, show notifications marked as read. |
| `--is-done <value>` | Whether to return only done notifications (`true`) or exclude them (`false`). When omitted, notifications are not filtered by done status. Use `all=true&is_done=true` for done notifications or `all=true&is_done=false` for both read and unread inbox notifications. If `all` is omitted or `false`, `is_done=true` returns no notifications. |
| `--participating <value>` | If `true`, only shows notifications in which the user is directly participating or mentioned. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--before <value>` | Only show notifications updated before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-notifications-list --owner <value> --repo <value>`

### `gthb api repos-pages-list`

Get a GitHub Pages site — read (GET /repos/{owner}/{repo}/pages)

```sh
gthb api repos-pages-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-pages-list --owner <value> --repo <value>`

### `gthb api repos-pages-builds-list`

List GitHub Pages builds — read (GET /repos/{owner}/{repo}/pages/builds)

```sh
gthb api repos-pages-builds-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-pages-builds-list --owner <value> --repo <value>`

### `gthb api repos-pages-builds-latest-list`

Get latest Pages build — read (GET /repos/{owner}/{repo}/pages/builds/latest)

```sh
gthb api repos-pages-builds-latest-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-pages-builds-latest-list --owner <value> --repo <value>`

### `gthb api repos-pages-builds-get`

Get GitHub Pages build — read (GET /repos/{owner}/{repo}/pages/builds/{build_id})

```sh
gthb api repos-pages-builds-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--build-id <value>` | build_id. |

**Example:** `gthb personal api repos-pages-builds-get --owner <value> --repo <value> --build-id <value>`

### `gthb api repos-pages-deployments-get`

Get the status of a GitHub Pages deployment — read (GET /repos/{owner}/{repo}/pages/deployments/{pages_deployment_id})

```sh
gthb api repos-pages-deployments-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pages-deployment-id <value>` | The ID of the Pages deployment. You can also give the commit SHA of the deployment. |

**Example:** `gthb personal api repos-pages-deployments-get --owner <value> --repo <value> --pages-deployment-id <value>`

### `gthb api repos-pages-health-list`

Get a DNS health check for GitHub Pages — read (GET /repos/{owner}/{repo}/pages/health)

```sh
gthb api repos-pages-health-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-pages-health-list --owner <value> --repo <value>`

### `gthb api repos-planning-statuses-list`

List planning statuses for a repository — read (GET /repos/{owner}/{repo}/planning-statuses)

```sh
gthb api repos-planning-statuses-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-planning-statuses-list --owner <value> --repo <value>`

### `gthb api repos-private-vulnerability-reporting-list`

Check if private vulnerability reporting is enabled for a repository — read (GET /repos/{owner}/{repo}/private-vulnerability-reporting)

```sh
gthb api repos-private-vulnerability-reporting-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-private-vulnerability-reporting-list --owner <value> --repo <value>`

### `gthb api repos-properties-values-list`

Get all custom property values for a repository — read (GET /repos/{owner}/{repo}/properties/values)

```sh
gthb api repos-properties-values-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-properties-values-list --owner <value> --repo <value>`

### `gthb api repos-pulls-list`

List pull requests — read (GET /repos/{owner}/{repo}/pulls)

```sh
gthb api repos-pulls-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--state <value>` | Either `open`, `closed`, or `all` to filter by state. |
| `--head <value>` | Filter pulls by head user or head organization and branch name in the format of `user:ref-name` or `organization:ref-name`. For example: `github:new-script-format` or `octocat:test-branch`. |
| `--base <value>` | Filter pulls by base branch name. Example: `gh-pages`. |
| `--sort <value>` | What to sort results by. `popularity` will sort by the number of comments. `long-running` will sort by date created and will limit the results to pull requests that have been open for more than a month and have had activity within the past month. |
| `--direction <value>` | The direction of the sort. Default: `desc` when sort is `created` or sort is not specified, otherwise `asc`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-pulls-list --owner <value> --repo <value>`

### `gthb api repos-pulls-comments-list-all`

List review comments in a repository — read (GET /repos/{owner}/{repo}/pulls/comments)

```sh
gthb api repos-pulls-comments-list-all [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--sort <value>` | sort. |
| `--direction <value>` | The direction to sort results. Ignored without `sort` parameter. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-pulls-comments-list-all --owner <value> --repo <value>`

### `gthb api repos-pulls-comments-get`

Get a review comment for a pull request — read (GET /repos/{owner}/{repo}/pulls/comments/{comment_id})

```sh
gthb api repos-pulls-comments-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--comment-id <value>` | The unique identifier of the comment. |

**Example:** `gthb personal api repos-pulls-comments-get --owner <value> --repo <value> --comment-id <value>`

### `gthb api repos-pulls-comments-reactions-list`

List reactions for a pull request review comment — read (GET /repos/{owner}/{repo}/pulls/comments/{comment_id}/reactions)

```sh
gthb api repos-pulls-comments-reactions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--comment-id <value>` | The unique identifier of the comment. |
| `--content <value>` | Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to a pull request review comment. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-pulls-comments-reactions-list --owner <value> --repo <value> --comment-id <value>`

### `gthb api repos-pulls-get`

Get a pull request — read (GET /repos/{owner}/{repo}/pulls/{pull_number})

```sh
gthb api repos-pulls-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |

**Example:** `gthb personal api repos-pulls-get --owner <value> --repo <value> --pull-number <value>`

### `gthb api repos-pulls-comments-list`

List review comments on a pull request — read (GET /repos/{owner}/{repo}/pulls/{pull_number}/comments)

```sh
gthb api repos-pulls-comments-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |
| `--sort <value>` | The property to sort the results by. |
| `--direction <value>` | The direction to sort results. Ignored without `sort` parameter. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-pulls-comments-list --owner <value> --repo <value> --pull-number <value>`

### `gthb api repos-pulls-commits-list`

List commits on a pull request — read (GET /repos/{owner}/{repo}/pulls/{pull_number}/commits)

```sh
gthb api repos-pulls-commits-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-pulls-commits-list --owner <value> --repo <value> --pull-number <value>`

### `gthb api repos-pulls-files-list`

List pull requests files — read (GET /repos/{owner}/{repo}/pulls/{pull_number}/files)

```sh
gthb api repos-pulls-files-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-pulls-files-list --owner <value> --repo <value> --pull-number <value>`

### `gthb api repos-pulls-merge-list`

Check if a pull request has been merged — read (GET /repos/{owner}/{repo}/pulls/{pull_number}/merge)

```sh
gthb api repos-pulls-merge-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |

**Example:** `gthb personal api repos-pulls-merge-list --owner <value> --repo <value> --pull-number <value>`

### `gthb api repos-pulls-merge-async-get`

Get the result of an asynchronous merge — read (GET /repos/{owner}/{repo}/pulls/{pull_number}/merge-async/{uuid})

```sh
gthb api repos-pulls-merge-async-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |
| `--uuid <value>` | The UUID of the asynchronous merge request, as returned when the merge was requested. |

**Example:** `gthb personal api repos-pulls-merge-async-get --owner <value> --repo <value> --pull-number <value> --uuid <value>`

### `gthb api repos-pulls-requested-reviewers-list`

Get all requested reviewers for a pull request — read (GET /repos/{owner}/{repo}/pulls/{pull_number}/requested_reviewers)

```sh
gthb api repos-pulls-requested-reviewers-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |

**Example:** `gthb personal api repos-pulls-requested-reviewers-list --owner <value> --repo <value> --pull-number <value>`

### `gthb api repos-pulls-reviews-list`

List reviews for a pull request — read (GET /repos/{owner}/{repo}/pulls/{pull_number}/reviews)

```sh
gthb api repos-pulls-reviews-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-pulls-reviews-list --owner <value> --repo <value> --pull-number <value>`

### `gthb api repos-pulls-reviews-get`

Get a review for a pull request — read (GET /repos/{owner}/{repo}/pulls/{pull_number}/reviews/{review_id})

```sh
gthb api repos-pulls-reviews-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |
| `--review-id <value>` | The unique identifier of the review. |

**Example:** `gthb personal api repos-pulls-reviews-get --owner <value> --repo <value> --pull-number <value> --review-id <value>`

### `gthb api repos-pulls-reviews-comments-list`

List comments for a pull request review — read (GET /repos/{owner}/{repo}/pulls/{pull_number}/reviews/{review_id}/comments)

```sh
gthb api repos-pulls-reviews-comments-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-number <value>` | The number that identifies the pull request. |
| `--review-id <value>` | The unique identifier of the review. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-pulls-reviews-comments-list --owner <value> --repo <value> --pull-number <value> --review-id <value>`

### `gthb api repos-releases-list`

List releases — read (GET /repos/{owner}/{repo}/releases)

```sh
gthb api repos-releases-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-releases-list --owner <value> --repo <value>`

### `gthb api repos-releases-assets-get`

Get a release asset — read (GET /repos/{owner}/{repo}/releases/assets/{asset_id})

```sh
gthb api repos-releases-assets-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--asset-id <value>` | The unique identifier of the asset. |

**Example:** `gthb personal api repos-releases-assets-get --owner <value> --repo <value> --asset-id <value>`

### `gthb api repos-releases-latest-list`

Get the latest release — read (GET /repos/{owner}/{repo}/releases/latest)

```sh
gthb api repos-releases-latest-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-releases-latest-list --owner <value> --repo <value>`

### `gthb api repos-releases-tags-get`

Get a release by tag name — read (GET /repos/{owner}/{repo}/releases/tags/{tag})

```sh
gthb api repos-releases-tags-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--tag <value>` | tag parameter. |

**Example:** `gthb personal api repos-releases-tags-get --owner <value> --repo <value> --tag <value>`

### `gthb api repos-releases-get`

Get a release — read (GET /repos/{owner}/{repo}/releases/{release_id})

```sh
gthb api repos-releases-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--release-id <value>` | The unique identifier of the release. |

**Example:** `gthb personal api repos-releases-get --owner <value> --repo <value> --release-id <value>`

### `gthb api repos-releases-assets-list`

List release assets — read (GET /repos/{owner}/{repo}/releases/{release_id}/assets)

```sh
gthb api repos-releases-assets-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--release-id <value>` | The unique identifier of the release. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-releases-assets-list --owner <value> --repo <value> --release-id <value>`

### `gthb api repos-releases-reactions-list`

List reactions for a release — read (GET /repos/{owner}/{repo}/releases/{release_id}/reactions)

```sh
gthb api repos-releases-reactions-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--release-id <value>` | The unique identifier of the release. |
| `--content <value>` | Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to a release. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-releases-reactions-list --owner <value> --repo <value> --release-id <value>`

### `gthb api repos-rules-branches-get`

Get rules for a branch — read (GET /repos/{owner}/{repo}/rules/branches/{branch})

```sh
gthb api repos-rules-branches-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--branch <value>` | The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql). |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-rules-branches-get --owner <value> --repo <value> --branch <value>`

### `gthb api repos-rulesets-list`

Get all repository rulesets — read (GET /repos/{owner}/{repo}/rulesets)

```sh
gthb api repos-rulesets-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--includes-parents <value>` | Include rulesets configured at higher levels that apply to this repository. |
| `--targets <value>` | A comma-separated list of rule targets to filter by. |

**Example:** `gthb personal api repos-rulesets-list --owner <value> --repo <value>`

### `gthb api repos-rulesets-rule-suites-list`

List repository rule suites — read (GET /repos/{owner}/{repo}/rulesets/rule-suites)

```sh
gthb api repos-rulesets-rule-suites-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ref <value>` | The name of the ref. Cannot contain wildcard characters. Optionally prefix with `refs/heads/` to limit to branches or `refs/tags/` to limit to tags. Omit the prefix to search across all refs. When specified, only rule evaluations triggered for this ref will be returned. |
| `--time-period <value>` | The time period to filter by. |
| `--actor-name <value>` | The handle for the GitHub user account to filter on. When specified, only rule evaluations triggered by this actor will be returned. |
| `--rule-suite-result <value>` | The rule suite results to filter on. When specified, only suites with this result will be returned. |
| `--evaluate-status <value>` | The evaluate status to filter on. When specified, only rule suites resulting from rulesets with the specified evaluate status will be returned. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-rulesets-rule-suites-list --owner <value> --repo <value>`

### `gthb api repos-rulesets-rule-suites-get`

Get a repository rule suite — read (GET /repos/{owner}/{repo}/rulesets/rule-suites/{rule_suite_id})

```sh
gthb api repos-rulesets-rule-suites-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--rule-suite-id <value>` | The unique identifier of the rule suite result. |
| `--include-metadata <value>` | When set to `true`, the response will include additional metadata for pull request and required status check rule evaluation. |

**Example:** `gthb personal api repos-rulesets-rule-suites-get --owner <value> --repo <value> --rule-suite-id <value>`

### `gthb api repos-rulesets-get`

Get a repository ruleset — read (GET /repos/{owner}/{repo}/rulesets/{ruleset_id})

```sh
gthb api repos-rulesets-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ruleset-id <value>` | The ID of the ruleset. |
| `--includes-parents <value>` | Include rulesets configured at higher levels that apply to this repository. |

**Example:** `gthb personal api repos-rulesets-get --owner <value> --repo <value> --ruleset-id <value>`

### `gthb api repos-rulesets-history-list`

Get repository ruleset history — read (GET /repos/{owner}/{repo}/rulesets/{ruleset_id}/history)

```sh
gthb api repos-rulesets-history-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--ruleset-id <value>` | The ID of the ruleset. |

**Example:** `gthb personal api repos-rulesets-history-list --owner <value> --repo <value> --ruleset-id <value>`

### `gthb api repos-rulesets-history-get`

Get repository ruleset version — read (GET /repos/{owner}/{repo}/rulesets/{ruleset_id}/history/{version_id})

```sh
gthb api repos-rulesets-history-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ruleset-id <value>` | The ID of the ruleset. |
| `--version-id <value>` | The ID of the version. |

**Example:** `gthb personal api repos-rulesets-history-get --owner <value> --repo <value> --ruleset-id <value> --version-id <value>`

### `gthb api repos-secret-scanning-alerts-list`

List secret scanning alerts for a repository — read (GET /repos/{owner}/{repo}/secret-scanning/alerts)

```sh
gthb api repos-secret-scanning-alerts-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--state <value>` | Set to `open` or `resolved` to only list secret scanning alerts in a specific state. |
| `--secret-type <value>` | A comma-separated list of secret types to return. All default secret patterns are returned. To return generic patterns, pass the token name(s) in the parameter. See "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)" for a complete list of secret types. |
| `--exclude-secret-types <value>` | A comma-separated list of secret types to exclude from the results. All default secret patterns are returned except those matching the specified types. Cannot be combined with the `secret_type` parameter. See "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)" for a complete list of secret types. |
| `--exclude-providers <value>` | A comma-separated list of provider slugs to exclude from the results. |
| `--providers <value>` | A comma-separated list of provider slugs to filter by. |
| `--resolution <value>` | A comma-separated list of resolutions. Only secret scanning alerts with one of these resolutions are listed. Valid resolutions are `false_positive`, `wont_fix`, `revoked`, `pattern_edited`, `pattern_deleted` or `used_in_tests`. |
| `--assignee <value>` | Filters alerts by assignee. Use `*` to get all assigned alerts, `none` to get all unassigned alerts, or a GitHub username to get alerts assigned to a specific user. |
| `--sort <value>` | The property to sort the results by. `created` means when the alert was created. `updated` means when the alert was updated or resolved. |
| `--direction <value>` | The direction to sort the results by. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for events before this cursor. To receive an initial cursor on your first request, include an empty "before" query string. |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for events after this cursor.  To receive an initial cursor on your first request, include an empty "after" query string. |
| `--validity <value>` | A comma-separated list of validities that, when present, will return alerts that match the validities in this list. Valid options are `active`, `inactive`, and `unknown`. |
| `--is-publicly-leaked <value>` | A boolean value representing whether or not to filter alerts by the publicly-leaked tag being present. |
| `--is-multi-repo <value>` | A boolean value representing whether or not to filter alerts by the multi-repo tag being present. |
| `--hide-secret <value>` | A boolean value representing whether or not to hide literal secrets in the results. |
| `--is-bypassed <value>` | A boolean value (`true` or `false`) indicating whether to filter alerts by their push protection bypass status. When set to `true`, only alerts that were created because a push protection rule was bypassed will be returned. When set to `false`, only alerts that were not caused by a push protection bypass will be returned. |
| `--included-metadata <value>` | A comma-separated list of metadata fields to filter alerts by. Only alerts that have all of the. |
| `--owner-email-hash <value>` | Filters alerts to only those whose attached `owner_email` metadata field matches the. |

**Example:** `gthb personal api repos-secret-scanning-alerts-list --owner <value> --repo <value>`

### `gthb api repos-secret-scanning-alerts-get`

Get a secret scanning alert — read (GET /repos/{owner}/{repo}/secret-scanning/alerts/{alert_number})

```sh
gthb api repos-secret-scanning-alerts-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--alert-number <value>` | The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation. |
| `--hide-secret <value>` | A boolean value representing whether or not to hide literal secrets in the results. |

**Example:** `gthb personal api repos-secret-scanning-alerts-get --owner <value> --repo <value> --alert-number <value>`

### `gthb api repos-secret-scanning-alerts-locations-list`

List locations for a secret scanning alert — read (GET /repos/{owner}/{repo}/secret-scanning/alerts/{alert_number}/locations)

```sh
gthb api repos-secret-scanning-alerts-locations-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--alert-number <value>` | The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-secret-scanning-alerts-locations-list --owner <value> --repo <value> --alert-number <value>`

### `gthb api repos-secret-scanning-custom-patterns-list`

List repository custom patterns — read (GET /repos/{owner}/{repo}/secret-scanning/custom-patterns)

```sh
gthb api repos-secret-scanning-custom-patterns-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--state <value>` | Filter custom patterns by state. When absent, returns patterns in all states. |
| `--push-protection <value>` | Filter custom patterns by whether push protection is enabled. When absent, returns patterns regardless of push protection status. |
| `--sort <value>` | The property to sort the results by. |
| `--direction <value>` | The direction to sort the results by. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-secret-scanning-custom-patterns-list --owner <value> --repo <value>`

### `gthb api repos-secret-scanning-scan-history-list`

Get secret scanning scan history for a repository — read (GET /repos/{owner}/{repo}/secret-scanning/scan-history)

```sh
gthb api repos-secret-scanning-scan-history-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-secret-scanning-scan-history-list --owner <value> --repo <value>`

### `gthb api repos-security-advisories-list`

List repository security advisories — read (GET /repos/{owner}/{repo}/security-advisories)

```sh
gthb api repos-security-advisories-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--direction <value>` | The direction to sort the results by. |
| `--sort <value>` | The property to sort the results by. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of advisories to return per page. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--state <value>` | Filter by state of the repository advisories. Only advisories of this state will be returned. |

**Example:** `gthb personal api repos-security-advisories-list --owner <value> --repo <value>`

### `gthb api repos-security-advisories-get`

Get a repository security advisory — read (GET /repos/{owner}/{repo}/security-advisories/{ghsa_id})

```sh
gthb api repos-security-advisories-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ghsa-id <value>` | The GHSA (GitHub Security Advisory) identifier of the advisory. |

**Example:** `gthb personal api repos-security-advisories-get --owner <value> --repo <value> --ghsa-id <value>`

### `gthb api repos-security-advisories-comments-list`

List repository security advisory comments — read (GET /repos/{owner}/{repo}/security-advisories/{ghsa_id}/comments)

```sh
gthb api repos-security-advisories-comments-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ghsa-id <value>` | The GHSA (GitHub Security Advisory) identifier of the advisory. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-security-advisories-comments-list --owner <value> --repo <value> --ghsa-id <value>`

### `gthb api repos-security-advisories-comments-get`

Get a repository advisory comment — read (GET /repos/{owner}/{repo}/security-advisories/{ghsa_id}/comments/{comment_id})

```sh
gthb api repos-security-advisories-comments-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--ghsa-id <value>` | The GHSA (GitHub Security Advisory) identifier of the advisory. |
| `--comment-id <value>` | The unique identifier of the comment. |

**Example:** `gthb personal api repos-security-advisories-comments-get --owner <value> --repo <value> --ghsa-id <value> --comment-id <value>`

### `gthb api repos-stacks-list`

List pull request stacks — read (GET /repos/{owner}/{repo}/stacks)

```sh
gthb api repos-stacks-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--pull-request <value>` | Filter to the stack containing this repository pull request number. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-stacks-list --owner <value> --repo <value>`

### `gthb api repos-stacks-get`

Get a pull request stack — read (GET /repos/{owner}/{repo}/stacks/{stack_number})

```sh
gthb api repos-stacks-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--stack-number <value>` | The number that identifies the pull request stack. |

**Example:** `gthb personal api repos-stacks-get --owner <value> --repo <value> --stack-number <value>`

### `gthb api repos-stargazers-list`

List stargazers — read (GET /repos/{owner}/{repo}/stargazers)

```sh
gthb api repos-stargazers-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-stargazers-list --owner <value> --repo <value>`

### `gthb api repos-stargazers-count-list`

Get stargazer count — read (GET /repos/{owner}/{repo}/stargazers/count)

```sh
gthb api repos-stargazers-count-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-stargazers-count-list --owner <value> --repo <value>`

### `gthb api repos-stargazers-history-list`

Get repository star history — read (GET /repos/{owner}/{repo}/stargazers/history)

```sh
gthb api repos-stargazers-history-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 30). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-stargazers-history-list --owner <value> --repo <value>`

### `gthb api repos-stats-code-frequency-list`

Get the weekly commit activity — read (GET /repos/{owner}/{repo}/stats/code_frequency)

```sh
gthb api repos-stats-code-frequency-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-stats-code-frequency-list --owner <value> --repo <value>`

### `gthb api repos-stats-commit-activity-list`

Get the last year of commit activity — read (GET /repos/{owner}/{repo}/stats/commit_activity)

```sh
gthb api repos-stats-commit-activity-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-stats-commit-activity-list --owner <value> --repo <value>`

### `gthb api repos-stats-contributors-list`

Get all contributor commit activity — read (GET /repos/{owner}/{repo}/stats/contributors)

```sh
gthb api repos-stats-contributors-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-stats-contributors-list --owner <value> --repo <value>`

### `gthb api repos-stats-participation-list`

Get the weekly commit count — read (GET /repos/{owner}/{repo}/stats/participation)

```sh
gthb api repos-stats-participation-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-stats-participation-list --owner <value> --repo <value>`

### `gthb api repos-stats-punch-card-list`

Get the hourly commit count for each day — read (GET /repos/{owner}/{repo}/stats/punch_card)

```sh
gthb api repos-stats-punch-card-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-stats-punch-card-list --owner <value> --repo <value>`

### `gthb api repos-subscribers-list`

List watchers — read (GET /repos/{owner}/{repo}/subscribers)

```sh
gthb api repos-subscribers-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-subscribers-list --owner <value> --repo <value>`

### `gthb api repos-subscription-list`

Get a repository subscription — read (GET /repos/{owner}/{repo}/subscription)

```sh
gthb api repos-subscription-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-subscription-list --owner <value> --repo <value>`

### `gthb api repos-tags-list`

List repository tags — read (GET /repos/{owner}/{repo}/tags)

```sh
gthb api repos-tags-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-tags-list --owner <value> --repo <value>`

### `gthb api repos-teams-list`

List repository teams — read (GET /repos/{owner}/{repo}/teams)

```sh
gthb api repos-teams-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api repos-teams-list --owner <value> --repo <value>`

### `gthb api repos-topics-list`

Get all repository topics — read (GET /repos/{owner}/{repo}/topics)

```sh
gthb api repos-topics-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api repos-topics-list --owner <value> --repo <value>`

### `gthb api repos-traffic-clones-list`

Get repository clones — read (GET /repos/{owner}/{repo}/traffic/clones)

```sh
gthb api repos-traffic-clones-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per <value>` | The time frame to display results for. |

**Example:** `gthb personal api repos-traffic-clones-list --owner <value> --repo <value>`

### `gthb api repos-traffic-popular-paths-list`

Get top referral paths — read (GET /repos/{owner}/{repo}/traffic/popular/paths)

```sh
gthb api repos-traffic-popular-paths-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-traffic-popular-paths-list --owner <value> --repo <value>`

### `gthb api repos-traffic-popular-referrers-list`

Get top referral sources — read (GET /repos/{owner}/{repo}/traffic/popular/referrers)

```sh
gthb api repos-traffic-popular-referrers-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-traffic-popular-referrers-list --owner <value> --repo <value>`

### `gthb api repos-traffic-views-list`

Get page views — read (GET /repos/{owner}/{repo}/traffic/views)

```sh
gthb api repos-traffic-views-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |
| `--per <value>` | The time frame to display results for. |

**Example:** `gthb personal api repos-traffic-views-list --owner <value> --repo <value>`

### `gthb api repos-vulnerability-alerts-list`

Check if vulnerability alerts are enabled for a repository — read (GET /repos/{owner}/{repo}/vulnerability-alerts)

```sh
gthb api repos-vulnerability-alerts-list [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api repos-vulnerability-alerts-list --owner <value> --repo <value>`

### `gthb api repositories-list`

List public repositories — read (GET /repositories)

```sh
gthb api repositories-list [options]
```

| Option | What it does |
|---|---|
| `--since <value>` | A repository ID. Only return repositories with an ID greater than this ID. |

**Example:** `gthb personal api repositories-list`

### `gthb api search-commits-list`

Search commits — read (GET /search/commits)

```sh
gthb api search-commits-list [options]
```

| Option | What it does |
|---|---|
| `--q <value>` | The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching commits](https://docs.github.com/search-github/searching-on-github/searching-commits)" for a detailed list of qualifiers. |
| `--sort <value>` | Sorts the results of your query by `author-date` or `committer-date`. Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results). |
| `--order <value>` | Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api search-commits-list --q <value>`

### `gthb api search-issues-list`

Search issues and pull requests — read (GET /search/issues)

```sh
gthb api search-issues-list [options]
```

| Option | What it does |
|---|---|
| `--q <value>` | The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching issues and pull requests](https://docs.github.com/search-github/searching-on-github/searching-issues-and-pull-requests)" for a detailed list of qualifiers. |
| `--sort <value>` | Sorts the results of your query by the number of `comments`, `reactions`, `reactions-+1`, `reactions--1`, `reactions-smile`, `reactions-thinking_face`, `reactions-heart`, `reactions-tada`, or `interactions`. You can also sort results by how recently the items were `created` or `updated`, Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results). |
| `--order <value>` | Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--advanced-search <value>` | Set to `true` to use advanced search. |
| `--search-type <value>` | The type of search to perform on issues. When not specified, the default is lexical search. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api search-issues-list --q <value>`

### `gthb api search-labels-list`

Search labels — read (GET /search/labels)

```sh
gthb api search-labels-list [options]
```

| Option | What it does |
|---|---|
| `--repository-id <value>` | The id of the repository. |
| `--q <value>` | The search keywords. This endpoint does not accept qualifiers in the query. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). |
| `--sort <value>` | Sorts the results of your query by when the label was `created` or `updated`. Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results). |
| `--order <value>` | Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api search-labels-list --repository-id <value> --q <value>`

### `gthb api search-repositories-list`

Search repositories — read (GET /search/repositories)

```sh
gthb api search-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--q <value>` | The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching for repositories](https://docs.github.com/articles/searching-for-repositories/)" for a detailed list of qualifiers. |
| `--sort <value>` | Sorts the results of your query by number of `stars`, `forks`, or `help-wanted-issues` or how recently the items were `updated`. Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results). |
| `--order <value>` | Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api search-repositories-list --q <value>`

### `gthb api search-topics-list`

Search topics — read (GET /search/topics)

```sh
gthb api search-topics-list [options]
```

| Option | What it does |
|---|---|
| `--q <value>` | The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api search-topics-list --q <value>`

### `gthb api search-users-list`

Search users — read (GET /search/users)

```sh
gthb api search-users-list [options]
```

| Option | What it does |
|---|---|
| `--q <value>` | The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching users](https://docs.github.com/search-github/searching-on-github/searching-users)" for a detailed list of qualifiers. |
| `--sort <value>` | Sorts the results of your query by number of `followers` or `repositories`, or when the person `joined` GitHub. Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results). |
| `--order <value>` | Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api search-users-list --q <value>`

### `gthb api teams-get`

Get a team (Legacy) — read (GET /teams/{team_id})

```sh
gthb api teams-get [options]
```

| Option | What it does |
|---|---|
| `--team-id <value>` | The unique identifier of the team. |

**Example:** `gthb personal api teams-get --team-id <value>`

### `gthb api teams-invitations-list`

List pending team invitations (Legacy) — read (GET /teams/{team_id}/invitations)

```sh
gthb api teams-invitations-list [options]
```

| Option | What it does |
|---|---|
| `--team-id <value>` | The unique identifier of the team. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api teams-invitations-list --team-id <value>`

### `gthb api teams-members-list`

List team members (Legacy) — read (GET /teams/{team_id}/members)

```sh
gthb api teams-members-list [options]
```

| Option | What it does |
|---|---|
| `--team-id <value>` | The unique identifier of the team. |
| `--role <value>` | Filters members returned by their role in the team. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api teams-members-list --team-id <value>`

### `gthb api teams-members-get`

Get team member (Legacy) — read (GET /teams/{team_id}/members/{username})

```sh
gthb api teams-members-get [options]
```

| Option | What it does |
|---|---|
| `--team-id <value>` | The unique identifier of the team. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api teams-members-get --team-id <value> --username <value>`

### `gthb api teams-memberships-get`

Get team membership for a user (Legacy) — read (GET /teams/{team_id}/memberships/{username})

```sh
gthb api teams-memberships-get [options]
```

| Option | What it does |
|---|---|
| `--team-id <value>` | The unique identifier of the team. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api teams-memberships-get --team-id <value> --username <value>`

### `gthb api teams-repos-list`

List team repositories (Legacy) — read (GET /teams/{team_id}/repos)

```sh
gthb api teams-repos-list [options]
```

| Option | What it does |
|---|---|
| `--team-id <value>` | The unique identifier of the team. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api teams-repos-list --team-id <value>`

### `gthb api teams-repos-get`

Check team permissions for a repository (Legacy) — read (GET /teams/{team_id}/repos/{owner}/{repo})

```sh
gthb api teams-repos-get [options]
```

| Option | What it does |
|---|---|
| `--team-id <value>` | The unique identifier of the team. |
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api teams-repos-get --team-id <value> --owner <value> --repo <value>`

### `gthb api teams-teams-list`

List child teams (Legacy) — read (GET /teams/{team_id}/teams)

```sh
gthb api teams-teams-list [options]
```

| Option | What it does |
|---|---|
| `--team-id <value>` | The unique identifier of the team. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api teams-teams-list --team-id <value>`

### `gthb api user-list`

Get the authenticated user — read (GET /user)

```sh
gthb api user-list
```

**Example:** `gthb personal api user-list`

### `gthb api user-blocks-list`

List users blocked by the authenticated user — read (GET /user/blocks)

```sh
gthb api user-blocks-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-blocks-list`

### `gthb api user-blocks-get`

Check if a user is blocked by the authenticated user — read (GET /user/blocks/{username})

```sh
gthb api user-blocks-get [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api user-blocks-get --username <value>`

### `gthb api user-codespaces-list`

List codespaces for the authenticated user — read (GET /user/codespaces)

```sh
gthb api user-codespaces-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--repository-id <value>` | ID of the Repository to filter on. |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api user-codespaces-list`

### `gthb api user-codespaces-secrets-list`

List secrets for the authenticated user — read (GET /user/codespaces/secrets)

```sh
gthb api user-codespaces-secrets-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api user-codespaces-secrets-list`

### `gthb api user-codespaces-secrets-public-key-list`

Get public key for the authenticated user — read (GET /user/codespaces/secrets/public-key)

```sh
gthb api user-codespaces-secrets-public-key-list
```

**Example:** `gthb personal api user-codespaces-secrets-public-key-list`

### `gthb api user-codespaces-secrets-get`

Get a secret for the authenticated user — read (GET /user/codespaces/secrets/{secret_name})

```sh
gthb api user-codespaces-secrets-get [options]
```

| Option | What it does |
|---|---|
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api user-codespaces-secrets-get --secret-name <value>`

### `gthb api user-codespaces-secrets-repositories-list`

List selected repositories for a user secret — read (GET /user/codespaces/secrets/{secret_name}/repositories)

```sh
gthb api user-codespaces-secrets-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--secret-name <value>` | The name of the secret. |

**Example:** `gthb personal api user-codespaces-secrets-repositories-list --secret-name <value>`

### `gthb api user-codespaces-get`

Get a codespace for the authenticated user — read (GET /user/codespaces/{codespace_name})

```sh
gthb api user-codespaces-get [options]
```

| Option | What it does |
|---|---|
| `--codespace-name <value>` | The name of the codespace. |

**Example:** `gthb personal api user-codespaces-get --codespace-name <value>`

### `gthb api user-codespaces-exports-get`

Get details about a codespace export — read (GET /user/codespaces/{codespace_name}/exports/{export_id})

```sh
gthb api user-codespaces-exports-get [options]
```

| Option | What it does |
|---|---|
| `--codespace-name <value>` | The name of the codespace. |
| `--export-id <value>` | The ID of the export operation, or `latest`. Currently only `latest` is currently supported. |

**Example:** `gthb personal api user-codespaces-exports-get --codespace-name <value> --export-id <value>`

### `gthb api user-codespaces-machines-list`

List machine types for a codespace — read (GET /user/codespaces/{codespace_name}/machines)

```sh
gthb api user-codespaces-machines-list [options]
```

| Option | What it does |
|---|---|
| `--codespace-name <value>` | The name of the codespace. |

**Example:** `gthb personal api user-codespaces-machines-list --codespace-name <value>`

### `gthb api user-docker-conflicts-list`

Get list of conflicting packages during Docker migration for authenticated-user — read (GET /user/docker/conflicts)

```sh
gthb api user-docker-conflicts-list
```

**Example:** `gthb personal api user-docker-conflicts-list`

### `gthb api user-emails-list`

List email addresses for the authenticated user — read (GET /user/emails)

```sh
gthb api user-emails-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-emails-list`

### `gthb api user-followers-list`

List followers of the authenticated user — read (GET /user/followers)

```sh
gthb api user-followers-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-followers-list`

### `gthb api user-following-list`

List the people the authenticated user follows — read (GET /user/following)

```sh
gthb api user-following-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-following-list`

### `gthb api user-following-get`

Check if a person is followed by the authenticated user — read (GET /user/following/{username})

```sh
gthb api user-following-get [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api user-following-get --username <value>`

### `gthb api user-gpg-keys-list`

List GPG keys for the authenticated user — read (GET /user/gpg_keys)

```sh
gthb api user-gpg-keys-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-gpg-keys-list`

### `gthb api user-gpg-keys-get`

Get a GPG key for the authenticated user — read (GET /user/gpg_keys/{gpg_key_id})

```sh
gthb api user-gpg-keys-get [options]
```

| Option | What it does |
|---|---|
| `--gpg-key-id <value>` | The unique identifier of the GPG key. |

**Example:** `gthb personal api user-gpg-keys-get --gpg-key-id <value>`

### `gthb api user-installations-list`

List app installations accessible to the user access token — read (GET /user/installations)

```sh
gthb api user-installations-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api user-installations-list`

### `gthb api user-installations-repositories-list`

List repositories accessible to the user access token — read (GET /user/installations/{installation_id}/repositories)

```sh
gthb api user-installations-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--installation-id <value>` | The unique identifier of the installation. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--all` | read every page, as the API pages it. |

**Example:** `gthb personal api user-installations-repositories-list --installation-id <value>`

### `gthb api user-interaction-limits-list`

Get interaction restrictions for your public repositories — read (GET /user/interaction-limits)

```sh
gthb api user-interaction-limits-list
```

**Example:** `gthb personal api user-interaction-limits-list`

### `gthb api user-issue-fields-list`

List issue fields — read (GET /user/issue-fields)

```sh
gthb api user-issue-fields-list
```

**Example:** `gthb personal api user-issue-fields-list`

### `gthb api user-issue-types-list`

List issue types — read (GET /user/issue-types)

```sh
gthb api user-issue-types-list
```

**Example:** `gthb personal api user-issue-types-list`

### `gthb api user-issues-list`

List user account issues assigned to the authenticated user — read (GET /user/issues)

```sh
gthb api user-issues-list [options]
```

| Option | What it does |
|---|---|
| `--filter <value>` | Indicates which sorts of issues to return. `assigned` means issues assigned to you. `created` means issues created by you. `mentioned` means issues mentioning you. `subscribed` means issues you're subscribed to updates for. `all` or `repos` means all issues you can see, regardless of participation or creation. |
| `--state <value>` | Indicates the state of the issues to return. |
| `--labels <value>` | A list of comma separated label names. Example: `bug,ui,@high`. |
| `--sort <value>` | What to sort results by. |
| `--direction <value>` | The direction to sort the results by. |
| `--since <value>` | Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-issues-list`

### `gthb api user-keys-list`

List public SSH keys for the authenticated user — read (GET /user/keys)

```sh
gthb api user-keys-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-keys-list`

### `gthb api user-keys-get`

Get a public SSH key for the authenticated user — read (GET /user/keys/{key_id})

```sh
gthb api user-keys-get [options]
```

| Option | What it does |
|---|---|
| `--key-id <value>` | The unique identifier of the key. |

**Example:** `gthb personal api user-keys-get --key-id <value>`

### `gthb api user-marketplace-purchases-list`

List subscriptions for the authenticated user — read (GET /user/marketplace_purchases)

```sh
gthb api user-marketplace-purchases-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-marketplace-purchases-list`

### `gthb api user-marketplace-purchases-stubbed-list`

List subscriptions for the authenticated user (stubbed) — read (GET /user/marketplace_purchases/stubbed)

```sh
gthb api user-marketplace-purchases-stubbed-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-marketplace-purchases-stubbed-list`

### `gthb api user-memberships-orgs-list`

List organization memberships for the authenticated user — read (GET /user/memberships/orgs)

```sh
gthb api user-memberships-orgs-list [options]
```

| Option | What it does |
|---|---|
| `--state <value>` | Indicates the state of the memberships to return. If not specified, the API returns both active and pending memberships. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-memberships-orgs-list`

### `gthb api user-memberships-orgs-get`

Get an organization membership for the authenticated user — read (GET /user/memberships/orgs/{org})

```sh
gthb api user-memberships-orgs-get [options]
```

| Option | What it does |
|---|---|
| `--org <value>` | The organization name. The name is not case sensitive. |

**Example:** `gthb personal api user-memberships-orgs-get --org <value>`

### `gthb api user-migrations-list`

List user migrations — read (GET /user/migrations)

```sh
gthb api user-migrations-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-migrations-list`

### `gthb api user-migrations-get`

Get a user migration status — read (GET /user/migrations/{migration_id})

```sh
gthb api user-migrations-get [options]
```

| Option | What it does |
|---|---|
| `--migration-id <value>` | The unique identifier of the migration. |
| `--exclude <value>` | exclude. |

**Example:** `gthb personal api user-migrations-get --migration-id <value>`

### `gthb api user-migrations-repositories-list`

List repositories for a user migration — read (GET /user/migrations/{migration_id}/repositories)

```sh
gthb api user-migrations-repositories-list [options]
```

| Option | What it does |
|---|---|
| `--migration-id <value>` | The unique identifier of the migration. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-migrations-repositories-list --migration-id <value>`

### `gthb api user-orgs-list`

List organizations for the authenticated user — read (GET /user/orgs)

```sh
gthb api user-orgs-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-orgs-list`

### `gthb api user-packages-list`

List packages for the authenticated user's namespace — read (GET /user/packages)

```sh
gthb api user-packages-list [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--visibility <value>` | The selected visibility of the packages.  This parameter is optional and only filters an existing result set. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-packages-list --package-type <value>`

### `gthb api user-packages-get`

Get a package for the authenticated user — read (GET /user/packages/{package_type}/{package_name})

```sh
gthb api user-packages-get [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--package-name <value>` | The name of the package. |

**Example:** `gthb personal api user-packages-get --package-type <value> --package-name <value>`

### `gthb api user-packages-versions-list`

List package versions for a package owned by the authenticated user — read (GET /user/packages/{package_type}/{package_name}/versions)

```sh
gthb api user-packages-versions-list [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--package-name <value>` | The name of the package. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--state <value>` | The state of the package, either active or deleted. |

**Example:** `gthb personal api user-packages-versions-list --package-type <value> --package-name <value>`

### `gthb api user-packages-versions-get`

Get a package version for the authenticated user — read (GET /user/packages/{package_type}/{package_name}/versions/{package_version_id})

```sh
gthb api user-packages-versions-get [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--package-name <value>` | The name of the package. |
| `--package-version-id <value>` | Unique identifier of the package version. |

**Example:** `gthb personal api user-packages-versions-get --package-type <value> --package-name <value> --package-version-id <value>`

### `gthb api user-public-emails-list`

List public email addresses for the authenticated user — read (GET /user/public_emails)

```sh
gthb api user-public-emails-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-public-emails-list`

### `gthb api user-repos-list`

List repositories for the authenticated user — read (GET /user/repos)

```sh
gthb api user-repos-list [options]
```

| Option | What it does |
|---|---|
| `--visibility <value>` | Limit results to repositories with the specified visibility. |
| `--affiliation <value>` | Comma-separated list of values. Can include:. |
| `--type <value>` | Limit results to repositories of the specified type. Will cause a `422` error if used in the same request as **visibility** or **affiliation**. |
| `--sort <value>` | The property to sort the results by. |
| `--direction <value>` | The order to sort by. Default: `asc` when using `full_name`, otherwise `desc`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--since <value>` | Only show repositories updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |
| `--before <value>` | Only show repositories updated before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. |

**Example:** `gthb personal api user-repos-list`

### `gthb api user-repository-invitations-list`

List repository invitations for the authenticated user — read (GET /user/repository_invitations)

```sh
gthb api user-repository-invitations-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-repository-invitations-list`

### `gthb api user-social-accounts-list`

List social accounts for the authenticated user — read (GET /user/social_accounts)

```sh
gthb api user-social-accounts-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-social-accounts-list`

### `gthb api user-ssh-signing-keys-list`

List SSH signing keys for the authenticated user — read (GET /user/ssh_signing_keys)

```sh
gthb api user-ssh-signing-keys-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-ssh-signing-keys-list`

### `gthb api user-ssh-signing-keys-get`

Get an SSH signing key for the authenticated user — read (GET /user/ssh_signing_keys/{ssh_signing_key_id})

```sh
gthb api user-ssh-signing-keys-get [options]
```

| Option | What it does |
|---|---|
| `--ssh-signing-key-id <value>` | The unique identifier of the SSH signing key. |

**Example:** `gthb personal api user-ssh-signing-keys-get --ssh-signing-key-id <value>`

### `gthb api user-starred-list`

List repositories starred by the authenticated user — read (GET /user/starred)

```sh
gthb api user-starred-list [options]
```

| Option | What it does |
|---|---|
| `--sort <value>` | The property to sort the results by. `created` means when the repository was starred. `updated` means when the repository was last pushed to. |
| `--direction <value>` | The direction to sort the results by. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-starred-list`

### `gthb api user-starred-get`

Check if a repository is starred by the authenticated user — read (GET /user/starred/{owner}/{repo})

```sh
gthb api user-starred-get [options]
```

| Option | What it does |
|---|---|
| `--owner <value>` | The account owner of the repository. The name is not case sensitive. |
| `--repo <value>` | The name of the repository without the `.git` extension. The name is not case sensitive. |

**Example:** `gthb personal api user-starred-get --owner <value> --repo <value>`

### `gthb api user-subscriptions-list`

List repositories watched by the authenticated user — read (GET /user/subscriptions)

```sh
gthb api user-subscriptions-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-subscriptions-list`

### `gthb api user-teams-list`

List teams for the authenticated user — read (GET /user/teams)

```sh
gthb api user-teams-list [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api user-teams-list`

### `gthb api user-get`

Get a user using their ID — read (GET /user/{account_id})

```sh
gthb api user-get [options]
```

| Option | What it does |
|---|---|
| `--account-id <value>` | account_id parameter. |

**Example:** `gthb personal api user-get --account-id <value>`

### `gthb api users-list`

List users — read (GET /users)

```sh
gthb api users-list [options]
```

| Option | What it does |
|---|---|
| `--since <value>` | A user ID. Only return users with an ID greater than this ID. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-list`

### `gthb api users-get`

Get a user — read (GET /users/{username})

```sh
gthb api users-get [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api users-get --username <value>`

### `gthb api users-attestations-get`

List attestations — read (GET /users/{username}/attestations/{subject_digest})

```sh
gthb api users-attestations-get [options]
```

| Option | What it does |
|---|---|
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--username <value>` | The handle for the GitHub user account. |
| `--subject-digest <value>` | Subject Digest. |
| `--predicate-type <value>` | Optional filter for fetching attestations with a given predicate type. |

**Example:** `gthb personal api users-attestations-get --username <value> --subject-digest <value>`

### `gthb api users-copilot-spaces-list`

List Copilot Spaces for a user — read (GET /users/{username}/copilot-spaces)

```sh
gthb api users-copilot-spaces-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. |

**Example:** `gthb personal api users-copilot-spaces-list --username <value>`

### `gthb api users-copilot-spaces-get`

Get a Copilot Space for a user — read (GET /users/{username}/copilot-spaces/{space_number})

```sh
gthb api users-copilot-spaces-get [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--space-number <value>` | The unique identifier of the Copilot Space. |

**Example:** `gthb personal api users-copilot-spaces-get --username <value> --space-number <value>`

### `gthb api users-copilot-spaces-collaborators-list`

List collaborators for a Copilot Space for a user — read (GET /users/{username}/copilot-spaces/{space_number}/collaborators)

```sh
gthb api users-copilot-spaces-collaborators-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--space-number <value>` | The unique identifier of the Copilot Space. |

**Example:** `gthb personal api users-copilot-spaces-collaborators-list --username <value> --space-number <value>`

### `gthb api users-docker-conflicts-list`

Get list of conflicting packages during Docker migration for user — read (GET /users/{username}/docker/conflicts)

```sh
gthb api users-docker-conflicts-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api users-docker-conflicts-list --username <value>`

### `gthb api users-events-list`

List events for the authenticated user — read (GET /users/{username}/events)

```sh
gthb api users-events-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-events-list --username <value>`

### `gthb api users-events-orgs-get`

List organization events for the authenticated user — read (GET /users/{username}/events/orgs/{org})

```sh
gthb api users-events-orgs-get [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--org <value>` | The organization name. The name is not case sensitive. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-events-orgs-get --username <value> --org <value>`

### `gthb api users-events-public-list`

List public events for a user — read (GET /users/{username}/events/public)

```sh
gthb api users-events-public-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-events-public-list --username <value>`

### `gthb api users-followers-list`

List followers of a user — read (GET /users/{username}/followers)

```sh
gthb api users-followers-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-followers-list --username <value>`

### `gthb api users-following-list`

List the people a user follows — read (GET /users/{username}/following)

```sh
gthb api users-following-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-following-list --username <value>`

### `gthb api users-following-get`

Check if a user follows another user — read (GET /users/{username}/following/{target_user})

```sh
gthb api users-following-get [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--target-user <value>` | target_user. |

**Example:** `gthb personal api users-following-get --username <value> --target-user <value>`

### `gthb api users-gpg-keys-list`

List GPG keys for a user — read (GET /users/{username}/gpg_keys)

```sh
gthb api users-gpg-keys-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-gpg-keys-list --username <value>`

### `gthb api users-hovercard-list`

Get contextual information for a user — read (GET /users/{username}/hovercard)

```sh
gthb api users-hovercard-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--subject-type <value>` | Identifies which additional information you'd like to receive about the person's hovercard. Can be `organization`, `repository`, `issue`, `pull_request`. **Required** when using `subject_id`. |
| `--subject-id <value>` | Uses the ID for the `subject_type` you specified. **Required** when using `subject_type`. |

**Example:** `gthb personal api users-hovercard-list --username <value>`

### `gthb api users-installation-list`

Get a user installation for the authenticated app — read (GET /users/{username}/installation)

```sh
gthb api users-installation-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api users-installation-list --username <value>`

### `gthb api users-keys-list`

List public keys for a user — read (GET /users/{username}/keys)

```sh
gthb api users-keys-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-keys-list --username <value>`

### `gthb api users-orgs-list`

List organizations for a user — read (GET /users/{username}/orgs)

```sh
gthb api users-orgs-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-orgs-list --username <value>`

### `gthb api users-packages-list`

List packages for a user — read (GET /users/{username}/packages)

```sh
gthb api users-packages-list [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--visibility <value>` | The selected visibility of the packages.  This parameter is optional and only filters an existing result set. |
| `--username <value>` | The handle for the GitHub user account. |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-packages-list --package-type <value> --username <value>`

### `gthb api users-packages-get`

Get a package for a user — read (GET /users/{username}/packages/{package_type}/{package_name})

```sh
gthb api users-packages-get [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--package-name <value>` | The name of the package. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api users-packages-get --package-type <value> --package-name <value> --username <value>`

### `gthb api users-packages-versions-list`

List package versions for a package owned by a user — read (GET /users/{username}/packages/{package_type}/{package_name}/versions)

```sh
gthb api users-packages-versions-list [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--package-name <value>` | The name of the package. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api users-packages-versions-list --package-type <value> --package-name <value> --username <value>`

### `gthb api users-packages-versions-get`

Get a package version for a user — read (GET /users/{username}/packages/{package_type}/{package_name}/versions/{package_version_id})

```sh
gthb api users-packages-versions-get [options]
```

| Option | What it does |
|---|---|
| `--package-type <value>` | The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry. |
| `--package-name <value>` | The name of the package. |
| `--package-version-id <value>` | Unique identifier of the package version. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api users-packages-versions-get --package-type <value> --package-name <value> --package-version-id <value> --username <value>`

### `gthb api users-projects-v2-list`

List projects for user — read (GET /users/{username}/projectsV2)

```sh
gthb api users-projects-v2-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--q <value>` | Limit results to projects of the specified type. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-projects-v2-list --username <value>`

### `gthb api users-projects-v2-get`

Get project for user — read (GET /users/{username}/projectsV2/{project_number})

```sh
gthb api users-projects-v2-get [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api users-projects-v2-get --project-number <value> --username <value>`

### `gthb api users-projects-v2-fields-list`

List project fields for user — read (GET /users/{username}/projectsV2/{project_number}/fields)

```sh
gthb api users-projects-v2-fields-list [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-projects-v2-fields-list --project-number <value> --username <value>`

### `gthb api users-projects-v2-fields-get`

Get project field for user — read (GET /users/{username}/projectsV2/{project_number}/fields/{field_id})

```sh
gthb api users-projects-v2-fields-get [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--field-id <value>` | The unique identifier of the field. |
| `--username <value>` | The handle for the GitHub user account. |

**Example:** `gthb personal api users-projects-v2-fields-get --project-number <value> --field-id <value> --username <value>`

### `gthb api users-projects-v2-items-list`

List items for a user owned project — read (GET /users/{username}/projectsV2/{project_number}/items)

```sh
gthb api users-projects-v2-items-list [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--username <value>` | The handle for the GitHub user account. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--q <value>` | Search query to filter items, see [Filtering projects](https://docs.github.com/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/filtering-projects) for more information. |
| `--fields <value>` | Limit results to specific fields, by their IDs. If not specified, the title field will be returned. |

**Example:** `gthb personal api users-projects-v2-items-list --project-number <value> --username <value>`

### `gthb api users-projects-v2-items-get`

Get an item for a user owned project — read (GET /users/{username}/projectsV2/{project_number}/items/{item_id})

```sh
gthb api users-projects-v2-items-get [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--username <value>` | The handle for the GitHub user account. |
| `--item-id <value>` | The unique identifier of the project item. |
| `--fields <value>` | Limit results to specific fields, by their IDs. If not specified, the title field will be returned. |

**Example:** `gthb personal api users-projects-v2-items-get --project-number <value> --username <value> --item-id <value>`

### `gthb api users-projects-v2-views-items-list`

List items for a user project view — read (GET /users/{username}/projectsV2/{project_number}/views/{view_number}/items)

```sh
gthb api users-projects-v2-views-items-list [options]
```

| Option | What it does |
|---|---|
| `--project-number <value>` | The project's number. |
| `--username <value>` | The handle for the GitHub user account. |
| `--view-number <value>` | The number that identifies the project view. |
| `--fields <value>` | Limit results to specific fields, by their IDs. If not specified, the. |
| `--before <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--after <value>` | A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-projects-v2-views-items-list --project-number <value> --username <value> --view-number <value>`

### `gthb api users-received-events-list`

List events received by the authenticated user — read (GET /users/{username}/received_events)

```sh
gthb api users-received-events-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-received-events-list --username <value>`

### `gthb api users-received-events-public-list`

List public events received by a user — read (GET /users/{username}/received_events/public)

```sh
gthb api users-received-events-public-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-received-events-public-list --username <value>`

### `gthb api users-repos-list`

List repositories for a user — read (GET /users/{username}/repos)

```sh
gthb api users-repos-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--type <value>` | Limit results to repositories of the specified type. |
| `--sort <value>` | The property to sort the results by. |
| `--direction <value>` | The order to sort by. Default: `asc` when using `full_name`, otherwise `desc`. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-repos-list --username <value>`

### `gthb api users-settings-billing-ai-credit-usage-list`

Get billing AI credit usage report for a user — read (GET /users/{username}/settings/billing/ai_credit/usage)

```sh
gthb api users-settings-billing-ai-credit-usage-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--year <value>` | If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year. |
| `--month <value>` | If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used. |
| `--day <value>` | If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used. |
| `--model <value>` | The model name to query usage for. The name is not case sensitive. |
| `--product <value>` | The product name to query usage for. The name is not case sensitive. |

**Example:** `gthb personal api users-settings-billing-ai-credit-usage-list --username <value>`

### `gthb api users-settings-billing-premium-request-usage-list`

Get billing premium request usage report for a user — read (GET /users/{username}/settings/billing/premium_request/usage)

```sh
gthb api users-settings-billing-premium-request-usage-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--year <value>` | If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year. |
| `--month <value>` | If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used. |
| `--day <value>` | If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used. |
| `--model <value>` | The model name to query usage for. The name is not case sensitive. |
| `--product <value>` | The product name to query usage for. The name is not case sensitive. |

**Example:** `gthb personal api users-settings-billing-premium-request-usage-list --username <value>`

### `gthb api users-settings-billing-usage-list`

Get billing usage report for a user — read (GET /users/{username}/settings/billing/usage)

```sh
gthb api users-settings-billing-usage-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--year <value>` | If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year. |
| `--month <value>` | If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. If no year is specified the default `year` is used. |
| `--day <value>` | If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used. |

**Example:** `gthb personal api users-settings-billing-usage-list --username <value>`

### `gthb api users-settings-billing-usage-summary-list`

Get billing usage summary for a user — read (GET /users/{username}/settings/billing/usage/summary)

```sh
gthb api users-settings-billing-usage-summary-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--year <value>` | If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year. |
| `--month <value>` | If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used. |
| `--day <value>` | If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used. |
| `--repository <value>` | The repository name to query for usage in the format owner/repository. |
| `--product <value>` | The product name to query usage for. The name is not case sensitive. |
| `--sku <value>` | The SKU to query for usage. |

**Example:** `gthb personal api users-settings-billing-usage-summary-list --username <value>`

### `gthb api users-social-accounts-list`

List social accounts for a user — read (GET /users/{username}/social_accounts)

```sh
gthb api users-social-accounts-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-social-accounts-list --username <value>`

### `gthb api users-ssh-signing-keys-list`

List SSH signing keys for a user — read (GET /users/{username}/ssh_signing_keys)

```sh
gthb api users-ssh-signing-keys-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-ssh-signing-keys-list --username <value>`

### `gthb api users-starred-list`

List repositories starred by a user — read (GET /users/{username}/starred)

```sh
gthb api users-starred-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--sort <value>` | The property to sort the results by. `created` means when the repository was starred. `updated` means when the repository was last pushed to. |
| `--direction <value>` | The direction to sort the results by. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-starred-list --username <value>`

### `gthb api users-subscriptions-list`

List repositories watched by a user — read (GET /users/{username}/subscriptions)

```sh
gthb api users-subscriptions-list [options]
```

| Option | What it does |
|---|---|
| `--username <value>` | The handle for the GitHub user account. |
| `--per-page <value>` | The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |
| `--page <value>` | The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api).". |

**Example:** `gthb personal api users-subscriptions-list --username <value>`

### `gthb api versions-list`

Get all API versions — read (GET /versions)

```sh
gthb api versions-list
```

**Example:** `gthb personal api versions-list`

### `gthb api zen-list`

Get the Zen of GitHub — read (GET /zen)

```sh
gthb api zen-list
```

**Example:** `gthb personal api zen-list`

## `gthb repos`

the GitHub repositories this profile copies

### `gthb repos add`

choose a repository for sync to copy; one profile reads one owner's repositories

**Changes something on this computer only.**

```sh
gthb repos add <repo> [options]
```

| Argument | | What it is |
|---|---|---|
| `repo` | required | the repository as owner/name, such as octo-org/app. |

| Option | What it does |
|---|---|
| `--clone <dir>` | your clone of it on this computer, for later commit history. |

**Example:** `gthb work repos add octo-org/app`, `gthb work repos add octo-org/app --clone ~/code/app`

### `gthb repos list`

list the repositories sync copies

```sh
gthb repos list
```

**Example:** `gthb work repos list`, `gthb work repos list --json`

### `gthb repos show`

a chosen repository as the last sync saw it, with its topics and README

```sh
gthb repos show <repo>
```

| Argument | | What it is |
|---|---|---|
| `repo` | required | the repository as repos list names it, or its id. |

**Example:** `gthb work repos show octo-org/app`, `gthb work repos show octo-org/app --json`

### `gthb repos remove`

stop copying a repository; its issues leave lists and search until added again

**Changes something on this computer only.**

```sh
gthb repos remove <repo>
```

| Argument | | What it is |
|---|---|---|
| `repo` | required | the repository as repos list names it. |

**Example:** `gthb work repos remove octo-org/app`

## `gthb folders`

the repositories whose README sync copies; repos add and repos remove choose them

### `gthb folders list`

list the folder ids sync imports

```sh
gthb folders list [query]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

**Returns:** selected folder — id, name, path; every field: gthb commands info folders list

**Example:** `gthb personal folders list`

## `gthb status`

show the last sync, imported documents and pending work

```sh
gthb status
```

**Example:** `gthb personal status`

## `gthb documents`

read the READMEs synced to this computer

### `gthb documents list`

list the synced READMEs with their repositories

```sh
gthb documents list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many documents to return. Default: `50`. |
| `--page <n>` | which page to return. Default: `1`. |

**Next usually:** `gthb documents show <document>`, `gthb documents history <document>`, `gthb documents context <document>`

**Example:** `gthb personal documents list`, `gthb personal documents list tag:budget`, `gthb personal documents list person:PERSON_UID --limit 10`

### `gthb documents show`

show an imported document's text, tabs and metadata

```sh
gthb documents show <document>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | a README's id (readme-<repository id>) or a search hit's document: ref. |

**Example:** `gthb personal documents show DOC_ID`, `gthb personal documents show document:42 --offline`

### `gthb documents export`

write an imported document to a new Markdown file

**Changes something on this computer only.**

```sh
gthb documents export <document> [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | a README's id (readme-<repository id>) or a search hit's document: ref. |

| Option | What it does |
|---|---|
| `--output <file>` | path of the Markdown file to write; an existing file is refused. |

**Example:** `gthb personal documents export DOC_ID --output notes.md`

### `gthb documents history`

list the versions of a document kept in the local copy, or show one with --revision

```sh
gthb documents history <document> [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | a README's id (readme-<repository id>) or a search hit's document: ref. |

| Option | What it does |
|---|---|
| `--revision <n>` | show the text of this version. |

**Example:** `gthb personal documents history DOC_ID`, `gthb personal documents history DOC_ID --revision 3`

### `gthb documents context`

show a document with its tags, relationships, notes, memories and editors

```sh
gthb documents context <document>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |

**Example:** `gthb personal documents context DOC_ID`

## `gthb changes`

list the documents the sync added, changed, removed or brought back, newest first

```sh
gthb changes [options]
```

| Option | What it does |
|---|---|
| `--since <time>` | from this time: an ISO 8601 time, today, yesterday, or 30m, 2h, 1d ago. Default: `1d`. |
| `--until <time>` | up to this time, in the same forms. |
| `--event <events>` | only these, comma separated: added, changed, restored, deleted, unavailable, unsynced. |
| `--limit <n>` | how many changes to return. Default: `50`. |
| `--page <n>` | which page to return. Default: `1`. |

**Example:** `gthb personal changes`, `gthb personal changes --since 7d --event deleted,unavailable`

## `gthb search`

search imported documents by words, and by meaning when indexed

```sh
gthb search <query> [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | required | words to look for, and fields such as tag: and date: that every hit must match. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many results to return. Default: `20`. |
| `--page <n>` | which page to return. Default: `1`. |
| `--exact` | match the words exactly: no word forms, no meaning. |

**Example:** `gthb personal search budget`, `gthb personal search "quarterly plan" --exact --limit 5`

## `gthb catalog`

browse stored GitHub files and folders offline

### `gthb catalog import`

put cached file and folder metadata into the shared database

**Changes something on this computer only.**

```sh
gthb catalog import
```

**Example:** `gthb personal catalog import --offline`

### `gthb catalog show`

show stored metadata and the stable file or folder reference

```sh
gthb catalog show <file>
```

| Argument | | What it is |
|---|---|---|
| `file` | required | GitHub file or folder id, or its URL. |

**Next usually:** `gthb documents show <document>`, `gthb documents history <document>`, `gthb documents context <document>`

**Example:** `gthb personal catalog show FILE_ID --offline`

### `gthb catalog list`

list cached files and folders using metadata queries

```sh
gthb catalog list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | metadata query: kind, mime, name, parent, person, tag; AND, OR, NOT. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many entries to return (at most 1000). Default: `50`. |
| `--page <n>` | which page to return. Default: `1`. |

**Next usually:** `gthb documents show <document>`, `gthb documents history <document>`, `gthb documents context <document>`

**Example:** `gthb personal catalog list "parent:FOLDER_ID AND kind:file" --offline`

### `gthb catalog search`

search cached names, descriptions, types and observed people

```sh
gthb catalog search <query> [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | required | metadata query: kind, mime, name, parent, person, tag; AND, OR, NOT. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many entries to return (at most 1000). Default: `50`. |
| `--page <n>` | which page to return. Default: `1`. |

**Next usually:** `gthb documents show <document>`, `gthb documents history <document>`, `gthb documents context <document>`

**Example:** `gthb personal catalog search "budget AND person:Rin*" --offline`

### `gthb catalog tree`

show the cached hierarchy below a folder or all selected roots

```sh
gthb catalog tree [folder] [options]
```

| Argument | | What it is |
|---|---|---|
| `folder` | optional | GitHub folder id or URL; defaults to the explicitly selected profile's roots. |

| Option | What it does |
|---|---|
| `--depth <n>` | maximum descendant depth, from 0 to 50. Default: `5`. |

**Example:** `gthb personal catalog tree --offline`, `gthb personal catalog tree FOLDER_ID --depth 3 --offline`

### `gthb catalog tags`

add owner tags to cached files or folders

#### `gthb catalog tags list`

list local tags on a cached file or folder

```sh
gthb catalog tags list <file> [query]
```

| Argument | | What it is |
|---|---|---|
| `file` | required | GitHub file or folder id, or its URL. |
| `query` | optional | field:value terms that narrow the list — the fields are below. |

**Returns:** document tag — tag; every field: gthb commands info catalog tags list

**Example:** `gthb personal catalog tags list FOLDER_ID --offline`

#### `gthb catalog tags add`

add local tags on a cached file or folder

**Changes something on this computer only.**

```sh
gthb catalog tags add <file> <tags>
```

| Argument | | What it is |
|---|---|---|
| `file` | required | GitHub file or folder id, or its URL. |
| `tags` | required | local tag names. |

**Example:** `gthb personal catalog tags add FOLDER_ID project --offline`

#### `gthb catalog tags remove`

remove local tags on a cached file or folder

**Changes something on this computer only.**

```sh
gthb catalog tags remove <file> <tags>
```

| Argument | | What it is |
|---|---|---|
| `file` | required | GitHub file or folder id, or its URL. |
| `tags` | required | local tag names. |

**Example:** `gthb personal catalog tags remove FOLDER_ID project --offline`

## `gthb tags`

label imported documents; labels survive a sync

### `gthb tags list`

list a document's tags

```sh
gthb tags list <document> [query]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `query` | optional | field:value terms that narrow the list — the fields are below. |

**Returns:** document tag — tag; every field: gthb commands info tags list

**Example:** `gthb personal tags list DOC_ID`

### `gthb tags add`

tag a document

**Changes something on this computer only.**

```sh
gthb tags add <document> <tags>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `tags` | required | one or more tags. |

**Example:** `gthb personal tags add DOC_ID budget q3`

### `gthb tags remove`

untag a document

**Changes something on this computer only.**

```sh
gthb tags remove <document> <tags>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `tags` | required | one or more tags. |

**Example:** `gthb personal tags remove DOC_ID budget q3`

## `gthb relationships`

connect a document to people, projects, notes and other references

### `gthb relationships list`

list a document's relationships

```sh
gthb relationships list <document> [query]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `query` | optional | field:value terms that narrow the list — the fields are below. |

**Returns:** document relationship — id, from, to, kind, role, confirmed, origin; every field: gthb commands info relationships list

**Example:** `gthb personal relationships list DOC_ID`

### `gthb relationships add`

connect a document to another reference

**Changes something on this computer only.**

```sh
gthb relationships add <document> <reference> [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `reference` | required | what it connects to, such as person:<uid>, project:<id> or note:<id>. |

| Option | What it does |
|---|---|
| `--kind <kind>` | how the two relate. One of: `links-to`, `about`, `evidence`, `created-from`, `related-to`, `assigned-to`. Default: `related-to`. |
| `--role <role>` | the part the reference plays, in a word or two. |
| `--reason <text>` | why the two are connected. |

**Example:** `gthb personal relationships add DOC_ID project:PROJECT_ID --kind about`, `gthb personal relationships add DOC_ID person:PERSON_UID --kind assigned-to --role reviewer`

### `gthb relationships remove`

remove one of a document's relationships

**Changes something on this computer only.**

```sh
gthb relationships remove <document> <relationship-id>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `relationship-id` | required | id, as relationships list prints it. |

**Example:** `gthb personal relationships remove DOC_ID LINK_ID`

## `gthb notes`

write notes about an imported document

### `gthb notes add`

write a note about a document

**Changes something on this computer only.**

```sh
gthb notes add <document> <text> [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `text` | required | the note's text. |

| Option | What it does |
|---|---|
| `--title <title>` | a title for the note. |

**Returns:** note — ref, id, source, folder_id, path, title, text, revision, and 18 more; every field: gthb commands info notes add

**Next usually:** `gthb notes show <document> <note>`, `gthb notes edit <document> <note> <text>`, `gthb notes remove <document> <note>`

**Example:** `gthb personal notes add DOC_ID "Check the numbers" --title Review`

### `gthb notes list`

list a document's notes

```sh
gthb notes list <document> [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many notes to return. Default: `50`. |
| `--page <n>` | which page to return. Default: `1`. |

**Returns:** note — ref, id, source, folder_id, path, title, text, revision, and 18 more; every field: gthb commands info notes list

**Next usually:** `gthb notes show <document> <note>`, `gthb notes edit <document> <note> <text>`, `gthb notes remove <document> <note>`

**Example:** `gthb personal notes list DOC_ID`, `gthb personal notes list DOC_ID text:review --limit 10`

### `gthb notes show`

show one note

```sh
gthb notes show <document> <note>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `note` | required | note:<id> reference, as notes list prints it. |

**Returns:** note — ref, id, source, folder_id, path, title, text, revision, and 18 more; every field: gthb commands info notes show

**Next usually:** `gthb notes edit <document> <note> <text>`, `gthb notes remove <document> <note>`

**Example:** `gthb personal notes show DOC_ID note:NOTE_ID`

### `gthb notes edit`

replace a note's text

**Changes something on this computer only.**

```sh
gthb notes edit <document> <note> <text> [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `note` | required | note:<id> reference, as notes list prints it. |
| `text` | required | the note's new text. |

| Option | What it does |
|---|---|
| `--revision <n>` | revision from notes show; a newer note is not overwritten. |

**Returns:** note — ref, id, source, folder_id, path, title, text, revision, and 18 more; every field: gthb commands info notes edit

**Next usually:** `gthb notes show <document> <note>`, `gthb notes remove <document> <note>`

**Example:** `gthb personal notes edit DOC_ID note:NOTE_ID "Numbers checked" --revision 2`

### `gthb notes remove`

delete one note

**Changes something on this computer only.**

```sh
gthb notes remove <document> <note>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `note` | required | note:<id> reference, as notes list prints it. |

**Example:** `gthb personal notes remove DOC_ID note:NOTE_ID`

## `gthb memories`

keep what was learned from a document, with evidence; an agent's stay proposed

### `gthb memories add`

record a memory about a document

**Changes something on this computer only.**

```sh
gthb memories add <document> <text> [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `text` | required | what to remember. |

| Option | What it does |
|---|---|
| `--scope <scope>` | whose memory it is: personal or work. One of: `personal`, `work`. |
| `--kind <kind>` | what kind of memory it is. One of: `summary`, `digest`, `preference`. Default: `summary`. |
| `--supersedes <ref>` | a memory:<id> about the same document that this one replaces. |

**Example:** `gthb personal memories add DOC_ID "The team prefers async reviews" --scope work --kind preference`

### `gthb memories list`

list a document's memories

```sh
gthb memories list <document> [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many memories to return. Default: `50`. |

**Returns:** memory — ref, id, kind, text, subject, author, model, confidence, and 16 more; every field: gthb commands info memories list

**Example:** `gthb personal memories list DOC_ID scope:work`, `gthb personal memories list DOC_ID kind:preference status:confirmed`

### `gthb memories show`

show one memory

```sh
gthb memories show <document> <memory>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `memory` | required | memory:<id> reference, as memories list prints it. |

**Example:** `gthb personal memories show DOC_ID memory:MEMORY_ID`

### `gthb memories confirm`

confirm a proposed memory as true

**Changes something on this computer only.**

```sh
gthb memories confirm <document> <memory>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `memory` | required | memory:<id> reference, as memories list prints it. |

**Example:** `gthb personal memories confirm DOC_ID memory:MEMORY_ID`

### `gthb memories stale`

mark a memory as out of date

**Changes something on this computer only.**

```sh
gthb memories stale <document> <memory>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `memory` | required | memory:<id> reference, as memories list prints it. |

**Example:** `gthb personal memories stale DOC_ID memory:MEMORY_ID`

### `gthb memories search`

search a document's memories by words

```sh
gthb memories search <document> <query>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `query` | required | words to look for, and scope:personal or scope:work — the fields are below. |

**Returns:** memory — ref, id, kind, text, subject, author, model, confidence, and 16 more; every field: gthb commands info memories search

**Example:** `gthb personal memories search DOC_ID reviews scope:work`, `gthb personal memories search DOC_ID 'reviews OR retros -weekly'`

### `gthb memories extract`

send a document's text to the model and show the memories it proposes

**Changes something in the service.**

```sh
gthb memories extract <document> [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |

| Option | What it does |
|---|---|
| `--scope <scope>` | whose memories they become: personal or work. One of: `personal`, `work`. |
| `--tab <id>` | send only this tab of the document. |
| `--yes` | save the proposals, each with its quote and the document's version. |

**Example:** `gthb personal memories extract DOC_ID --scope work`, `gthb personal memories extract DOC_ID --scope work --yes`

## `gthb facts`

what happened, as a document shows it; an agent's stay proposed until confirmed

### `gthb facts add`

record a fact a document shows

**Changes something on this computer only.**

```sh
gthb facts add <document> <statement> [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `statement` | required | the fact, in one sentence. |

| Option | What it does |
|---|---|
| `--type <type>` | what kind of fact it is. One of: `fact`, `statement`, `question`, `decision`, `promise`. Default: `fact`. |
| `--scope <scope>` | whose fact it is: personal or work. One of: `personal`, `work`. |
| `--supersedes <ref>` | a decision only: the decision this one replaces. |
| `--occurred-time <time>` | when it happened, as the evidence shows, ISO 8601; a time without a zone is read in this computer's zone, a date alone as its midnight. |

**Example:** `gthb personal facts add DOC_ID "Budget approved" --type decision --scope work`

### `gthb facts list`

list a document's facts

```sh
gthb facts list <document> [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many facts to return. Default: `50`. |

**Returns:** fact — ref, id, kind, text, status, project, subject, occurred_at, and 17 more; every field: gthb commands info facts list

**Example:** `gthb personal facts list DOC_ID status:proposed`, `gthb personal facts list DOC_ID kind:decision`

### `gthb facts show`

show one fact

```sh
gthb facts show <document> <fact>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `fact` | required | fact:<id> reference, as facts list prints it. |

**Example:** `gthb personal facts show DOC_ID fact:FACT_ID`

### `gthb facts confirm`

confirm a proposed fact; a decision it supersedes stops holding

**Changes something on this computer only.**

```sh
gthb facts confirm <document> <fact>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `fact` | required | fact:<id> reference, as facts list prints it. |

**Example:** `gthb personal facts confirm DOC_ID fact:FACT_ID`

### `gthb facts reverse`

an accepted decision no longer holds, and nothing replaced it

**Changes something on this computer only.**

```sh
gthb facts reverse <document> <fact>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `fact` | required | fact:<id> reference, as facts list prints it. |

**Example:** `gthb personal facts reverse DOC_ID fact:FACT_ID`

## `gthb identities`

the GitHub accounts seen on a document, and the people they belong to

### `gthb identities list`

list the people GitHub shows for a document

```sh
gthb identities list <document> [query]
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `query` | optional | field:value terms that narrow the list — the fields are below. |

**Returns:** document identity — remote_id, provider, role, person; every field: gthb commands info identities list

**Example:** `gthb personal identities list DOC_ID`

### `gthb identities link`

record that a GitHub account belongs to a known person

**Changes something on this computer only.**

```sh
gthb identities link <document> <github-id> <person>
```

| Argument | | What it is |
|---|---|---|
| `document` | required | GitHub file or folder id or URL in the local catalog, or a document:<n> ref. |
| `github-id` | required | GitHub account id, as identities list prints it. |
| `person` | required | person:<uid> reference of someone already known. |

**Example:** `gthb personal identities link DOC_ID GITHUB_ID person:PERSON_UID`

## `gthb sync`

bring the tracker's copy in the local store up to date: repos, users, states, labels, projects, milestones, issues and comments that changed since the last sync, or everything with --rescan; once a day it also finds what the tracker deleted, and says when it next will. Open issues assigned to you become your tasks, and close when the issue is done, canceled, a duplicate, deleted or goes to someone else. It also imports what changed in the chosen document folders, answered under documents; a part that fails leaves the other's answer. A run stops before its deadline or --max-pages and the next one goes on from there

**Changes something on this computer only.**

```sh
gthb sync [options]
```

| Option | What it does |
|---|---|
| `--rescan` | list everything again, issues and documents, dropping a round in progress; a rescan of the documents starts their walk over each time, so run it once and continue with a plain sync. |
| `--allow-deletions <count>` | let this run mark deleted up to this many of what its full list no longer has, when the guard holds it. |
| `--max-pages <pages>` | at most this many requests for the issues in this run, and as many for the documents. |
| `--embed` | also index new issues, projects and comments and the documents' pending text for meaning search, with a model already downloaded. |

**Returns:** tracker documents sync — provider, account, state, complete, synced, gaps, progress, deletions, and 6 more; every field: gthb commands info sync

**Example:** `gthb work sync`, `gthb work sync --rescan`

## `gthb issues`

the tracker's issues as last synced: state, team, project, assignee and labels

### `gthb issues list`

issues copied from the tracker, newest change first; run sync to bring them up to date

```sh
gthb issues list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | rows per page, 1–500. Default: `50`. |
| `--page <n>` | which page, starting at 1. Default: `1`. |

**Returns:** tracker issue — kind, external_id, deleted; every field: gthb commands info issues list

**Example:** `gthb work issues list type:started`, `gthb work issues list label:Bug assignee:none --json`

### `gthb issues show`

one issue with its state, assignee and comments

```sh
gthb issues show <issue>
```

| Argument | | What it is |
|---|---|---|
| `issue` | required | the issue's key (ENG-12), id or tracker: ref. |

**Returns:** tracker issue detail — kind, external_id, deleted; every field: gthb commands info issues show

**Example:** `gthb work issues show ENG-12`

### `gthb issues search`

find issues, projects and comments in the copy by their words, and by meaning once sync --embed built their vectors

```sh
gthb issues search <words> [options]
```

| Argument | | What it is |
|---|---|---|
| `words` | required | every word must match, in any form and any order; a word of four letters or more finds the words it begins; "a phrase" in quote marks inside the query keeps its words together; a question finds what holds some of its words. |

| Option | What it does |
|---|---|
| `--limit <n>` | rows per page, 1–500. Default: `50`. |
| `--page <n>` | which page, starting at 1. Default: `1`. |

**Returns:** tracker hit — kind, external_id, deleted; every field: gthb commands info issues search

**Example:** `gthb work issues search invoice currency`, `gthb work issues search "why do refunds round wrong?"`

### `gthb issues assign`

make an issue the owner's task, whoever it is assigned to: the task points at the issue and shows its key and title, which each sync keeps current; the same issue again answers its existing task

**Changes something on this computer only.**

```sh
gthb issues assign <issue> [options]
```

| Argument | | What it is |
|---|---|---|
| `issue` | required | the issue's key (ENG-12), id or tracker: ref. |

| Option | What it does |
|---|---|
| `--due <time>` | when it is due: an ISO 8601 time, a day, today, or 3d from now. |

**Returns:** tracker issue task — task_id, issue, created, key; every field: gthb commands info issues assign

**Example:** `gthb work issues assign ENG-12 --due 2026-12-01`

### `gthb issues context`

one issue with its newest comments, relations and what the copy lacks

```sh
gthb issues context <issue>
```

| Argument | | What it is |
|---|---|---|
| `issue` | required | the issue's key (octo-org/app#12), id or tracker: ref. |

**Example:** `gthb work issues context octo-org/app#12`, `gthb work issues context octo-org/app#12 --json`

## `gthb projects`

the tracker's projects: status, lead, teams and target date

### `gthb projects list`

projects copied from the tracker, newest change first

```sh
gthb projects list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | rows per page, 1–500. Default: `50`. |
| `--page <n>` | which page, starting at 1. Default: `1`. |

**Returns:** tracker project — kind, external_id, deleted; every field: gthb commands info projects list

**Example:** `gthb work projects list`, `gthb work projects list archived:include`

## `gthb milestones`

each repository's milestones: number, start, end and when completed

### `gthb milestones list`

milestones copied from the tracker, newest change first

```sh
gthb milestones list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | rows per page, 1–500. Default: `50`. |
| `--page <n>` | which page, starting at 1. Default: `1`. |

**Returns:** tracker sprint — kind, external_id, deleted; every field: gthb commands info milestones list

**Example:** `gthb work milestones list`, `gthb work milestones list archived:include`

## `gthb users`

the tracker's users, each with the person the store knows by the same e-mail

### `gthb users list`

users copied from the tracker, newest change first

```sh
gthb users list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | rows per page, 1–500. Default: `50`. |
| `--page <n>` | which page, starting at 1. Default: `1`. |

**Returns:** tracker user — kind, external_id, deleted; every field: gthb commands info users list

**Example:** `gthb work users list`, `gthb work users list archived:include`

## `gthb states`

each team's workflow states and their type

### `gthb states list`

states copied from the tracker, newest change first

```sh
gthb states list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | rows per page, 1–500. Default: `50`. |
| `--page <n>` | which page, starting at 1. Default: `1`. |

**Returns:** tracker state — kind, external_id, deleted; every field: gthb commands info states list

**Example:** `gthb work states list`, `gthb work states list archived:include`

## `gthb labels`

the tracker's labels

### `gthb labels list`

labels copied from the tracker, newest change first

```sh
gthb labels list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | rows per page, 1–500. Default: `50`. |
| `--page <n>` | which page, starting at 1. Default: `1`. |

**Returns:** tracker label — kind, external_id, deleted; every field: gthb commands info labels list

**Example:** `gthb work labels list`, `gthb work labels list archived:include`

## `gthb doctor`

the state this installation is in, without connecting unless --online

```sh
gthb doctor [options]
```

| Option | What it does |
|---|---|
| `--online` | also connect once and read the account; sends nothing. |

**Example:** `gthb doctor`, `gthb doctor --json`

### `gthb doctor reports`

problem reports

#### `gthb doctor reports show`

what a problem report holds; writes nothing

```sh
gthb doctor reports show
```

**Example:** `gthb doctor reports show`

#### `gthb doctor reports create`

write a problem report to a file, and say where to send it

**Changes something on this computer only.**

```sh
gthb doctor reports create [options]
```

| Option | What it does |
|---|---|
| `--run <id>` | the run the report is about; the newest failed one if not given. |
| `--output <file>` | where to write it; a new file in this directory if not given. |

**Example:** `gthb doctor reports create --output ./problem-report.json`

## `gthb skill`

the instructions an agent is given for this tool

### `gthb skill show`

print SKILL.md — `gthb skill install` puts it where Claude Code, Codex, Gemini CLI and OpenClaw look for it, and where Hermes does on request; --for prints the copy already there

```sh
gthb skill show [name] [options]
```

| Argument | | What it is |
|---|---|---|
| `name` | optional | a part of this skill, or a skill shipped for a task: api-users-2, api-users-1, api-teams, api-security-advisories, api-secret-scanning-2, api-secret-scanning-1, api-search, api-repos-7, api-repos-6, api-repos-5, api-repos-4, api-repos-3, api-repos-2, api-repos-1, api-reactions, api-rate-limit, api-pulls-2, api-pulls-1, api-projects-2, api-projects-1, api-private-registries, api-packages-2, api-packages-1, api-orgs-4, api-orgs-3, api-orgs-2, api-orgs-1, api-oidc, api-migrations, api-meta, api-licenses, api-issues-3, api-issues-2, api-issues-1, api-interactions, api-hosted-compute, api-gitignore, api-emojis, api-dependency-graph, api-dependabot-2, api-dependabot-1, api-copilot, api-copilot-spaces, api-codespaces-2, api-codespaces-1, api-codes-of-conduct, api-code-security, api-code-scanning-2, api-code-scanning-1, api-code-quality, api-classroom, api-checks, api-campaigns, api-billing, api-apps, api-agents, api-agent-tasks, api-agent-merge, api-agent-automations, api-activity-2, api-activity-1, api-actions-6, api-actions-5, api-actions-4, api-actions-3, api-actions-2, api-actions-1, api. |

| Option | What it does |
|---|---|
| `--for <agents>` | print the copy installed for these agents instead of this version's. One of: `claude`, `agents`. |

**Example:** `gthb skill show`

### `gthb skill install`

write SKILL.md to \~/.claude/skills/github-cli/ (Claude Code) and \~/.agents/skills/github-cli/ (Codex, Gemini CLI, OpenClaw); --for hermes also has Hermes read \~/.agents/skills, which changes Hermes's own settings, so all leaves it out

**Changes something on this computer only.**

```sh
gthb skill install [options]
```

| Option | What it does |
|---|---|
| `--for <agents>` | which agents to install for. One of: `claude`, `agents`, `hermes`, `all`. Default: `all`. |

**Example:** `gthb skill install --for agents`

### `gthb skill status`

for each place `gthb skill install` writes to, and for the copy Hermes reads: the path, the version installed there, and whether it is current, stale, missing or unversioned

```sh
gthb skill status
```

**Example:** `gthb skill status`, `gthb skill status --json`

## `gthb mcp`

serve this profile to an agent over MCP and set it up — `claude mcp add gthb -- gthb <profile> mcp serve`

### `gthb mcp serve`

serve this profile to an agent over MCP, on stdin and stdout — `claude mcp add gthb -- gthb <profile> mcp serve`; `gthb mcp serve --profiles a,b` or `--profiles all` serves those profiles from one server and each tool asks which

**Changes something in the service.**

```sh
gthb mcp serve [options]
```

| Option | What it does |
|---|---|
| `--permission <key=level>` | make a permission stricter for this server only, like api.list=deny; it never loosens the profile; repeat for more keys. |
| `--profiles <names\|all>` | serve several profiles from one server instead of one: names, comma-separated, or all for every profile. |
| `--http` | serve over HTTP on 127.0.0.1 for ChatGPT and Claude in the browser, behind your tunnel; the profile's permissions decide. |
| `--port <port>` | the local port for --http (default 8765). |
| `--public-url <url>` | the tunnel's https address the browser apps use, e.g. https://<name>.ts.net or https://<name>.ts.net/tg. |

**Example:** `gthb personal mcp serve`, `gthb mcp serve --profiles work,personal`, `gthb personal mcp serve --http --public-url https://laptop.example.ts.net`

### `gthb mcp revoke`

forget every login `mcp serve --http` gave a browser app, of this profile or of the server `--profiles` names; each app must log in again

**Changes something on this computer only.**

```sh
gthb mcp revoke [options]
```

| Option | What it does |
|---|---|
| `--profiles <names\|all>` | serve several profiles from one server instead of one: names, comma-separated, or all for every profile. |

**Example:** `gthb personal mcp revoke`, `gthb mcp revoke --profiles all`

### `gthb mcp server`

start, stop and check `mcp serve --http` in the background; status shows the login code for a browser app

#### `gthb mcp server start`

start `mcp serve --http` apart from this shell and answer once it listens, with its login code

**Changes something on this computer only.**

```sh
gthb mcp server start [options]
```

| Option | What it does |
|---|---|
| `--port <port>` | the local port (default 8765). |
| `--public-url <url>` | the tunnel's https address the browser apps use, e.g. https://<name>.ts.net or https://<name>.ts.net/tg. |
| `--permission <key=level>` | make a permission stricter for this server only; repeat for more keys. |
| `--profiles <names\|all>` | the server of several profiles that `mcp serve --profiles` serves: names, comma-separated, or all. |

**Example:** `gthb personal mcp server start --public-url https://laptop.example.ts.net`

#### `gthb mcp server stop`

stop `mcp serve --http` — only one that `mcp server start` started

**Changes something on this computer only.**

```sh
gthb mcp server stop [options]
```

| Option | What it does |
|---|---|
| `--profiles <names\|all>` | the server of several profiles that `mcp serve --profiles` serves: names, comma-separated, or all. |

**Example:** `gthb personal mcp server stop`

#### `gthb mcp server status`

whether `mcp serve --http` runs, on which port and address, the login code for a new browser app, and the apps logged in

```sh
gthb mcp server status [options]
```

| Option | What it does |
|---|---|
| `--profiles <names\|all>` | the server of several profiles that `mcp serve --profiles` serves: names, comma-separated, or all. |

**Example:** `gthb personal mcp server status --json`

### `gthb mcp config`

print the mcpServers entry for Claude Desktop, Cursor and others, with full paths; writes nothing

```sh
gthb mcp config [options]
```

| Option | What it does |
|---|---|
| `--permission <key=level>` | make a permission stricter for this server only, like api.list=deny; it never loosens the profile; repeat for more keys. |
| `--profiles <names\|all>` | serve several profiles from one server instead of one: names, comma-separated, or all for every profile. |

**Example:** `gthb personal mcp config`, `gthb mcp config --profiles all`

### `gthb mcp add`

add this profile's local MCP server to Codex or Claude Code

**Changes something on this computer only.**

```sh
gthb mcp add <client> [options]
```

| Argument | | What it is |
|---|---|---|
| `client` | required | codex or claude-code. |

| Option | What it does |
|---|---|
| `--allow-writes` | acknowledge that this profile offers writing tools. |
| `--permission <key=level>` | make a permission stricter for this server only, like api.list=deny; it never loosens the profile; repeat for more keys. |

**Example:** `gthb personal mcp add codex --allow-writes`

### `gthb mcp check`

check this profile's local MCP handshake and tool list

```sh
gthb mcp check [options]
```

| Option | What it does |
|---|---|
| `--permission <key=level>` | make a permission stricter for this server only, like api.list=deny; it never loosens the profile; repeat for more keys. |

**Example:** `gthb personal mcp check`

## `gthb upgrade`

upgrade gthb with the package manager that installed it; --check only looks

**Changes something on this computer only.**

```sh
gthb upgrade [options]
```

| Option | What it does |
|---|---|
| `--check` | say whether a newer version exists, and install nothing. |

**Example:** `gthb upgrade --check`

## `gthb config`

the settings in force, and where each one came from

### `gthb config show`

the profile, the profiles that exist, and each setting with where it came from

```sh
gthb config show
```

**Example:** `gthb personal config show`

### `gthb config set`

save a setting to the configuration file

**Changes something on this computer only.**

```sh
gthb config set <setting> <value> [options]
```

| Argument | | What it is |
|---|---|---|
| `setting` | required | one of: limit, timeout_ms, color, record, record_input, keep_runs_for_days, keep_successful_runs_for_days, keep_store_runs_for_days, runs_size_limit_mb, permissions, requests_per_minute, search_reranker, embedding_provider, embedding_model, embedding_base_url, embedding_dims, models, update_check, skill_hint, search_stemmers.cyrillic, search_stemmers.latin, owner_languages, crm.<provider>:<account>.links, crm.<provider>:<account>.company-types, crm.<provider>:<account>.scope, crm.<provider>:<account>.unassigned, crm.<provider>:<account>.self, crm.<provider>:<account>.stage-tasks, crm.<provider>:<account>.activities, crm.<provider>:<account>.files.max_files, crm.<provider>:<account>.files.max_file_mb, crm.<provider>:<account>.files.max_run_mb, crm.<provider>:<account>.files.run_minutes, crm.<provider>:<account>.files.days, crm.<provider>:<account>.files.max_total_mb. |
| `value` | required | a number, true or false; for a group tg:work,max:Alice,email:me@x. |

| Option | What it does |
|---|---|
| `--defaults` | change what every profile gets, rather than this profile. |

**Example:** `gthb personal config set limit 20`

### `gthb config unset`

remove a setting from the configuration file

**Changes something on this computer only.**

```sh
gthb config unset <setting> [options]
```

| Argument | | What it is |
|---|---|---|
| `setting` | required | one of: limit, timeout_ms, color, record, record_input, keep_runs_for_days, keep_successful_runs_for_days, keep_store_runs_for_days, runs_size_limit_mb, permissions, requests_per_minute, search_reranker, embedding_provider, embedding_model, embedding_base_url, embedding_dims, models, update_check, skill_hint, search_stemmers.cyrillic, search_stemmers.latin, owner_languages, crm.<provider>:<account>.links, crm.<provider>:<account>.company-types, crm.<provider>:<account>.scope, crm.<provider>:<account>.unassigned, crm.<provider>:<account>.self, crm.<provider>:<account>.stage-tasks, crm.<provider>:<account>.activities, crm.<provider>:<account>.files.max_files, crm.<provider>:<account>.files.max_file_mb, crm.<provider>:<account>.files.max_run_mb, crm.<provider>:<account>.files.run_minutes, crm.<provider>:<account>.files.days, crm.<provider>:<account>.files.max_total_mb. |

| Option | What it does |
|---|---|
| `--defaults` | change what every profile gets, rather than this profile. |

**Example:** `gthb personal config unset limit`

### `gthb config migrate`

write each setting the file lacks at its default, keeping yours

**Changes something on this computer only.**

```sh
gthb config migrate
```

**Example:** `gthb config migrate`

### `gthb config repair`

fix broken JSON syntax in the settings file — comments, a missing or extra comma, unquoted keys, single quotes, missing closing brackets at the end — keeping every value, with a backup beside it; refuses anything with more than one reading and changes nothing then

**Changes something on this computer only.**

```sh
gthb config repair [options]
```

| Option | What it does |
|---|---|
| `--dry-run` | say what it would fix, and change nothing. |

**Example:** `gthb config repair`, `gthb config repair --dry-run`

## `gthb runs`

recorded runs — what this tool did, and when

### `gthb runs list`

recorded runs, newest first

```sh
gthb runs list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many to show. |
| `--page <n>` | which page, starting at 1. |

**Returns:** run — run_id, command, started_at, status, cli_version, profile, started_at_local, completed_at, and 25 more; every field: gthb commands info runs list

**Example:** `gthb personal runs list --limit 10`

### `gthb runs show`

one run: what it was, how it ended, and every event it logged

```sh
gthb runs show <run-id> [options]
```

| Argument | | What it is |
|---|---|---|
| `run-id` | required | an id from `gthb runs list`. |

| Option | What it does |
|---|---|
| `--problems` | only failed responses, warnings and crashes. |

**Returns:** run details — run_id, command, started_at, status, cli_version, directory, event_count, events, and 24 more; every field: gthb commands info runs show

**Example:** `gthb personal runs show run-101`

### `gthb runs path`

the directory holding one run

```sh
gthb runs path <run-id>
```

| Argument | | What it is |
|---|---|---|
| `run-id` | required | an id from `gthb runs list`. |

**Returns:** run location — path; every field: gthb commands info runs path

**Example:** `gthb personal runs path run-101`

## `gthb store`

the shared local store every WireCat tool reads

### `gthb store info`

the store file: where it is, its size, its schema against the one this tool speaks, which tools used it and how many rows it holds, by provider, chat kind, account, year (UTC) and attachment kind, over every account; changes nothing

```sh
gthb store info
```

**Returns:** store info — path, exists, schema, opens, error, bytes, journal_mode, pages, and 12 more; every field: gthb commands info store info

**Example:** `gthb personal store info`

### `gthb store recover`

check every page and search index of the store, say what is damaged, what it means and the commands that recover it; changes nothing

#### `gthb store recover run`

copy every readable row into a new file with the sqlite3 program, rebuild the search indexes, mentions and vector index, check it, and put it in place of the store; the damaged file is kept beside it. Refuses while a WireCat timer or process has the store

**Changes something on this computer only.**

```sh
gthb store recover run
```

**Example:** `gthb personal store recover run`

### `gthb store migrate`

bring the store up to this build's schema, then normalize, index and stem the messages and notes stored before it

**Changes something on this computer only.**

```sh
gthb store migrate [options]
```

| Option | What it does |
|---|---|
| `--no-backup` | migrate even when no rollback copy can be written; older tools then cannot open the store again. |

**Returns:** store migration — path, exists, from, to, normalized, indexed, terms, stemmed, and 2 more; every field: gthb commands info store migrate

**Example:** `gthb personal store migrate`

## Códigos de salida

Decide según el código, no según el texto: el texto puede cambiar, el código no.

| Code | When |
|---|---|
| `0` | it worked |
| `2` | `validation_error` |
| `3` | `configuration_error` |
| `4` | `authentication_error` |
| `5` | `permission_error` |
| `6` | `not_found` |
| `7` | `confirmation_required` |
| `8` | `rate_limited` |
| `9` | `timeout` |
| `10` | `network_error` |
| `11` | `provider_error` |
| `12` | `provider_unavailable` |
| `13` | `invalid_response` |
| `14` | `outcome_unknown` |
| `15` | `conflict` |
| `130` | `cancelled` |
| `1` | anything else |
