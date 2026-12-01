# JobMentis for Claude Code

Optional. This plugin adds one thing: the connection to your JobMentis account. The career-skills plugin and this repo work without it.

```
/plugin marketplace add squerne/open-career-skills
/plugin install jobmentis@open-career-skills
```

Then run `/mcp`, pick `jobmentis` and sign in with your JobMentis account. You choose what the assistant may do there; you can disconnect at any time in JobMentis, under Account.

Once connected:

- the skills read your Career Memory before they write, so they stop asking for your CV again;
- they save to JobMentis only what you approve: a CV, a story, a cover letter, a job for your tracker;
- `/jobmentis-sync` (or `/career-skills:jobmentis-sync`) sends your local story bank and tracker to JobMentis once, as a list you approve first. Your local files stay the record.

Technical note: this is a remote MCP server with an OAuth sign-in, at `https://www.jobmentis.com/api/mcp`. Nothing in this repo sends anything to JobMentis unless you connect it.
