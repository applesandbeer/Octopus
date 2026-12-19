# CLAUDE.md

Instructions for Claude working in this repo. Read `HANDOFF.md` for the full history.

## What this is

Four learning games for the owner's kids, played in **Safari on an iPad** (added to the Home Screen). Each game is one self-contained `index.html` in its own folder, published with GitHub Pages.

| Folder | Game | For | Live link |
|---|---|---|---|
| `/` (root) | Puzzle Practice (Naglieri / HISD G&T test practice) | pre-K / K child ("she") | https://applesandbeer.github.io/Octopus/ |
| `times/` | Octo's Times Tables: calm multiplication intro | 1st-grade son | https://applesandbeer.github.io/Octopus/times/ |
| `turtles/` | Turtle Times: retro arcade multiplication game (**his favorite**) | 1st-grade son | https://applesandbeer.github.io/Octopus/turtles/ |
| `letters/` | Octo's ABCs: letters and letter sounds | pre-K child ("she") | https://applesandbeer.github.io/Octopus/letters/ |

GitHub Pages serves the branch **`claude/ipad-practice-app-brainstorm-posyda`**, so a push to that branch is a deploy. Nothing else needs to happen to publish.

## Rules for the code

- **One file per game**: plain HTML, CSS and **ES5 JavaScript** (no `let`/`const`, arrow functions or template literals) so older iPads work. **No outside downloads**: no CDNs, fonts or images from the web. Art is emoji, drawn shapes, or pixel sprites made in code.
- **iPad first.** Each game uses a fixed stage (1024×768) scaled to fit, landscape-friendly, with big touch targets. No hover, and no pinch or scroll inside the game.
- **iPad audio**: start Web Audio from `touchend` (Safari ignores `touchstart`), set `navigator.audioSession.type = "playback"` so the silent switch doesn't mute it, and keep music notes above about 100 Hz (iPad speakers can't play deep bass). `turtles/index.html` has a working version (`unlockAudio`).
- **Voice**: `speechSynthesis` reads instructions aloud, because the kids can't read much yet. Keep a voice on/off toggle.
- **Save progress only on the device** (`localStorage` wrapped in try/catch).
- **Grown-ups area**: reached by press-and-hold, so kids don't open it by accident.
- Each game folder has a plain-language `README.md` for a parent. Update it when behavior changes.

## How the kids should be taught (the owner cares about this)

- **Meaning before memorizing**: real things → pictures → symbols. Equal groups, then arrays, then skip counting, then the × sign.
- **Easiest facts first**: ×2, ×10, ×5, ×1, then bigger 2s/5s/10s, then ×3 and ×4.
- Show every answer both ways: "3 groups of 2 = 6" **and** "3 × 2 = 6".
- **Spaced repetition** (missed facts come back more often) and **mixed practice** (switching between kinds of questions).
- **No timers** and no time pressure.
- Mistakes should teach (show *how*), but **don't hand over answers**. The owner explicitly asked: in Turtle Times' River Hop, a wrong log sends him **back to the start**, and the right log is **not** highlighted. Use the same thinking for new features.
- Make it fun: the owner asked for "really fun", arcade style, and turtles.

## Testing

`tools/smoke-test.js` loads every game in headless Chromium, taps through the start, reports JavaScript errors and saves screenshots:

```
node tools/smoke-test.js            # screenshots go to ./smoke-shots/
```

Playwright and Chromium come preinstalled in Claude Code cloud sessions. Test features by driving the game the way a child would and looking at the screenshots. `turtles/index.html` exposes `window.__tt` (`get()`, `tap(x,y)`, `wave(n)`, `audio()`) to jump to a stage while testing.

Nothing can be tested on a real iPad from a cloud session, so say so when it matters (audio especially).

## Working with the owner

- They usually use the Claude **phone app**. Keep messages short, outcome first, no jargon. Send screenshots when showing new things.
- Commit with clear messages and push to `claude/ipad-practice-app-brainstorm-posyda` (that deploys it). Don't open pull requests unless asked.
