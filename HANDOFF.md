# Handoff: moving this project to a new Claude account

Everything about the games lives in this GitHub repo: **https://github.com/applesandbeer/Octopus** (branch `claude/ipad-practice-app-brainstorm-posyda`). Nothing important is stored only in old Claude chats.

- `CLAUDE.md`: the project guide Claude reads automatically (how the games are built, teaching rules, testing, publishing).
- `START_PROMPT.md`: a prompt to paste into the new Claude so it gets up to speed.
- `docs/puzzle-practice.md`: the research on the real test, the decisions made with you, and a code map for Puzzle Practice.
- `tools/smoke-test.js`: checks that every game loads without errors, and that every Puzzle Practice question has exactly one right answer.
- `tools/check-es5.js`: checks that every game uses older-style JavaScript (run `npm install --prefix tools` first).

## What's here

| Game | Live link | Notes |
|---|---|---|
| Puzzle Practice (NGAT test practice) | https://applesandbeer.github.io/Octopus/ | `README.md` |
| Octo's ABCs (letters and sounds, pre-K) | https://applesandbeer.github.io/Octopus/letters/ | `letters/README.md` |
| Octo's Times Tables (1st grade) | https://applesandbeer.github.io/Octopus/times/ | `times/README.md` |
| Turtle Times (arcade times tables) | https://applesandbeer.github.io/Octopus/turtles/ | `turtles/README.md` |

## Steps

1. **Keep the repo where it is (easiest).** The games, links and the kids' saved progress all stay the same. If the new Claude account uses the same GitHub account, there's nothing to move.
2. **Connect GitHub in the new Claude account.** On claude.ai, go to Settings → Connectors (or open Claude Code on the web) and connect GitHub. Make sure the Claude GitHub app can access the `applesandbeer/Octopus` repo.
3. **Start a Claude Code session** with the `applesandbeer/Octopus` repo selected. Pick the branch `claude/ipad-practice-app-brainstorm-posyda` if it asks.
4. **Paste the prompt** from `START_PROMPT.md` as your first message.

### If you use a different GitHub account
- Easiest: add the new GitHub account as a collaborator on this repo (on GitHub: repo → Settings → Collaborators).
- If you move the repo (transfer or a fresh copy), the web addresses change. **Saved progress, stickers, high scores and voice recordings won't carry over**, because they're saved in Safari per web address. You'd also need to turn GitHub Pages on again: repo → Settings → Pages → Deploy from a branch → `claude/ipad-practice-app-brainstorm-posyda`, `/ (root)`. Then re-add the games to the iPad home screen.

### Backup
- Download the whole branch as a zip: https://github.com/applesandbeer/Octopus/archive/refs/heads/claude/ipad-practice-app-brainstorm-posyda.zip
- `Octopus-games.zip` (sent in an earlier chat) is a full copy that includes the history.

Upload either zip to a new Claude session, or unzip it into a new repo, if GitHub access is ever a problem.

## How we got here

1. **Puzzle Practice** (root): practice for the Naglieri (NGAT) test HISD uses, made "just like the test":
   - It matches the look of the examples on Houston ISD's parent-presentation slide and rebuilds those three examples exactly.
   - Each part has a wordless how-to animation, 3 practice questions, then 40 questions with a 30-minute limit and no feedback, then a review screen.
   - It stays at kindergarten level: "put together" puzzles and counting by 2s were removed.
   - The test parts are silent, and only Touch Practice talks, slowly.
   - Grown-ups shows her results question by question.
   - The research, decisions and code map are in `docs/puzzle-practice.md`.
2. **Octo's Times Tables** (`times/`): the son, in 1st grade, wanted to learn multiplication. It's built from research on teaching it (sources are in its README). There are four calm games in teaching order: Snack Plates (equal groups), Garden Rows (arrays and turn-around facts), Frog Hops (skip counting on a 1–50 chart) and Times Facts (the × sign with a "Show me" picture).
3. **Turtle Times** (`turtles/`): the owner asked for an "old school arcade" version that is "really fun" and uses turtles. It has pixel art, chiptune music, score, combos, hearts and a high-score table. **The son likes it a lot.**
4. **Turtle Times update**: fixed the iPad music (it was silent) and added more:
   - **Shell Racer**, a racing stage whose gates mix question types: a picture of groups, turn-around facts, "what comes next" counting and plain facts.
   - The **Egg Builder** bonus stage: find every way to make a number with rows of eggs.
   - 7 unlockable heroes and 5 bosses (one per round), plus "3 × ? = 12" questions from round 3.
5. **River Hop change**: the owner said not to give him the answer. A wrong log now means a splash, a lost heart, and going back to the start. The right log is never highlighted.
6. **Octo's ABCs** (`letters/`): letters and sounds for the daughter. It has six games, teaches the letters in her name first, and can use a parent's recorded letter sounds.

## Turtle Times at a glance (the most active project)

Each round: Shell Catch (equal groups) → Turtle Invaders (arrays) → River Hop (skip counting) → Shell Racer (mixed representations) → Boss (fact recall) → Egg Builder (bonus: factor pairs). Each round gets a little faster, and beating a boss unlocks the next set of facts and maybe a hero.

Code map for `turtles/index.html`:
- Pixel font: `FONT` + `txt()`
- Sprites: `sideTurtle()`, `topTurtle()`
- Audio: `unlockAudio`, `sfx`, `SONGS`, `musicTick`
- Facts: `FACT_SETS`, `pickFact()` (spaced repetition), `orient()` (turn-around facts)
- Game flow: `ORDER`, `PROBS` (questions per stage), `startWave`, `right()`, `wrong()`, `waveClear`
- Stages: `ST.catch`, `ST.invaders`, `ST.hop`, `ST.racer`, `ST.boss`, `ST.builder`
- Heroes and bosses: `HEROES`, `BOSSES`
- Saved data: key `turtleTimes1`

## Known caveats

- The HISD slide screenshots that Puzzle Practice copies aren't in the repo. Keep them handy in case the new Claude needs to recheck the look.
- No game has been tested on a real iPad from Claude's side, only in headless Chromium with screenshots. The owner did try Puzzle Practice on the iPad: the voice was slowed after that, and the how-to demo was kept as it is. The Turtle Times sound fix follows Safari's rules but is unconfirmed on the device.
- Turtle Times rounds are fairly long (about 18 questions plus the bonus stage). If he tires, lower `PROBS`.
- Losing all 3 hearts in a boss fight can end a game quickly. Continuing is free and keeps learning progress.

## Ideas for later

- Puzzle Practice: a "test-style" score in Grown-ups that stops counting after 4 wrong answers in a row, like the real test's scoring (offered, not answered yet).
- Puzzle Practice: a "touch the 7" number-recognition warm-up, and clip-art pictures for all Verbal questions (they're emoji now).

- A short "quick play" or "boss rush" mode in Turtle Times.
- Division as fair sharing (split eggs evenly into nests) once × facts are solid.
- Sibling or parent two-player mode.
- In Octo's ABCs, building her name from letter tiles.
