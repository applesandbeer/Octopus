# Handoff: Octopus kids' apps

Everything a new Claude instance (or person) needs to pick up this project. Start with `CLAUDE.md` for the working rules. This file is the history and the reasons behind them.

## 1. Quick start
1. Repo: **https://github.com/applesandbeer/Octopus**, branch **`claude/ipad-practice-app-brainstorm-posyda`**. That's the default branch, and GitHub Pages serves it. The repo is public. Another branch, `claude/kind-hopper-mi1tgj`, pointed at the same commit when this was written.
2. Live site: https://applesandbeer.github.io/Octopus/ (Puzzle Practice), plus `/letters/`, `/times/` and `/turtles/`.
3. Check your work: `cd tools && npm install && node check-es5.js && node smoke-test.js`.
4. To ship, commit and push to that branch. Pages updates in 1–2 minutes. The user then closes and reopens the app on the iPad.

## 2. Who it's for
- **The user** is a parent in Houston, TX. They're not a programmer and mostly use Claude from their phone. They want short, plain answers, and a plan before big changes.
- **Their daughter**, 4, is preparing for **Houston ISD's Gifted & Talented testing for entering kindergarten** (Vanguard). She's new to touchscreens and only beginning to read numbers. Puzzle Practice and Octo's ABCs are for her.
- **A 1st grader ("he")** uses the two multiplication games.
- **Devices:** an older iPad (model and iOS version unknown, so the code targets old Safari) and the parent's phone.

## 3. Repo layout
```
index.html, apple-touch-icon.png   Puzzle Practice (the app this file covers in depth)
letters/                           Octo's ABCs: index.html, icon.png, README.md
times/                             Octo's Times Tables
turtles/                           Turtle Times (canvas arcade game)
tools/                             check-es5.js, smoke-test.js (npm install first)
docs/HANDOFF.md, docs/START_PROMPT.md
CLAUDE.md                          working rules for Claude
README.md                          user-facing guide to Puzzle Practice, linking the other apps
.nojekyll                          tells GitHub Pages to serve files as-is
```
Every app is a single self-contained HTML file in plain ES5 (see `CLAUDE.md`). Settings and results live in the device's `localStorage`.

## 4. Puzzle Practice (`index.html`)

### Purpose
Get a 4-year-old comfortable with the **touchscreen mechanics** and the **format of the real test**, as realistically as possible. Questions are generated fresh each time, so they can't be memorized.

### The real test (research done in October 2026)
- **HISD** uses the **Naglieri General Ability Tests (NGAT)** from MHS for G/T identification in PK4 through 8th grade, and the CogAT for 9–12. The first version of this app wrongly assumed the CogAT; that was corrected.
- An **HISD parent presentation slide** ("What Tests Do Students Take? → Abilities: Verbal, Nonverbal, Quantitative") showed one example per test. Those examples are rebuilt exactly in the app (section 4.3). The slide's descriptions:
  - **Verbal:** "uses pictures that represent verbal concepts. The student needs to figure out what verbal concept is shared by five of the pictures to select which picture does not represent the concept."
  - **Nonverbal:** "uses questions that are presented using shapes and diagrams. The student needs to find the relationships among shapes, their color and other features to figure out which answer completes the pattern."
  - **Quantitative:** "uses numbers and shapes that are arranged in a pattern. The student needs to identify patterns and sequences of basic math concepts."
- **NGAT format** (MHS help pages and FAQ):
  - 3 tests, given online on a computer or tablet.
  - 40 questions each, one per screen.
  - **30 minutes per test for K–2.**
  - **Wordless animated instructions.**
  - **3 practice questions** that must be completed successfully.
  - Students can **skip and come back**. When time runs out, the test goes to a **review screen**.
  - Answers are chosen by selecting a picture. The only text a child must read is numbers.
- **NGAT scoring:**
  - Raw score is the number correct, but counting **stops after 4 wrong answers in a row** (the "discontinue rule").
  - No penalty for wrong answers.
  - Standard score has a mean of 100 and an SD of 15, with percentiles compared to age or grade peers.
- **Grade levels** (from third-party sources on the older Naglieri Nonverbal, NNAT3):
  - Kindergarten (Level A): pattern completion and reasoning by analogy.
  - 1st grade adds serial reasoning (3×3 grids).
  - 2nd grade adds spatial visualization.
- **HISD dates** for entering-kindergarten 2027–28 testing:
  - Testing window: Oct 5–23, 2026 (make-ups Oct 26–30).
  - Results: week of Dec 14, 2026.
  - Families pick up results from the testing campus by Jan 15, 2027.
  - A child who doesn't qualify can be retested after one calendar school year.
  - HISD scores children on its own "identification matrix." The 2025–26 entering-kindergarten qualifying score was 12, and current cutoffs weren't found.
  - G/T office: GiftedandTalented@houstonisd.org.

### 4.1 What the child sees
- **Home:** Touch Practice; Verbal, Nonverbal and Quantitative cards; All three parts; Grown-ups (press and hold).
- **Touch Practice** (talks): tap stars, use the next and back arrows, change an answer. It's not scored.
- **Each test part:**
  1. **"How to" demo:** a wordless hand solves the slide's example and touches the arrow. It starts on its own after about a second, and a replay button sits in the top bar.
  2. **3 practice questions:** she must pick the right answer. After a wrong pick the hand points to the right one. These aren't scored.
  3. **40 questions with a 30-minute limit.** There's no feedback, and she can skip and go back.
  4. **Review screen:** answered questions are blue and skipped ones white. She can go back to any of them unless time ran out. Then Done.
- **Grown-ups** (press and hold for 1 second):
  - **Settings:** questions per part (10/20/40), time limit, demo and practice, read-aloud (off by default).
  - **Results:** each test's score per part. Tap a test for a green/red/gray square per question; tap a square to see the question with her answer (blue), the correct answer (green), an explanation and the time spent.
  - Results are saved per device (last 20 tests).

### 4.2 Question types (kindergarten level)
- **Verbal:** six pictures; tap the one that doesn't belong. Ideas include groups (fruit, animals, vehicles, clothes, buildings, birds, bugs, flowers, treats, body), where things live, what things do (fly, give light, make music, draw or write) and how things look (red, yellow, round, cold). Pictures are emoji (Unicode 7 or earlier), plus SVG clip art for the slide example.
- **Nonverbal:**
  - **Missing-piece patterns** (`pcTry`).
  - **2×2 analogies:** colored shapes (`nvAnalogyTry`) and the slide's half-colored tiles that turn, swap colors or change the inside shape (`nvSplitTry`).
  - **3×3 grids** (`nvMatrixTry`).
- **Quantitative:**
  - Number rows counting up or down by 1, and repeating patterns (`qSeries`).
  - Dot and shape rows.
  - Boxes of objects (`qObjects`).
  - Number pairs (`qAnalogy`).
  - Dots ↔ numbers (`qMatch`).
  - 3×3 number grids (`qMatrix`) and adding grids (`qSum`).
  - All numbers ≤ 20.
- Difficulty ramps across each part in thirds (`diffFor`).
- **Deliberately removed:**
  - "Put together" spatial puzzles (2nd-grade level).
  - Counting by 2s (1st-grade skill in Texas standards).
  - A Verbal "tools" group (unfamiliar items).

### 4.3 The slide's examples (in `EXAMPLES`)
The original screenshots aren't in the repo; they were in an earlier session's container. Ask the user if you need them.
- **Verbal:** 1 banana, 2 pear, 3 orange, 4 **chair**, 5 peach, 6 apple. Answer: **4**.
- **Nonverbal:** each tile is a square, half white and half colored, with a trapezoid inside the colored half; the trapezoid's wide side faces the outer edge.
  - Top row: pale-yellow half with a teal trapezoid on the bottom, then the same tile turned a quarter turn so the colored half is on the left.
  - Bottom-left: colors swapped (teal half, yellow trapezoid).
  - Answer **1**: teal half on the left with a yellow trapezoid.
  - Wrong choices: 2 = yellow half on the right; 3 = teal half on top; 4 = a copy of the first tile; 5 = teal half on the right with a rounded yellow shape.
- **Quantitative:** 6 7 8 9 ? with choices A 12, B 10, C 13, D 9, E 11. Answer: **B**.

### 4.4 Look and layout
The layout was measured pixel by pixel from the slide's screenshots and scaled to a 980-px-wide frame (`LAYOUT`, `panel`, `renderItem`):
- **Frame:** colored border (Verbal `#305cc7`, Nonverbal `#8d4b88`, Quantitative `#4fa45f`), a thin white gap, then a gray panel (`#ebebeb`).
- **Tiles:** white with gray borders, with small gray 1–6 labels under the Verbal tiles and bold 1–5 / A–E labels under the answer boxes.
- **Number strip:** wide and short, with thin dividers; the "?" box in grids has a dashed border.
- **Arrows:** small gray block arrows (`#939394`) in the bottom corners, with a larger invisible touch area.

### 4.5 Code map (`index.html`)
- **Settings and voice:** `settings` (localStorage `pp.settings2`), `say()` / `SPEECH_RATE`, `LIMIT_MS`.
- **Question generators:**
  - Verbal: `VCATS`, `vGenerate`.
  - Nonverbal: `nvAnalogyTry`, `nvSplitTry`, `nvMatrixTry`, `pcTry`, `nvGenerate`, `NV_SUBS`.
  - Quantitative: `qSeries`, `qObjects`, `qAnalogy`, `qMatrix`, `qMatch`, `qSum`, `qGenerate`, `Q_TYPES`.
  - Shared: `genItem`, `genItems`, `PRACTICE_SUBS`, `EXAMPLES`.
- **Drawing:** `LAYOUT`, `panel`, `arrowBtn`, `renderVerbal`, `renderNonverbal`, `renderQuant`, `figureSVG`, `splitSVG`, `PIC_SVG` / `picSVG`.
- **Screens:** `showHome`, `warmStep` (Touch Practice), `startSession`, `showHowTo`, `showPractice`, `showQuestion`, `showPartReview`, `finishPart`, `showGrownups`, `showSession`, `showReview`.
- **Results:** `saveSession` (localStorage `pp.sessions2`).
- **Test hooks:** `window.__pp` (`genItems`, `genItem`, `examples`, `preview(item)`, `settings`, `setLimit(ms)`, `current`).

### 4.6 Decisions made with the user (keep these)
1. Realism first: "I want it just like the test."
2. No right/wrong feedback on scored questions.
3. No voice in the test parts. Read-aloud is off by default; Touch Practice talks.
4. The voice was slowed to 0.72, one sentence at a time, after the user tested it on the iPad.
5. Keep the hand demo as close to the real test as possible. The user saw it, asked about it, and chose to keep it. The hand appears only on the "How to" screen and after a wrong practice answer, never on scored questions.
6. Kindergarten level only; nothing from other grades without a good reason. 3×3 grids are the agreed exception.
7. Match the slide's look exactly.

### 4.7 Open ideas (offered, not done)
- **A "test-style" score in Grown-ups results** that stops counting after 4 wrong answers in a row, like the real scoring. Offered; the user hadn't answered yet.
- **A "touch the 7" number-recognition warm-up** in Touch Practice. Offered.
- **Clip art for all generated Verbal pictures.** They're emoji now; only the slide example uses clip art.
- **Parent tips** from the research: pick the simplest, most obvious answer; always pick something (no penalty for guessing); don't skip several questions in a row, because of the discontinue rule.

## 5. The other apps
These were built in later sessions (Oct 25–27, 2026). Their `README.md` files describe the features and teaching approach; I don't have the design conversations behind them.
- **Octo's ABCs (`letters/`):** letter names and sounds for pre-K, starting with s a t p i n and her name's letters. Six games: ABC Book, Picture Match, Balloon Pop, Feed Munch, Magic Paint, Rhyme Time. Grown-ups can record their own letter sounds.
- **Octo's Times Tables (`times/`):** for a 1st grader. Four games in order: Snack Plates (equal groups), Garden Rows (arrays), Frog Hops (skip counting), Times Facts. No timer.
- **Turtle Times (`turtles/`):** a canvas arcade game (pixel art, chiptune music) with five stages plus a bonus, bosses, heroes and high scores. Same teaching ideas as Times Tables.

## 6. Environment notes
- To push, a Claude Code session needs GitHub access to `applesandbeer/Octopus`: connect the GitHub account that owns the repo, and install the Claude GitHub App on the repo.
- Claude Code cloud containers come with Chromium for Playwright. `tools/smoke-test.js` finds it, or set `CHROMIUM_PATH`.
- A new Claude session may not be able to fetch HISD or MHS pages directly; web search worked.

## 7. Sources
- HISD Testing & Identification: https://www.houstonisd.org/schools-academics/academics/gifted-talented/testing-identification
- MHS Naglieri General Ability Tests: https://mhs.com/naglieri-general-ability-tests/
- MHS help, administering the test: https://help.mhs.com/mgi/administer-the-test/
- MHS help, scoring options: https://help.mhs.com/mgi/scoring-options/
- MHS FAQ (PDF): https://help.mhs.com/wp-content/uploads/sites/10/2022/07/MGI-FrequentlyAskedQuestionsFAQ.pdf
- MHS, "Equity by Design" (animated instructions): https://mhs.com/blog/equity-by-design-how-the-naglieri-general-ability-tests/
- TestingMom NGAT samples: https://www.testingmom.com/tests/ngat-naglieri-general-ability-test-overview/ngat-naglieri-general-ability-test-sections-and-sample-questions/
- NNAT levels: https://www.testingmom.com/tests/nnat-test/ and https://www.giftedready.com/nnat/
