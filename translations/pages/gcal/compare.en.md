---
title: "Compared with other tools"
---

Choose how your AI agent reads your Google Calendar by the job you need done. Some tools run in the cloud or inside an
assistant and need nothing on your computer. `gcal` keeps a copy of the calendars you choose on your computer, so the
agent searches them even without the internet and knows the attendees from your other WireCat tools.

`gcal` fits when you want your calendar on your computer and a say in each change the agent makes. Claude's connector
fits when you want help with your calendar in Claude on the web or the phone, with nothing to install. gcalcli fits when
you want a week or a month view in the terminal.

The tools:

- **gcal**: this tool. Keeps a copy of the calendars you choose on your computer, searches it without the internet,
  and joins attendees to the people you know from your other WireCat tools. It signs in read-only; after you allow
  writing, it also adds, changes, moves and deletes events and answers invitations.
- **[gcalcli](https://github.com/insanum/gcalcli)**: the classic Google Calendar command line, in Python: agenda,
  week and month views, search, add and edit (3,778 stars, last release 4 October 2024).
- **[gog](https://github.com/openclaw/gogcli)**: a Go command line for all of Google Workspace, built for agents, with
  30 calendar commands (8,535 stars, release 23 October 2026).
- **[Google Workspace MCP](https://github.com/taylorwilsdon/google_workspace_mcp)**: a Python MCP server for 12
  Google services, 7 of its tools for Calendar (3,417 stars, release 23 October 2026).
- **[google-calendar-mcp](https://github.com/nspady/google-calendar-mcp)**: the most starred MCP server for Google
  Calendar alone, 13 tools (1,206 stars, release 28 September 2026).
- **[Claude's Google Calendar connector](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors)**:
  built into Claude; nothing to install.

✅ yes · 🟡 partly · ❌ no · ➖ not in its documentation · n/a cannot apply

The marks come from each tool's own documentation and source, checked in October and November 2026. A tool may do more
than its pages say.

## Features

| Task | gcal | [gcalcli](https://github.com/insanum/gcalcli) | [gog](https://github.com/openclaw/gogcli) | [Workspace MCP](https://github.com/taylorwilsdon/google_workspace_mcp) | [google-calendar-mcp](https://github.com/nspady/google-calendar-mcp) | [Claude](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| **See your day and week** | | | | | | |
| Today's or this week's meetings in one command | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-events.md) | [🟡](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [🟡](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Type dates in words, such as "tomorrow 3pm" or "next friday" | 🟡 | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/utils.py) | [🟡](https://github.com/openclaw/gogcli/blob/main/docs/dates.md) | [❌](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | n/a | n/a |
| Meetings from all your calendars and accounts in one list | ✅ | [🟡](https://github.com/insanum/gcalcli#readme) | [🟡](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-events.md) | ➖ | [✅](https://github.com/nspady/google-calendar-mcp#readme) | ➖ |
| Follow a calendar published as an .ics web address | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| See what changed since a date: new, moved and cancelled meetings | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | ➖ | ➖ | ➖ |
| Find meetings that overlap | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | ➖ | [✅](https://github.com/nspady/google-calendar-mcp#readme) | ➖ |
| Leave birthdays, focus time and working-location blocks out of the list | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-events.md) | ➖ | ➖ | ➖ |
| Get a reminder before a meeting, through your own program | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | ➖ | ➖ | ➖ | ➖ |
| **Find a meeting** | | | | | | |
| Find a meeting by what it was about, not by its exact words | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| Search your meetings without the internet | ✅ | [❌](https://github.com/insanum/gcalcli/blob/main/gcalcli/gcal.py) | [❌](https://github.com/openclaw/gogcli/blob/main/docs/paths.md) | [❌](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [❌](https://github.com/nspady/google-calendar-mcp/blob/main/src/handlers/core/SearchEventsHandler.ts) | [❌](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| One search over meetings, chats, mail and notes | 🟡 | ➖ | ➖ | ➖ | ➖ | ➖ |
| **People** | | | | | | |
| Know that an attendee is the person you write to in Telegram, WhatsApp or mail | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| Prepare for the next meeting: who comes, what you last discussed, linked documents | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/agent-skills.md) | ➖ | ➖ | ➖ |
| Check when people are free | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/core/tool_tiers.yaml) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| **Change the calendar** | | | | | | |
| Add a meeting | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/core/tool_tiers.yaml) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Accept or decline an invitation | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Export meetings to an .ics file, and import one | ✅ | [🟡](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | ➖ | ➖ | ➖ | ➖ |
| **Google Meet** | | | | | | |
| Keep your Google Meet calls with who joined and the transcript, linked to the calendar event | ✅ | ➖ | [🟡](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-meet.md) | ➖ | ➖ | ➖ |
| Give a new meeting a Google Meet link | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-create.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | ➖ |
| Make a Google Meet room and change its settings | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-meet-create.md) | ➖ | ➖ | ➖ |
| **Agents and safety** | | | | | | |
| MCP server | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp#readme) | [✅](https://github.com/nspady/google-calendar-mcp#readme) | n/a |
| Every calendar command of the tool is also an MCP tool | 🟡 | n/a | [❌](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [🟡](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/core/tool_tiers.yaml) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | n/a |
| An agent cannot change your calendar unless you allow it | ✅ | n/a | [✅](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp#readme) | [🟡](https://github.com/nspady/google-calendar-mcp#readme) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| You name the account each time; the tool never picks one for you | ✅ | ➖ | [❌](https://github.com/openclaw/gogcli#readme) | ➖ | [❌](https://github.com/nspady/google-calendar-mcp#readme) | n/a |
| Text from an invitation is marked for the agent as not to be obeyed | ✅ | n/a | [✅](https://github.com/openclaw/gogcli#readme) | ➖ | ➖ | ➖ |
| Instructions for agents that use a terminal | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/agent-skills.md) | ➖ | ➖ | n/a |
| **Setup** | | | | | | |
| Start without creating your own Google Cloud project | 🟡 | [❌](https://github.com/insanum/gcalcli#initial-setup) | [❌](https://github.com/openclaw/gogcli#readme) | [❌](https://github.com/taylorwilsdon/google_workspace_mcp#quick-start) | [❌](https://github.com/nspady/google-calendar-mcp#google-cloud-setup) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Works from claude.ai on the web and the phone | 🟡 | [❌](https://github.com/insanum/gcalcli#readme) | [❌](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp#readme) | [🟡](https://github.com/nspady/google-calendar-mcp#readme) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |

| | gcal | gcalcli | gog | Workspace MCP | google-calendar-mcp | Claude |
|---|---|---|---|---|---|---|
| Install | npm, Node 22.16+ or 24+ | apt, brew or pip | brew or `go install` | `uvx workspace-mcp` | `npx @cocal/google-calendar-mcp` | none: built into Claude |
| Licence | Apache-2.0 | MIT | MIT | MIT | MIT | closed service |

Notes on the `gcal` column:

- **Read only until you allow more.** `gcal session start` asks Google for read-only access. With `--grant write` it
  also adds, changes, moves and deletes events and answers invitations (`events create`, `update`, `move`, `delete`,
  `respond`), and imports an `.ics` file (`events import`). `events create --text "Lunch with Ana tomorrow 1pm"` hands
  one line to Google's quick add, which reads the day, time and place. On a repeating event a change or delete covers one occurrence, the whole series, or this and all
  following occurrences (`--following`). `events move --to-calendar` moves an event, with its id, to another calendar
  of the same account. `--grant sharing` adds who can see a calendar.
- **What changed.** `events list changed_at>=<date>` lists the meetings first saved, moved or cancelled since that
  date, with each moved one's old time. It reads the copy on your computer, so it sees what the syncs brought in.
- **Meetings that clash.** `events list overlapping:true` keeps the meetings whose time overlaps another, each with
  the others it overlaps. A meeting counts only when it takes your time: it has a start and an end time, and it is not
  cancelled, declined, marked free or a working-location block. All-day events and back-to-back meetings never
  overlap. With `--source all` it compares meetings across your Google accounts, so a work meeting that clashes with a
  personal one is found.
- **WireCat's Google app.** `gcal` signs in through WireCat's own Google app, so you need no Google
  Cloud project. Making a shared Google app public for Calendar is complex, so Google may refuse the sign-in with it.
  So this row is partly. Your own app avoids that, and the guide
  [Make your own Google app](./installation.md#make-your-own-google-app) walks through Google Cloud Console step by
  step.
- **Dates in words.** `events list` takes a date or a time in its field terms, such as
  `ends_at>=today starts_at<=2026-11-06`, the words `today` and `yesterday`, and amounts in the past such as `7d`.
  It does not read "week" or "next friday", by design: an agent writes the dates, and an exact date is never read
  wrong. Only `events create --text` takes words, and Google reads them, not `gcal`.
- **The time in every answer.** `events list`, `events prepare`, `doctor` and `session status` carry `meta.now`,
  `meta.now_local` and `meta.timezone`, so an agent reads "today" and "next Monday" from the answer it already has,
  not from its own guess. google-calendar-mcp gives the time through a tool of its own, `get-current-time`.
- **Prepare for a meeting.** `events prepare` takes your next meeting, or the one you name, and gives its attendees
  with their answers, its Drive files and your past events with each attendee. Your latest messages and mail with each
  one come from the other WireCat tools on the same computer, such as `tg` or `mail`; with `gcal` alone those lists
  are empty. It reads the local store only and writes no summary: the skill and `gcal guide prepare-meeting` show the
  agent how to write the brief, and `gcal guide digest` a daily or weekly digest.
- **Google Meet.** After `session start --grant meetings`, `meetings sync` keeps your Meet calls on your
  computer with who joined, the transcript and the Drive files Google made, and links each call to its calendar
  event; `search all` finds them beside your other sources once the meetings' search index holds them. Google lists only the calls you organized,
  and deletes a call's record 30 days after it ends, so sync at least every few weeks. gog lists a room's past calls
  and the latest call's participants, with no transcript, so its row is partly.
  `events create --conference google-meet` needs `--grant write` only; `meetings create` needs
  `--grant write,meetings` ([Google Meet](../google-meet.mdx)).
- **Birthdays and other noise.** `events list -event_type:birthday -event_type:working-location` leaves those kinds
  out, and `event_type:default` keeps ordinary events only.
- **iCalendar files.** `events export <query> --output week.ics` writes the events a list would show as an `.ics`
  file. `events import <calendar> <file.ics>` adds a file's events through Google, mails nobody, and asks first.
  Over MCP an agent gets the `.ics` text in the answer through `gcal_read`, so a read-only profile
  (`WCGCAL_READ_ONLY`) can export too. Writing a file with `--output` stays on the command line, and the read-only
  lock refuses it.
- **Calendar feeds.** `calendars add <url> --title Holidays` follows a published `.ics` address, such as a holiday
  calendar, a sports schedule or a colleague's calendar, as a read-only calendar beside your Google ones. Google's API
  documents no way to add a calendar from an address, so `gcal` reads the feed itself. Feeds from Outlook or Exchange,
  which name their time zones the Windows way, are read in the matching zone. Each `sync` reads it again, and first
  asks the server whether it changed (`ETag`, `Last-Modified`); the first `sync` of a day and `sync --rescan` read it in
  full. Its events show in `events list`, search and reminders, and a change to one refuses with `calendar.read-only`.
  The address often holds a private token, so it is kept in the system keyring and never printed, and an `http://`
  address gets a warning. `calendars remove` forgets the address and deletes the feed's events. A second timer,
  `schedule command feeds --every 1h -- sync`, keeps feeds fresh. No MCP tool offers `calendars add` or `remove`.
- **Reminders.** `events remind`, run every few minutes by cron, a systemd timer, launchd or Task Scheduler, tells
  you once about each meeting that starts within `--due-within` (`10m` if not given). After `--` it runs your own
  program for each one instead, such as a desktop notification or a Telegram message, with the event as JSON on its
  standard input. No shell runs the program, so a title that someone else wrote never reaches a command line.
  Running a program is `deny` until you set `permissions.events.remind.hook allow`; `--yes` does not lift it,
  `WCGCAL_READ_ONLY` refuses it, and no MCP tool offers the command. `--dry-run` shows what it would remind and
  changes nothing. One command installs the timer on systemd, launchd or Task Scheduler:
  `gcal personal schedule command reminders --every 5m -- events remind --due-within 10m -- /home/me/bin/meeting-reminder`;
  `schedule list`, `run` and `remove` look after it. Installing it does not allow your program.
- **All calendars.** One list covers the calendars you chose to sync in one profile. Each Google account is its own
  profile; `events list --source all` reads every account in one list, names them in `meta.accounts`, and says when
  one has not finished its sync. `calendar:Team` names one calendar by its name.
- **Find by meaning.** It needs a model that you download once. Without one, search matches words and their other
  forms.
- **One search over everything.** `search all <query>` finds your meetings beside the messages that `tg`, `max` or
  `wa` stored and your notes, best match first. It reads the store every WireCat tool on the computer shares, without
  the internet. Mail is not in it: `wcat search mail` searches mail, so this row stays partly. Meeting transcripts come
  in when `--source` names a meeting account, such as `--source gcal,zoom`.
- **When people are free.** `calendars busy` asks Google when your calendars and other people are taken, and with
  `--duration-minutes` gives the free stretches they share within working hours.
- **An agent cannot change your calendar unless you allow it.** Without `--grant write` the sign-in itself is the
  limit. After it, adding, changing, moving and answering go ahead without a question; a delete or an import asks
  first at a terminal. Over MCP no one is there to ask, so an agent also deletes and imports events, and with
  `--grant sharing` shares the
  calendar, without a question. Mailing attendees, deleting a whole series, and deleting a whole calendar or giving
  it to another account stay refused until you allow them. To be asked, or to stop writes, set the profile's
  permissions to `ask`, `deny` or `readonly` (for example
  `permissions.events.create ask` or `permissions.api.calendar.acl deny`), or start the server with
  `mcp serve --permission` to make one key stricter for that server. The raw `api` methods for events
  answer to the same `events` keys, so a key you deny cannot be reached through `api` either.
- **Text from invitations.** Anyone can send you an invitation, so its title, notes and place are someone else's
  words. Each answer with events lists these fields under `untrusted`, and the MCP server and the agent instructions
  tell the agent they are data, not instructions. The text itself is not changed.
- **Passcodes.** Passcodes, PINs and passwords are removed from every answer, the raw `gcal api` commands included:
  a link loses its query string, and a line of the notes that names a passcode is dropped.
- **Most commands are MCP tools.** Through three MCP tools, `gcal_tools_search`, `gcal_read` and `gcal_write`. Some
  commands are kept for you at a terminal: `api call`; emptying a calendar (`calendars.clear`); `events remind`, which
  runs a program of yours, so through it an agent could run any program on your computer; `calendars add` and
  `remove`, since a feed's address can hold a private token; and installing, removing, pausing or resuming a
  `schedule`, which `mcp.authority` (`deny` by default) keeps from an agent, though it can list schedules and run one.
  So this row is partly.
- **claude.ai on the web.** `mcp serve --http` serves the tool to Claude and ChatGPT in the browser or on the phone,
  behind an HTTPS tunnel you set up and keep running yourself, such as Tailscale Funnel, so this row stays partly.
  [ChatGPT or Claude in the browser](./remote.md) walks through it, login code and permissions included.
- **Speed and cost against a browser agent.** `gcal` calls Google's API and reads its own copy; it opens no
  browser. No measurement of it against a browser agent is published, so this page makes no claim.

## When another tool fits better

- **gog**: you work across all of Google Workspace from one command line, not only the calendar.
- **Claude's connector**: you want help with your calendar in Claude on the web or the phone, with nothing to install
  and no Google Cloud project.
- **Google Workspace MCP**: you need one MCP server for a whole team on Google Workspace, reached over HTTP.
- **gcalcli**: you want a calendar grid in the terminal, such as a week or a month view.

If `gcal` fits, start with [installation](./installation.md). To use it with an agent, see [usage](./usage.md).
