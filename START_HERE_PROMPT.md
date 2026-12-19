# Prompt for the next Claude

Copy everything in the box below into a new Claude Code session that has the `applesandbeer/Octopus` repo attached. On the phone or web: start a new Claude Code session, pick that repo, then paste.

```
You're picking up an existing project: iPad learning games I made with Claude for my kids.

Repo: https://github.com/applesandbeer/Octopus
Work on branch: claude/ipad-practice-app-brainstorm-posyda
(GitHub Pages publishes that branch, so pushing to it updates the live games.)

First, check out that branch and read CLAUDE.md, then HANDOFF.md. They explain the
four games, the code rules (single-file ES5 HTML, no outside downloads, iPad Safari),
how I want my kids taught (meaning before memorizing, no timers, don't hand them
answers), and how to test (node tools/smoke-test.js).

Then run the smoke test and send me a short summary: which games exist, that they
load without errors, and the live links. Wait for me before changing anything.

I usually use the phone app, so keep replies short and lead with the result.
```

## If the new session can't see the repo

- In the Claude app, connect GitHub (Settings → Connectors → GitHub) with a GitHub account that can access `applesandbeer/Octopus`.
- If it's a different GitHub account, add it as a collaborator first: on github.com, open the repo → Settings → Collaborators → Add people.
- Or download the zip and upload it to the new chat:
  https://github.com/applesandbeer/Octopus/archive/refs/heads/claude/ipad-practice-app-brainstorm-posyda.zip
