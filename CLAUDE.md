# Project guide for Claude

This repo holds small learning games for the owner's two kids. They play them in Safari on an iPad (an older one, exact model unknown) and sometimes on a phone. Each game is one self-contained web page, hosted free on GitHub Pages. `HANDOFF.md` has the history of how each game came to be. `docs/puzzle-practice.md` has the research and decisions behind Puzzle Practice.

## The games

| Folder | Game | For | Live link |
|---|---|---|---|
| `/` (root) | **Puzzle Practice**: practice for the Naglieri (NGAT) gifted-and-talented test used by Houston ISD | Daughter, Pre-K4 / kindergarten | https://applesandbeer.github.io/Octopus/ |
| `letters/` | **Octo's ABCs**: letter names, letter sounds, upper/lowercase, tracing, rhyming | Daughter, age 4–5, getting ready for kindergarten | https://applesandbeer.github.io/Octopus/letters/ |
| `times/` | **Octo's Times Tables**: multiplication through equal groups, arrays and skip counting | Son, 1st grade | https://applesandbeer.github.io/Octopus/times/ |
| `turtles/` | **Turtle Times**: old-school arcade multiplication game (pixel turtles, boss fights). **His favorite.** | Son, 1st grade | https://applesandbeer.github.io/Octopus/turtles/ |

Each folder has a `README.md` that explains the teaching approach, the research behind it, and the grown-ups settings. **Read the game's README before changing it.** The root `README.md` covers Puzzle Practice.

## How the games are built (keep to this)

- **One file per game:** `index.html` holds all the HTML, CSS and JavaScript. There's no build step, no framework and no outside downloads (no CDNs, web fonts or remote images). Emoji, drawn shapes and pixel sprites made in code are the pictures. The only npm use is the optional syntax checker in `tools/`.
- **Older-style JavaScript (ES5):** `var` and `function`. No arrow functions, `let`/`const`, classes, template strings, `includes`/`startsWith`, `Object.assign`, `Array.from`, Promises, `fetch` or regex lookbehind. This keeps the games working on older iPads. Wrap code in `(function(){ "use strict"; ... })();`.
- **Emoji:** use ones older iOS has (Unicode 7 or earlier). Draw anything newer as inline SVG; Puzzle Practice's `PIC_SVG` has a drawn chair, and Octo's ABCs has a drawn igloo.
- **Fixed "stage"** scaled to fit the screen (`fit()` near the top of each file): 1024×768, except Puzzle Practice, which uses 1000×750. Lay things out in stage pixels.
- **Tap handling:**
  - The HTML games (letters, times) use one document-level click handler that finds the nearest `data-a="action"` attribute; `[data-a] *{pointer-events:none}` keeps taps on the button itself.
  - **Puzzle Practice** uses `onTap(el, fn)` on each element instead. It fires on `touchend` with `preventDefault` (no double-tap zoom), forgives a wiggling finger, and uses `onHold()` for press-and-hold buttons.
  - **Turtle Times** draws everything on one `<canvas>` and handles taps in `tap(x, y)`. Its buttons are registered each frame with `button()` / `hot()`.
- **Talking:** the browser's built-in speech (`speechSynthesis`) at a slow rate for young kids. In the learning games every instruction is spoken (kids can't read yet), and tapping the mascot repeats it. The rate is about 0.82–0.95.
  - **Puzzle Practice is the exception:** its test parts are silent, like the real test. Only its Touch Practice talks, at `SPEECH_RATE` 0.72, one sentence at a time.
- **Sound on iPad (Turtle Times has a working version in `unlockAudio`):**
  - Start Web Audio from `touchend`, because Safari ignores `touchstart`.
  - Set `navigator.audioSession.type = "playback"`, with a silent looping `<audio>` fallback for older iPads, so the silent switch doesn't mute the game.
  - Keep music notes above about 100 Hz, because iPad speakers can't play deep bass.
- **Saved progress:** `localStorage`, wrapped in try/catch, with these keys:
  - `octoABC1`, `octoTimes1`, `turtleTimes1`
  - Puzzle Practice: `pp.settings2` and `pp.sessions2` (test results)

  Octo's ABCs also keeps grown-up voice recordings of letter sounds in IndexedDB (`octoABC`). If you change a save format, keep old saves loading. Don't rename the keys, or the kids lose their stickers, progress and results.
- **Grown-ups area:** press and hold a "Grown-ups" button for 1 second, so kids don't open it by accident.
- **Home screen app:** each game has a 180×180 icon (`icon.png`, or `apple-touch-icon.png` at the root) and the `apple-mobile-web-app-*` meta tags.

## How the kids should be taught (the owner cares about this)

- **Meaning before memorizing:** real things → pictures → symbols. For multiplication that means equal groups, then arrays, then skip counting, then the × sign. Show answers both ways: "3 groups of 2 = 6" **and** "3 × 2 = 6".
- **Easiest facts first** (×2, ×10, ×5, ×1, then bigger 2s/5s/10s, then ×3 and ×4), with **spaced repetition** (missed facts come back more often) and **mixed practice** (switching between kinds of questions).
- **Short rounds, no timers**, plus stars, stickers and points.
- **Mistakes, game by game:**
  - In the calm games (Octo's ABCs, Octo's Times Tables), wrong choices fade, and after 2 misses the right answer glows, so the child ends on a win.
  - Turtle Times is an arcade game: a mistake costs a heart, then the game shows the method (rows count aloud, the nest re-counts), not the answer.
  - The owner asked that Turtle Times **not hand over answers**. In River Hop, a wrong log sends him **back to the start**, and the right log is never highlighted. Ask before adding answer-revealing hints there.

## Puzzle Practice rules (decided with the owner; don't undo without asking)

Puzzle Practice is **not** a teaching game. It's a realistic rehearsal of the test, and the owner said: "I want it just like the test." Details and sources are in `docs/puzzle-practice.md`.
- **Mirror the real NGAT** (Verbal, Nonverbal, Quantitative) as HISD gives it to entering kindergartners. Each part runs in this order:
  1. A wordless hand-animation demo.
  2. 3 practice questions she must get right. After a wrong pick, the hand points to the right answer.
  3. **40 questions with a 30-minute limit**, with skip and come back.
  4. A review screen.
- **No right/wrong feedback, no timer shown, no voice** on scored questions. Read-aloud is an off-by-default Grown-ups setting.
- **Kindergarten level only:**
  - No "put together" spatial puzzles (2nd grade) and no counting by 2s (1st grade).
  - Numbers stay at 20 or below; math stays at adding and taking away within 10.
  - 3×3 grids are the agreed exception, because a current Naglieri sample shows one.
- The demo solves **the exact three examples from HISD's slide** (`EXAMPLES`). The screen layout and colors were **measured from the slide's screenshots** (`LAYOUT`). Keep both exact.
- The hand appears only on the "How to" demo and after a wrong practice answer, never on scored questions. The owner chose to keep the demo as it is.

## Testing

```
node tools/smoke-test.js                              # every game: loads, taps, JS errors, screenshots to ./smoke-shots/
                                                      # Puzzle Practice: checks thousands of questions and its test flow
npm install --prefix tools && node tools/check-es5.js # every game's script parses as ES5 (old Safari)
```

For a change, also drive the game the way a child would with Playwright and look at the screenshots. In Claude Code cloud sessions, `require('playwright')` works with no install.
- `turtles/index.html` exposes `window.__tt` (`get()`, `tap(x,y)`, `wave(n)` to jump to a stage, `audio()`).
- Puzzle Practice exposes `window.__pp` (`genItem`, `genItems`, `examples`, `preview(item)`, `settings`, `setLimit(ms)`, `current`).

Nothing can be tested on a real iPad from a cloud session, so say so when it matters (sound especially).

## Branch and publishing

- All work lives on the branch **`claude/ipad-practice-app-brainstorm-posyda`** (the repo's default branch). GitHub Pages publishes that branch from the root folder, so pushing to it updates the live games within a minute or two.
- Commit and push only when the owner asks, or when they ask for a change to the games (they play on the live links). Don't open pull requests unless asked.
- More than one Claude session has worked on this branch at the same time. Fetch before pushing, and merge (don't overwrite) if someone else pushed.
- When adding a new game: make a new folder with `index.html`, `icon.png` and `README.md`. Add it to the "Also in this repo" list at the top of the root `README.md`, to the table above, to `tools/smoke-test.js` and to `tools/check-es5.js`.

## Writing for the owner

The owner is a parent, usually reading on a phone. Keep messages short and plain, with the outcome first, and always give the live link to what changed. Send screenshots when showing something new. When they say "talk to me before doing it," propose a plan and wait. After a change, remind them to close and reopen the home-screen app to get the new version.
