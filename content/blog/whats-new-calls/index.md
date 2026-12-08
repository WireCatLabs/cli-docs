---
title: "After a call, its summary lands in your CRM, Notion or notes folder by itself"
description: "WireCat's recording rules now run. A new call or meeting recording goes through your prompt, and the summary and tasks go out as a CRM comment, a Notion page or a file in a folder. WireCat Desktop has a Recordings page for it, and where calls are transcribed is now one shared setting, which Zoom, Beeline and Bitrix24 already follow."
seoTitle: "Call summaries land in your CRM, Notion or notes folder"
seoDescription: "After a call or meeting, WireCat runs the recording through your prompt and sends the summary and tasks to your CRM, Notion or a notes folder by itself."
date: 2026-12-04
tags: [release-notes, ai-agents]
cover: ./cover.jpg
coverAlt: "Calls → CRM. On light lilac paper, a screenshot of the call recordings page, and an ink cat in a blue apron peeks over the top edge"
author: viacheslav-ptsarev
draft: false
---

You talk to a client, and a little later a short summary of the call is on the contact in your CRM, and the tasks from the conversation are in HubSpot or Attio. Nobody typed anything. Recording rules do this for your calls and meetings.

A rule takes new recordings from Beeline, Zoom, Google Meet and others, runs the transcript through your prompt and sends the result as a CRM comment, a Notion page or a Markdown file in a folder, for example an Obsidian vault. The summary stays in WireCat either way, and your agent finds it in search next to your messages and mail.

On 3 Dec I wrote that rules could only be saved for now. They now run and send their results, and WireCat Desktop has a Recordings page for them.

## A rule: which recordings, what to do with them, where to send the result

A rule has 3 parts. Sources are the tools and profiles whose recordings it takes, for example `beeline` with the profile `work`. Steps are a prompt and the model that runs it. And places, where the result goes.

There are 5 ready prompts in English and Russian, for example a call summary, a CRM note or meeting minutes. You can change them or write your own. A prompt is a Liquid template that gets the transcript, the participants, the client and so on.

By default a step uses the model you chose in WireCat as the shared AI model. You can also leave a step to your agent. Then WireCat calls no model, and the step waits until your agent fills it in. Claude Code or Codex reads the prompt and writes the answer when you ask it to, or on a schedule:

```bash
wcat recordings list status:pending
wcat recordings show meeting:1/42
wcat recordings update meeting:1/42 "sales calls" summary --file answer.json
```

This way you need no separate API key if you already pay for an agent.

In Desktop you build a rule in the editor on the **Recordings** page, on the **Rules** tab. In a terminal there is `wcat recordings rules create` with a JSON file, and `wcat recordings rules show` prints the whole rule with every default.

![The Rules tab of the Recordings page: the follow ups rule takes Beeline calls, has 2 steps and 4 places for its result, and a daily limit of 1,000,000 tokens](./rules.webp "Processing is off until you turn it on.")

Nothing runs until you turn processing on, with the **Process recordings automatically** switch or with `wcat recordings start`. From then on, every 15 minutes each enabled rule takes the recordings that arrived after you made it. It leaves older recordings alone, `wcat recordings rules run "sales calls" --since 30d` takes them. When a Beeline or Asterisk call has no transcript yet, WireCat asks their tool to make one.

## Where the summary goes

**CRM.** The summary becomes a comment on the client's contact in HubSpot, Attio, Bitrix24 or amoCRM. With `"on": "contact+deal"` it also goes on the deal when the contact has one open deal. Tasks from the call are created in HubSpot and Attio. Bitrix24 and amoCRM take only the comment for now. WireCat uses the contact linked to the person on the call. When the client is unknown, or there is no such contact, or there is more than one, nothing is sent, and the run log says why and which command lists the contacts. You also need the WireCat tool for that CRM, allowed to create activities (comments and tasks), or a background write fails and the run log says which setting to change.

**Notion.** The summary becomes a new page under the page you chose, or a new row in a database.

**Folder.** One Markdown file per recording, plain or in Obsidian format.

Each comment, page or file is sent once. When one place does not take the result, the others still get theirs, and the failed one has a **Retry** button in Desktop (`wcat recordings retry` in a terminal). Sometimes a CRM does not answer within 2 minutes and nobody knows whether the comment got there. WireCat does not send such a write again by itself, so you do not get two identical comments. It asks you to look in the CRM first.

![The run log of one recording: 2 steps done, WireCat got the summary, HubSpot skipped because the client is unknown, Notion failed with a Retry button, and the folder waits for you](./recordings.webp "Each place has its own status, and each error says what to do.")

If sending to a CRM without a look feels risky, turn on **Ask me first** in the rule. Then everything except WireCat itself waits for you on the **Recordings** tab. You see exactly what would go out and click **Send** or **Discard**. And if the agent wrote almost what you need, you can edit the text before sending, and the run log shows it was edited.

![The Edit before sending window for a folder: a call summary and a next step you can change, and a Send button](./edit-proposal.webp "Edit the text and send it, the run log marks it edited.")

Without Desktop, `wcat recordings confirm 7`, `wcat recordings confirm 7 --file edited.md` and `wcat recordings reject 8` do the same.

## How many tokens it uses

Every rule has limits. By default that is 20 recordings and 60,000 tokens per run and 1,000,000 tokens a day. Before a step, WireCat estimates its size, and when the step does not fit in a limit, it stops before it. The recordings left wait for the next run, or for midnight when the daily limit ran out. The error looks like this:

```text
Rule "sales calls": daily token limit reached (18,000 of 19,000 tokens used today)
Why: the next step needs about 1,312 tokens, which would go over 19,000
Fix: wcat recordings rules update "sales calls" --field tokens_per_day=38000
Next: 1 recording waits and runs after the limit resets at 00:00 (in 3 h 20 min)
```

Every processing error says what happened, which command fixes it and what happens next. That matters for a background job, because it usually fails when nobody is watching.

To avoid spending tokens blind, a rule can be tested. **Test rule** in Desktop or `wcat recordings rules test` shows which recordings from the last 7 days the rule would take, about how many tokens they need, and the whole prompt for one recording. Nothing is saved or sent. With `--draft` the model also writes a draft, which costs tokens and sends the transcript to that model.

Background processing cannot ask you anything, so a model that is not local needs `wcat models chats set allowed`. Without it the transcript does not go to that model, and the step stops.

Only you can create, change and run rules. An agent over MCP or in a terminal can only read them.

## One transcription setting instead of one in every profile

Each tool used to set transcription in its own profile. Now there is one shared setting for every WireCat tool, in Desktop the **Transcription** section of Settings. You choose **On this computer** or **A speech service**, which is OpenAI or any service with the same API, including your own. The section says right away whether the audio leaves your computer and for which address.

![The Transcription section in Settings: a speech service is chosen, a warning that audio leaves for api.openai.com, the service address, the gpt-transcribe model and a key in the system keyring](./transcription.webp "You see where the audio goes before you click Save.")

The commands:

```bash
wcat models speech set local
wcat models speech set openai --base-url https://speech.example.com/v1 --model whisper-large-v3
wcat models ai keys set https://speech.example.com
```

You type the key at a hidden prompt and it goes into the system keyring (or a file only you can read when there is no keyring), never into the command's arguments. `keys set` also leaves your chosen AI model alone. Before, saving a key meant choosing the model again. When a tool's profile sets its own transcription, that setting wins over the shared one.

Zoom (0.86.7), Beeline (0.12.1) and Bitrix24 (0.35.0) follow the shared setting now. Asterisk still transcribes the way its profile says. Unless you chose a service yourself, everything is still transcribed locally and nothing leaves your computer.

## How to get it

Desktop offers the update itself. The Recordings page and the Transcription section came in 0.12.8, and 0.12.9 added editing before sending and pages in the recordings list, 50 a page. They need wcat 3.10.19 or newer, and Desktop offers to update it too. In a terminal that is `wcat upgrade`, and Zoom, Beeline and Bitrix24 update with `zm upgrade`, `beeline upgrade` and `b24 upgrade`.

Also, 0.12.7 brought back the button in the update window that opens a terminal with the update command when WireCat is installed from apt.wirecat.dev. You type your password there.

The details are in the [Desktop release notes](https://github.com/WireCatLabs/wirecat-desktop/releases) and the CHANGELOG of [wcat](https://github.com/WireCatLabs/wirecat/blob/main/CHANGELOG.md), [Zoom](https://github.com/WireCatLabs/zoom-cli/blob/main/CHANGELOG.md), [Beeline](https://github.com/WireCatLabs/beeline-cli/blob/main/CHANGELOG.md) and [Bitrix24](https://github.com/WireCatLabs/bitrix24-cli/blob/main/CHANGELOG.md).

If you set up a rule on your own calls, tell me on [Discord](https://discord.gg/DebENqbRrJ) what worked and what was missing.
