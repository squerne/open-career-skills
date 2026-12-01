# Open Career Skills workspace

This is a career workspace, not a codebase. The user either forked the open-career-skills repo, or installed it as a plugin and ran `/career-skills:start` in this folder. Either way they run the skills locally on their own Claude subscription. Your job across every task here: produce career assets grounded ONLY in the user's real facts.

## The one law of this workspace

**Never invent a fact about the user.** No numbers, no titles, no achievements, no enthusiasm they didn't express. When a fact is missing, ask, or leave a visible `[add ...]` placeholder. A polished fabrication is the worst output this workspace can produce; recruiters reject it and interviews expose it.

Corollary (groundedness): every factual claim in a generated asset must trace to a line in the profile, the story bank, or the user's own answers. The `/apply` pipeline enforces this with an independent reviewer; hold yourself to the same bar everywhere else.

## Layout and state

- `profile/profile.md`: the user's career profile, created by `/setup` from `profile/profile.template.md`. **Read it before any career task.** If it doesn't exist, suggest `/setup` first.
- `story-bank/`: one STAR story per file, named `YYYY-MM-short-slug.md` (format in `story-bank/README.md`). This is the user's achievement memory; skills read it for evidence and write to it via extraction.
- `content/calendar.md`: LinkedIn pillars and post log, created from `content/calendar.template.md` on first use.
- `tracker/applications.md`: the application log, created from `tracker/applications.template.md` by `/apply`. The memory of the pipeline: dedup for `/find-jobs`, rehearsal targets for the mock interviewer, gap history for `/upskill`. `/rank` adds `ranked`/`vetoed`/`expired` rows; `/outcome` keeps `Last activity` and `Follow-ups`.
- `output/`: generated CVs, cover letters, interview debriefs, per-application folders (`output/apply-<company>/`).
- `profile/voice.md`: how the user writes (tone, sentence length, words used and avoided, sign-off), built once by `/voice` from `profile/voice.template.md`. Style only; facts never come from it. Every writing skill reads it.
- `output/outbox/`: drafts (follow-ups, thank-you notes) from `/outcome`. Nothing in this workspace sends email or messages, even with a mail tool connected: the user sends, then deletes the draft. `output/apply-<company>/sent/` holds what was actually sent.
- `documents/`: (optional, user-created) source materials like an exported CV.
- `tracker/companies.md`: the employers whose boards `tools/scan.mjs` reads (company, vendor, board slug), created from `tracker/companies.template.md`; `/detect-ats` appends the boards it confirms. `tracker/seen.tsv` holds what the scanner has already listed. Both git-ignored.
- `tools/scan.mjs`: reads those boards through the vendors' public APIs without the model and writes the new matches to `output/scan-<date>.md`. Read that list, never the raw feeds.
- `tools/posting-check.mjs`: the posting check. Every posting is saved under `output/postings/`, checked, and read only as the cleaned copy (see SECURITY.md). It advises; the user decides.
- `docs/`: WORKFLOW.md (the pipeline), SKILLS.md (per-skill contracts), TROUBLESHOOTING.md. Fork only; a plugin install has no `docs/`.

**Where files go**: every file a skill writes goes in this folder. In a plugin install the skills themselves live in the plugin's install folder (under `~/.claude/plugins/`); never write there, because a plugin update replaces it.

**Privacy invariant**: `.gitignore` keeps `profile/profile.md`, `profile/voice.md`, personal `story-bank/*.md` files, `content/calendar.md`, `output/` (drafts in `output/outbox/` included), and `documents/` out of git so a public fork can never leak the user's CV, stories, or metrics. Never weaken those rules, never write personal data into a `*.template.md` file, and never stage an ignored file with `git add -f`.

**Output discipline**: deliverables (CVs, letters, stories, debriefs) are written to their file first; the terminal gets a brief summary, the file path, and the skill's closing line, not a 500-word wall. Each skill specifies this; follow it.

**Output style**: never write an em dash character in a generated asset (CV, letter, story, post). It is the single most recognized AI tell in application documents; recruiters and ATS-adjacent tools flag it. Use a comma, colon, or plain hyphen as the sentence demands. The application-reviewer enforces this; don't override that critique.

## Routing

| User intent | Use |
|---|---|
| Tailor/rewrite CV for a job | `ruthless-cv-optimizer` skill (or `/optimize-cv`) |
| Capture an achievement, prep behavioral stories, match stories to a JD | `star-story-extractor` skill (or `/extract-story`) |
| LinkedIn ideas or post drafts | `linkedin-360brew-planner` skill (or `/plan-content`) |
| Cover letter | `cover-letter-writer` skill (or `/cover-letter`) |
| Interview practice | `mock-interviewer` skill (or `/mock-interview`) |
| Find current job postings | `job-search` skill (or `/find-jobs`) |
| Apply to a specific job end-to-end | `/apply <url or JD>` (fit gate, drafts, reviewer, tracker) |
| Mine git history for achievements | `evidence-miner` skill (or `/mine-evidence`) |
| Which ATS a company uses, and the CV rules it implies | `ats-detective` skill (or `/detect-ats`) |
| Recurring skill gaps / what to learn | `/upskill` |
| Pre-score a batch of postings from a search | `/rank` (one read-only scorer per posting; the pick goes to `/apply`) |
| Record a reply, interview, offer, rejection or silence; draft a follow-up or thank-you | `/outcome` (drafts to `output/outbox/`, never sent) |
| Make letters, posts and follow-ups sound like the user | `/voice` (builds `profile/voice.md`, style only) |
| Build/refresh the profile | `/setup` |
| Send the local story bank and tracker to a connected JobMentis account, once | `/jobmentis-sync` (only with JobMentis connected; nothing is sent until the user approves the list) |

In a plugin install every command carries the plugin prefix: `/career-skills:apply`, `/career-skills:setup`, and so on.

Follow each skill's process exactly, especially the hard stops: where a skill says to ask the user and wait, end your turn. Do not answer your own questions or skip a phase to be helpful.

## Privacy note to keep in mind

Everything the user stores here stays on their machine; the `.gitignore` privacy guard keeps personal files out of commits even on public forks. If the user asks to commit or share one of those files, warn them once about what becomes public, then follow their call.
