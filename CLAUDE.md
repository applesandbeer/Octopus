# Project guide for Claude

This repo holds small learning games for the owner's two kids. They play them in Safari on an iPad (and sometimes a phone). Each game is one self-contained web page, hosted free on GitHub Pages. `HANDOFF.md` has the history of how each game came to be.

## The games

| Folder | Game | For | Live link |
|---|---|---|---|
| `/` (root) | **Puzzle Practice**: practice for the Naglieri (NGAT) gifted-and-talented test used by Houston ISD | Daughter, Pre-K4 / kindergarten | https://applesandbeer.github.io/Octopus/ |
| `letters/` | **Octo's ABCs**: letter names, letter sounds, upper/lowercase, tracing, rhyming | Daughter, age 4–5, getting ready for kindergarten | https://applesandbeer.github.io/Octopus/letters/ |
| `times/` | **Octo's Times Tables**: multiplication through equal groups, arrays and skip counting | Son, 1st grade | https://applesandbeer.github.io/Octopus/times/ |
| `turtles/` | **Turtle Times**: old-school arcade multiplication game (pixel turtles, boss fights). **His favorite.** | Son, 1st grade | https://applesandbeer.github.io/Octopus/turtles/ |

Each folder has a `README.md` that explains the teaching approach, the research behind it, and the grown-ups settings. **Read the game's README before changing it.** The root `README.md` covers Puzzle Practice.

## How the games are built (keep to this)

- **One file per game:** `index.html` holds all the HTML, CSS and JavaScript. There's no build step, no framework, no npm and no outside downloads. Emoji, drawn shapes and pixel sprites made in code are the pictures.
- **Older-style JavaScript (ES5):** `var`, `function`, no arrow functions, `let`/`const`, classes or template strings. This keeps the games working on older iPads. Wrap code in `(function(){ "use strict"; ... })();`.
- **Fixed 1024×768 "stage"** scaled to fit the screen (`fit()` near the top of each file). Lay things out in stage pixels.
- **Tap handling:** the HTML games use one document-level click handler that finds the nearest `data-a="action"` attribute, and `[data-a] *{pointer-events:none}` keeps taps on the button itself. **Turtle Times is different:** it draws everything on one `<canvas>` and handles taps in `tap(x, y)`. Its buttons are registered each frame with `button()` / `hot()`.
- **Talking:** the browser's built-in speech (`speechSynthesis`), with a slow rate (~0.82–0.95) for young kids. Kids can't read yet, so every instruction must be spoken. Tapping the mascot repeats it.
- **Sound on iPad (Turtle Times has a working version in `unlockAudio`):**
  - Start Web Audio from `touchend`, because Safari ignores `touchstart`.
  - Set `navigator.audioSession.type = "playback"`, with a silent looping `<audio>` fallback for older iPads, so the silent switch doesn't mute the game.
  - Keep music notes above about 100 Hz, because iPad speakers can't play deep bass.
- **Saved progress:** `localStorage` with one key per game (`octoABC1`, `octoTimes1`, `turtleTimes1`), wrapped in try/catch. Octo's ABCs also keeps grown-up voice recordings of letter sounds in IndexedDB (`octoABC`). If you change a save format, keep old saves loading. Don't rename the keys, or the kids lose their stickers and progress.
- **Grown-ups area:** press and hold a "Grown-ups" button for 1 second, so kids don't open it by accident.
- **Home screen app:** each folder has an `icon.png` (180×180) and the `apple-mobile-web-app-*` meta tags.

## How the kids should be taught (the owner cares about this)

- **Meaning before memorizing:** real things → pictures → symbols. For multiplication that means equal groups, then arrays, then skip counting, then the × sign. Show answers both ways: "3 groups of 2 = 6" **and** "3 × 2 = 6".
- **Easiest facts first** (×2, ×10, ×5, ×1, then bigger 2s/5s/10s, then ×3 and ×4), with **spaced repetition** (missed facts come back more often) and **mixed practice** (switching between kinds of questions).
- **Short rounds, no timers**, plus stars, stickers and points.
- **Mistakes, game by game:**
  - In the calm games (Octo's ABCs, Octo's Times Tables), wrong choices fade, and after 2 misses the right answer glows, so the child ends on a win.
  - Turtle Times is an arcade game: a mistake costs a heart, then the game shows the method (rows count aloud, the nest re-counts), not the answer.
  - The owner asked that Turtle Times **not hand over answers**. In River Hop, a wrong log sends him **back to the start**, and the right log is never highlighted. Ask before adding answer-revealing hints there.

## Testing

`tools/smoke-test.js` loads every game in headless Chromium, taps through the start, reports JavaScript errors, and saves screenshots (it also visits every Turtle Times stage):

```
node tools/smoke-test.js        # screenshots go to ./smoke-shots/ (ignored by git)
```

For a change, also drive the game the way a child would with Playwright and look at the screenshots. In Claude Code cloud sessions, `require('playwright')` works with no install. `turtles/index.html` exposes `window.__tt` (`get()`, `tap(x,y)`, `wave(n)` to jump to a stage, `audio()`) for testing. Quick syntax check for one file:

```
node -e "const s=require('fs').readFileSync('letters/index.html','utf8');new Function(s.match(/<script>([\s\S]*)<\/script>/)[1]);console.log('ok')"
```

Nothing can be tested on a real iPad from a cloud session, so say so when it matters (sound especially).

## Branch and publishing

- All work lives on the branch **`claude/ipad-practice-app-brainstorm-posyda`**. GitHub Pages publishes that branch from the root folder, so pushing to it updates the live games within a minute or two.
- Commit and push only when the owner asks, or when they ask for a change to the games (they play on the live links). Don't open pull requests unless asked.
- More than one Claude session has worked on this branch at the same time. Fetch before pushing, and merge (don't overwrite) if someone else pushed.
- When adding a new game: make a new folder with `index.html`, `icon.png` and `README.md`. Add it to the "Also in this repo" list at the top of the root `README.md`, to the table above, and to `tools/smoke-test.js`.

## Writing for the owner

The owner is a parent, usually reading on a phone. Keep messages short and plain, with the outcome first, and always give the live link to what changed. Send screenshots when showing something new.
