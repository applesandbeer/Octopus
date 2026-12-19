# Handoff

The full story of this project, so a new Claude (or a person) can pick it up. `CLAUDE.md` has the working rules.

Last updated: December 19, 2026.

## Where everything lives

- **Repo:** https://github.com/applesandbeer/Octopus
- **Branch with all the work:** `claude/ipad-practice-app-brainstorm-posyda`. GitHub Pages publishes this branch, so it is the live version. (`claude/kind-hopper-mi1tgj` is an identical copy and can be ignored or deleted.)
- **Download everything as a zip:** https://github.com/applesandbeer/Octopus/archive/refs/heads/claude/ipad-practice-app-brainstorm-posyda.zip
- **Live site:** https://applesandbeer.github.io/Octopus/ (each game is a subfolder; links in `CLAUDE.md`)

## Timeline

1. **Puzzle Practice** (root `index.html`): practice for the Naglieri tests Houston ISD uses for Gifted & Talented screening. It covers verbal, nonverbal and quantitative sections, matches the look of the district's parent-presentation examples, stays at kindergarten level, and has wordless how-to animations. Built in an earlier session (see `README.md`).
2. **Octo's Times Tables** (`times/`): the owner's son, in 1st grade, wanted to learn multiplication. The game is based on research about how to teach it (see `times/README.md`, which lists sources). It has four calm games in teaching order: Snack Plates (equal groups), Garden Rows (arrays and turn-around facts), Frog Hops (skip counting on a 1–50 chart) and Times Facts (the × sign with a "Show me" picture). Octo the octopus reads everything aloud. There are stickers, automatic levels, and spaced repetition for facts.
3. **Turtle Times** (`turtles/`): the owner asked for an "old school arcade" version that is "really fun" and uses turtles. It's canvas-based, with pixel art, a pixel font, CRT scanlines, chiptune music, score, combos, hearts and a high-score table with initials. **The son likes it a lot.**
4. **Turtle Times update**: the owner reported that the music wasn't working and asked for more. Changes:
   - Fixed iPad audio (start on `touchend`, ask for playback audio, louder music with a higher bass, drums, a song per stage).
   - Added **Shell Racer**, a racing stage where gates mix question types: a picture of groups, turn-around facts, "what comes next" counting and plain facts.
   - Added the **Egg Builder** bonus stage: find every way to make a number with rows of eggs.
   - Added **7 unlockable heroes** and **5 bosses** (one per round, each with more health).
   - From round 3, bosses also ask **missing-number questions** (3 × ? = 12).
5. **River Hop change**: the owner said not to give him the answer. A wrong log now means a splash, a lost heart, and **going back to the start**. The right log is never highlighted.
6. **Octo's ABCs** (`letters/`): a letters and letter-sounds game for the pre-K child, added by a separate Claude session. It has six games: ABC Book, Picture Match, Balloon Pop, Feed Munch, Magic Paint and Rhyme Time. It also has name-first letter order and optional parent-recorded letter sounds. It has not been reviewed or tested in this handoff.

## Turtle Times at a glance (the most active project)

Each round runs: Shell Catch → Turtle Invaders → River Hop → Shell Racer → Boss → Egg Builder (bonus). Then the next round starts and is a little harder, and new fact sets unlock each time a boss is beaten.

| Stage | Teaches |
|---|---|
| Shell Catch: catch turtles carrying equal eggs until the nest hits a target | equal groups, skip counting |
| Turtle Invaders: count rows of a Space Invaders formation, then fire at the right number | arrays |
| River Hop: Frogger-style; hop to logs in skip-count order. A wrong log sends him back to the start | skip counting |
| Shell Racer: steer through gates (the kart waits at each gate, no timer) | linking pictures, turn-arounds, counting on, facts |
| Boss (King, Ice, Lava, Robo, Shadow Snapper): answer facts to attack | fact recall, missing numbers from round 3 |
| Egg Builder (bonus): set rows × eggs per row to make N, and find every way | factor pairs, open-ended thinking |

Code map for `turtles/index.html`: pixel font `FONT` + `txt()`; sprites `sideTurtle()` / `topTurtle()`; audio `unlockAudio`, `sfx`, `SONGS`, `musicTick`; facts `FACT_SETS`, `pickFact()` (spaced repetition), `orient()` (turn-around facts); flow `ORDER`, `startWave`, `right()`, `wrong()`, `waveClear`; stages live in `ST.catch`, `ST.invaders`, `ST.hop`, `ST.racer`, `ST.boss`, `ST.builder`; heroes `HEROES`; bosses `BOSSES`; saved data key `turtleTimes1`.

## Known caveats

- **Nothing has been tested on a real iPad from Claude's side.** Everything was tested in headless Chromium with screenshots. The audio fix follows Safari's known rules but hasn't been confirmed on the device. If sound still fails, check whether the iPad is muted or the volume is low, then ask which iPad model and iPadOS version it is.
- Turtle Times rounds are fairly long now (about 18 questions plus the bonus stage). If he gets tired, shorten `PROBS` in `turtles/index.html`.
- Losing all 3 hearts in a boss fight can end a game quickly. Continuing is free and keeps learning progress.
- If the owner's new Claude account uses a different GitHub login, that login needs access to `applesandbeer/Octopus` (or the repo can be transferred or forked) before Claude can push.

## Ideas the owner might like next

- Shorter "quick play" mode for Turtle Times (one stage or a boss rush).
- More bosses and heroes, or a "turtle collection" page.
- Division as sharing (egg nests split evenly) once the × facts are solid.
- Two-player mode (sibling vs. sibling, or parent vs. kid).
- A Turtle Times high-score "parent mode" that shows which facts he struggles with (the data already exists in the Grown-ups chart).
