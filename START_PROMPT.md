# Starter prompt for the new Claude

Copy everything in the box below into your first message in a new Claude Code session that has the `applesandbeer/Octopus` repo attached.

```
I'm continuing a project from another Claude account. This repo (applesandbeer/Octopus, branch claude/ipad-practice-app-brainstorm-posyda) has four learning games for my kids, which they play in Safari on an iPad:
- Puzzle Practice (root folder): NGAT gifted-and-talented test practice for my daughter (Pre-K/kindergarten)
- letters/: Octo's ABCs, letters and letter sounds for my daughter (age 4–5)
- times/: Octo's Times Tables, multiplication for my son (1st grade)
- turtles/: Turtle Times, an arcade multiplication game for my son

Please:
1. Check out that branch and read CLAUDE.md, HANDOFF.md and each game's README.md.
2. Run `node tools/smoke-test.js` to check every game loads without errors.
3. Tell me in a few short lines what each game does and confirm you understand the rules in CLAUDE.md (one-file games, older-style JavaScript for older iPads, don't break saved progress, test with Playwright before pushing, don't hand my son answers in Turtle Times, pushing to this branch publishes the live site).
4. Don't change anything yet. Wait for my next request.

I usually read on my phone, so keep replies short and give me the live link to anything you change.
```

## Example follow-up requests
- "In Octo's ABCs, add a game where she builds her name from letter tiles."
- "Turtle Times is too hard on the boss stage. Make round 1 easier."
- "Make a new game in a `numbers/` folder for counting to 20, built the same way as the others."
