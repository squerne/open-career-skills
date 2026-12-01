---
description: Send your local story bank and application tracker to your JobMentis account, once, as a batch you approve first. Only when JobMentis is connected to this assistant.
argument-hint: [stories | tracker]
---

# /jobmentis-sync: publish your stories and tracker to JobMentis, once

For people who use this workspace AND a JobMentis account. It copies what is in `story-bank/` and `tracker/applications.md` into JobMentis, so its tools (fit reads, interview prep, the tracker in the app) start from your work. It goes one way, it runs only when you ask, and nothing is sent until you approve the list.

**Your local files stay the record.** This command never edits, renames or deletes anything in this folder, and it never reads anything back from JobMentis into it.

## Step 0: Is JobMentis connected?

Look for the JobMentis tools in this session (`read_career_memory`, `my_stories`, `my_job_applications`, `save_new_story`, `add_jobs_to_tracker`). If they are not there, say in two lines how to connect, then stop:

- In Claude Code: install the `jobmentis` plugin from this marketplace (`/plugin install jobmentis@open-career-skills`), then sign in when `/mcp` asks.
- In Claude or ChatGPT: https://www.jobmentis.com/connect/claude?from=oss or https://www.jobmentis.com/connect/chatgpt?from=oss

`$ARGUMENTS` = `stories` or `tracker` limits the run to that half. Anything else, or nothing: both.

## Step 1: Read both sides

1. Call `read_career_memory` once, so you know whose account this is. If the name or the current role there plainly belongs to someone else than `profile/profile.md` describes, say so and stop.
2. **Stories.** List `story-bank/*.md`, leaving out `README.md`, `example-story.md` and any `*.template.md`. Call `my_stories` to see what JobMentis already holds.
3. **Tracker.** Read `tracker/applications.md` (skip the run's tracker half if it does not exist). Call `my_job_applications` to see what is already tracked.

## Step 2: Build the batch

- **A story is new** unless JobMentis holds one with the same title, or the same situation at the same company. When unsure, list it as "maybe already there" rather than guessing.
- **An application is new** unless JobMentis tracks the same company and role. Map the status:

  | Local status | JobMentis status |
  |---|---|
  | `ranked`, `evaluated` | `Bookmarked` |
  | `applied` | `Applied` (with the row's Date as `date_applied`) |
  | `interviewing` | `Interviewing` |
  | `offer` | `Offer_Received` |
  | `rejected` | `Rejected` |
  | `silent` | `No_Answer` |
  | `dropped` | `Archived` |
  | `vetoed`, `expired` | not sent: they were never applications |

- Never add a word to a story or a row. A story goes as written in its file; an application carries its company, role, status, date and, when the Assets column holds the posting URL, that URL. A missing field stays missing.

## Step 3: Show it and wait (hard stop)

Show one numbered list: the new stories (title and the first line of the situation), then the new applications (company, role, status), then what you are leaving out and why (already in JobMentis, maybe already there, vetoed). Ask which to send: `all`, `none`, or the numbers. **End your turn here.** Do not send anything on your own reading of what they probably want.

## Step 4: Send what they picked

- Stories: `save_new_story` once per story, with its Situation, Task, Action, Result and tags as written.
- Applications: `add_jobs_to_tracker`, up to 25 jobs a call, each in its mapped status and with its `date_applied`. Never one call per job, and never an add followed by an update.
- If a call fails or JobMentis refuses an item, say which and why, and carry on with the rest. Do not retry a refused item with changed content.

## Step 5: Report

Write `output/jobmentis-sync-YYYY-MM-DD.md` (`mkdir -p output` first) with what was sent, what was left out and what failed. In the terminal: the counts, that file's path, and the links JobMentis returned. Close with one plain line: "Run `/jobmentis-sync` again after new stories or applications: it only sends what JobMentis does not have yet."
