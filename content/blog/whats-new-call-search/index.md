---
title: "Find a call by its title, a participant or an employee, and get Attio meetings with transcripts"
description: "Beeline finds a call by its title and a participant's name, and Bitrix24 searches the portal for any employee's calls by date and length and copies only the one you pick. Attio meetings come with their transcripts and show on the deal, and Asterisk now follows the shared transcription setting."
seoTitle: "Call search by title or person, and Attio transcripts"
seoDescription: "Find a Beeline call by title or participant, search Bitrix24 calls of any employee by date and length, and see Attio meetings with transcripts on the deal."
date: 2026-12-12
tags: [release-notes, search]
cover: ./cover.jpg
coverAlt: "Calls find. On light lilac paper, a terminal with call search commands, and an ink cat in a blue apron hangs from the bottom edge"
author: viacheslav-ptsarev
draft: false
---

You can now find a call even when you don't remember what was said in it. In Beeline a call is found by its title and a participant's name, in Bitrix24 you can go through an employee's calls on the portal for the days you need and copy just one, and Attio meetings arrive with their transcripts and land on the deal. Your agent uses the same commands, so you can ask it to "find the call with the client about the delivery last week" too.

On 4 Dec I wrote about recording rules and the shared transcription setting. But before any rule can run, the call has to be found and copied to your computer. Part of this was already in the Releases topic in Telegram, here it is in more detail and with commands.

## Beeline: by title and by participant

`search meetings` used to look only at the words in the transcript. Now it also looks at the call's title and the participants' names, and it corrects a typo to the nearest spelling your calls have.

```sh
beeline work search meetings "delivery"
```

Transcript hits come first, then hits in the title and names. Within each group a whole word ranks above the start of a word, and the start of a word above a piece of 3 or more letters in the middle. If you want whole words only, there is `exact:`. A query with `OR`, `-word` or `from:` still searches only the transcript text, as before.

A call is found by a name only when the participant is linked to a person in WireCat, a bare phone number can't be found by a name.

`search meetings` searches the calls already copied to your computer and needs no network. If a call isn't there yet, `meetings sync --query` asks Beeline and copies only what matches the query, for example the calls of certain days

```sh
beeline work meetings sync --query 'started_at:[2026-11-20 TO 2026-11-25]'
```

This query is about the call itself (date, length, title), not about the words spoken. The text comes after `meetings transcribe`, and then the call is found by its words too.

## Bitrix24: portal calls by employee and date

A normal sync copies only your calls or the calls of the people you chose in the settings. But sometimes you need a colleague's call, and copying the whole department's calls for it is too much. Now you can find that call right on the portal

```sh
b24 work users list
b24 work meetings list --backend server 'manager:10365 started_at:[2026-11-20 TO 2026-11-25] duration_ms>20000'
b24 work meetings sync --meeting 85746065432
```

The first command shows the employees with their ids. The second finds on the portal the calls of employee 10365 on those days that are longer than 20 seconds, and saves nothing. Each row has a `provider_id`, the call's id in Bitrix24 (CALL_ID), and the third command copies just that call.

`manager:` takes only an id for now, you can't search by an employee's name. The portal returns the newest calls first and no more than a few pages per search, so if the answer says the list may be incomplete, narrow the dates. There is no "only with a recording" filter yet.

The portal shows only what the webhook's user may see. You need the `telephony` scope, and the employee who made the webhook needs the right to view call statistics. If they may see only their own calls, they will find only their own. The search needs no `api` permission. Searching and copying only read - WireCat places no calls and doesn't touch your lines. A call's recording stays on the portal until you turn on downloading (`download_recordings`).

The same versions also put the employee's name on a call, and the title now says Incoming call or Outgoing call instead of the client's number, so the number doesn't go to a model with every prompt. Calls you copied before keep the old title until `meetings sync --rescan`. In a stereo recording the channels are labelled Manager and Client. It's a guess based on who spoke first, and since 0.36.3 a recording that starts in the middle of a conversation keeps Channel 1 and Channel 2, so the roles don't get swapped.

## Attio: meetings with what was said in them

If Attio's built-in recorder records your meetings (it joins Zoom, Google Meet and Microsoft Teams), WireCat copies these meetings together with what was said in them. A meeting goes on the people and companies who took part and on their deals. `deals show` lists a deal's meetings, and `search all` finds a deal by a word said in a call. This came out back in late November, but I never wrote about it on its own.

It is one setting. Replace the id in the example with your workspace's id from `attio work session status --check --json`

```sh
attio work config set crm.attio:0f3c1a2b-0000-4000-8000-000000000000.activities on
attio work sync
```

Only you can turn it on, an agent is refused. The Attio token also needs the `meeting:read` and `call_recording:read` scopes. Without `meeting:read` no meetings are copied, and everything else is copied as usual. The same setting copies the notes and tasks on deals, people and companies, which need `note:read` and `task:read`.

Call recording in Attio comes with the Pro plan and up. A transcript arrives only for a call whose recording is finished, and a long call keeps its first 20,000 characters, roughly 20 minutes of talk. Attio's meetings API is still in beta, so things may still change on their side.

## Asterisk: the shared transcription setting

On 4 Dec Zoom, Beeline and Bitrix24 used the shared transcription setting (`wcat models speech`), and Asterisk transcribed the way its profile said. Asterisk 0.17.0 came out the same day, and now it follows the shared setting too. A value set in the profile itself still wins, and only you can change these settings.

When a call fails to transcribe, the error now says what transcribed it and which command fixes it. And if the key is refused, the service's account runs out of money or the service can't be reached, transcription stops at that call instead of failing every next one in turn. Since 0.17.1 `meetings transcribe --offline` refuses to send audio to a service, even when the profile is set to one.

## How to get it

In WireCat Desktop click **Update all** on the Tools page. In a terminal each tool has its own command

```sh
beeline upgrade
b24 upgrade
attio upgrade
pbx upgrade
```

| Tool | What's new | Version |
| --- | --- | --- |
| Beeline | search by title and participant | 0.10.0 |
| Bitrix24 | portal call search, employee name, Manager and Client | 0.36.2 |
| Bitrix24 | Channel 1 and Channel 2 for a recording that starts mid-conversation | 0.36.3 |
| Attio | meetings with transcripts | 0.8.0 |
| Asterisk | shared transcription setting | 0.17.0 |

More in the docs for [Attio](https://github.com/WireCatLabs/attio-cli/blob/main/docs/usage.md) and [Bitrix24 calls](https://github.com/WireCatLabs/bitrix24-cli/blob/main/docs/calls.md) and in the CHANGELOGs of [Beeline](https://github.com/WireCatLabs/beeline-cli/blob/main/CHANGELOG.md), [Bitrix24](https://github.com/WireCatLabs/bitrix24-cli/blob/main/CHANGELOG.md), [Attio](https://github.com/WireCatLabs/attio-cli/blob/main/CHANGELOG.md) and [Asterisk](https://github.com/WireCatLabs/asterisk-cli/blob/main/CHANGELOG.md).

If you search for calls in some other way and something is missing, say search by an employee's name in Bitrix24, tell me in [Discord](https://discord.gg/DebENqbRrJ).
