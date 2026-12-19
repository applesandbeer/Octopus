# Octopus: kids' learning apps (notes for Claude)

Four small web apps a parent made with Claude for their kids. Each runs in Safari on an older iPad (exact model unknown) and on a phone, hosted free on GitHub Pages. **Read `docs/HANDOFF.md` for the full history, the research behind it, and open ideas.**

| App | Folder | Live link | For |
|---|---|---|---|
| Puzzle Practice | `/` (`index.html`) | https://applesandbeer.github.io/Octopus/ | Daughter, 4: practice for HISD's Gifted & Talented test (Naglieri General Ability Tests) |
| Octo's ABCs | `letters/` | https://applesandbeer.github.io/Octopus/letters/ | Daughter: letters and letter sounds for pre-K |
| Octo's Times Tables | `times/` | https://applesandbeer.github.io/Octopus/times/ | A 1st grader: multiplication |
| Turtle Times | `turtles/` | https://applesandbeer.github.io/Octopus/turtles/ | A 1st grader: arcade-style multiplication |

Each app's `README.md` is the user-facing description of what it does.

## The user
- A parent, not a programmer, usually reading on a phone. Keep messages short, plain and outcome-first. No jargon.
- When they say "talk to me before doing it", propose a plan and wait.
- They care about **realism** for Puzzle Practice: it should mirror the real test her grade will see.

## Hard rules for every app
- **One self-contained `index.html` per app**: inline CSS and JavaScript, no outside scripts, fonts or CDNs, no build step.
- **Plain ES5 JavaScript only** (old Safari): no `let`/`const`, arrow functions, template literals, classes, `includes`, `startsWith`, `Object.assign`, `Array.from`, Promises or `fetch`. Regexes must not use lookbehind.
- **Touch first**: taps fire on `touchend` with `preventDefault` (no 300 ms delay, no double-tap zoom), no page scrolling or bouncing, large tap targets. A fixed stage (1000×750 or 1024×768) is scaled to fit the screen.
- **Emoji**: stick to emoji older iOS has (Unicode 7 or earlier). Draw anything newer as inline SVG (for example, the chair in `PIC_SVG`).
- **Saved data stays on the device** (`localStorage`, every read and write in try/catch). There's no server.
- Grown-up areas open with **press and hold** so a child can't wander in.
- Voice uses the device's built-in speech (`speechSynthesis`). The first `speak()` must happen inside a tap.

## Puzzle Practice rules (decided with the user; don't undo without asking)
- Mirror the real **Naglieri General Ability Tests** (Verbal, Nonverbal, Quantitative) as HISD gives them to entering kindergartners. See `docs/HANDOFF.md`.
- **Kindergarten level only.** Leave out later-grade types: no "put together" spatial puzzles (2nd grade), no counting by 2s (1st grade), numbers ≤ 20, adding and taking away within 10. 3×3 grids stay because a current Naglieri sample shows one.
- **No voice in the test parts** (the real test has none). Read-aloud is an off-by-default Grown-ups setting. Touch Practice always talks, at `SPEECH_RATE` 0.72, one sentence at a time.
- **No right/wrong feedback** on scored questions. Each part runs: wordless hand-animation demo → 3 practice questions she must get right (the hand points to the answer after a wrong pick) → 40 questions with a 30-minute limit → review screen.
- The demo solves **the exact examples from HISD's slide** (`EXAMPLES` in `index.html`). Keep them exact.
- Screen layout and colors were **measured from the slide's screenshots** (`LAYOUT` in `index.html`). Keep them matching.

## Checking your work
```
cd tools && npm install
node check-es5.js     # every app's script parses as ES5
node smoke-test.js    # loads every app with touch, checks Puzzle Practice questions and its test flow
```
Also take Playwright screenshots of anything you changed and look at them. `index.html` exposes test hooks on `window.__pp`.

## Shipping
- Commit and push to **`claude/ipad-practice-app-brainstorm-posyda`**. It's the repo's default branch, and GitHub Pages serves it (the site updates 1–2 minutes after a push). Don't open pull requests unless asked.
- Tell the user to close and reopen the home-screen app to get the new version.
