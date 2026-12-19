# Project guide for Claude

This repo holds small learning games for the owner's two kids. They play them in Safari on an iPad (and sometimes a phone). Each game is one self-contained web page, hosted free on GitHub Pages.

## The games

| Folder | Game | For | Live link |
|---|---|---|---|
| `/` (root) | **Puzzle Practice**: practice for the Naglieri (NGAT) gifted-and-talented test used by Houston ISD | Daughter, Pre-K4 / kindergarten | https://applesandbeer.github.io/Octopus/ |
| `letters/` | **Octo's ABCs**: letter names, letter sounds, upper/lowercase, tracing, rhyming | Daughter, age 4–5, getting ready for kindergarten | https://applesandbeer.github.io/Octopus/letters/ |
| `times/` | **Octo's Times Tables**: multiplication through equal groups, arrays and skip counting | Son, 1st grade | https://applesandbeer.github.io/Octopus/times/ |
| `turtles/` | **Turtle Times**: old-school arcade multiplication game (pixel turtles, boss fights) | Son, 1st grade | https://applesandbeer.github.io/Octopus/turtles/ |

Each folder has a `README.md` that explains the teaching approach, the research behind it, and the grown-ups settings. **Read the game's README before changing it.** The root `README.md` covers Puzzle Practice.

## How the games are built (keep to this)

- **One file per game:** `index.html` holds all the HTML, CSS and JavaScript. There's no build step, no framework, no npm and no outside downloads. Emoji and drawn shapes are the pictures.
- **Older-style JavaScript (ES5):** `var`, `function`, no arrow functions, `let`/`const`, classes or template strings. This keeps the games working on older iPads. Wrap code in `(function(){ "use strict"; ... })();`.
- **Fixed 1024×768 "stage"** scaled to fit the screen (`fit()` near the top of each file). Lay things out in stage pixels.
- **Tap handling:** one document-level click handler that finds the nearest `data-a="action"` attribute. `[data-a] *{pointer-events:none}` keeps taps on the button itself.
- **Talking:** the browser's built-in speech (`speechSynthesis`), with a slow rate (~0.82–0.88) for young kids. Kids can't read yet, so every instruction must be spoken. Tapping the mascot repeats it.
- **Saved progress:** `localStorage` with one key per game (`octoABC1`, `octoTimes1`, `turtleTimes1`), wrapped in try/catch. Octo's ABCs also keeps grown-up voice recordings of letter sounds in IndexedDB (`octoABC`). If you change a save format, keep old saves loading. Don't rename the keys, or the kids lose their stickers and progress.
- **Grown-ups area:** press and hold a "Grown-ups" button for 1 second, so kids don't open it by accident.
- **Home screen app:** each folder has an `icon.png` (180×180) and the `apple-mobile-web-app-*` meta tags.
- **Kid-friendly feedback:** short rounds (about 5 questions), stars and stickers, no timers or "wrong" buzzers. Wrong choices fade, and after 2 misses the right answer glows.

## Testing

Before committing, load the page in headless Chromium with Playwright, tap through every screen, check for console errors and look at screenshots. In Claude Code cloud sessions, `require('playwright')` works with no install. Quick syntax check:

```
node -e "const s=require('fs').readFileSync('letters/index.html','utf8');new Function(s.match(/<script>([\s\S]*)<\/script>/)[1]);console.log('ok')"
```

## Branch and publishing

- All work lives on the branch **`claude/ipad-practice-app-brainstorm-posyda`**. GitHub Pages publishes that branch from the root folder, so pushing to it updates the live games within a minute or two.
- Commit and push only when the owner asks, or when they ask for a change to the games (they play on the live links).
- When adding a new game: make a new folder with `index.html`, `icon.png` and `README.md`, and add it to the "Also in this repo" list at the top of the root `README.md` and to the table above.

## Writing for the owner

The owner is a parent, usually reading on a phone. Keep messages short and plain, with the outcome first, and always give the live link to what changed.
