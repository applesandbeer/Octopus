# Handoff: moving this project to a new Claude account

Everything about the games lives in this GitHub repo: **https://github.com/applesandbeer/Octopus** (branch `claude/ipad-practice-app-brainstorm-posyda`). Nothing important is stored only in old Claude chats.

## What's here

| Game | Live link | Notes |
|---|---|---|
| Puzzle Practice (NGAT test practice) | https://applesandbeer.github.io/Octopus/ | `README.md` |
| Octo's ABCs (letters and sounds, pre-K) | https://applesandbeer.github.io/Octopus/letters/ | `letters/README.md` |
| Octo's Times Tables (1st grade) | https://applesandbeer.github.io/Octopus/times/ | `times/README.md` |
| Turtle Times (arcade times tables) | https://applesandbeer.github.io/Octopus/turtles/ | `turtles/README.md` |

- `CLAUDE.md`: the project guide Claude reads automatically. It covers how the games are built, the rules to follow, and how publishing works.
- `START_PROMPT.md`: a prompt to paste into the new Claude so it gets up to speed.

## Steps

1. **Keep the repo where it is (easiest).** The games, links and the kids' saved progress all stay the same. If the new Claude account uses the same GitHub account, there's nothing to move.
2. **Connect GitHub in the new Claude account.** On claude.ai, go to Settings → Connectors (or open Claude Code on the web) and connect GitHub. Make sure the Claude GitHub app can access the `applesandbeer/Octopus` repo.
3. **Start a Claude Code session** with the `applesandbeer/Octopus` repo selected. Pick the branch `claude/ipad-practice-app-brainstorm-posyda` if it asks.
4. **Paste the prompt** from `START_PROMPT.md` as your first message.

### If you use a different GitHub account
- Easiest: add the new GitHub account as a collaborator on this repo (on GitHub: repo → Settings → Collaborators).
- If you move the repo (transfer or a fresh copy), the web addresses change. **Saved progress, stickers and voice recordings won't carry over**, because they're saved in Safari per web address. You'd also need to turn GitHub Pages on again: repo → Settings → Pages → Deploy from a branch → `claude/ipad-practice-app-brainstorm-posyda`, `/ (root)`. Then re-add the games to the iPad home screen.

### Backup
`Octopus-games.zip` (sent in chat) is a full copy of the repo, including its history. Upload it to a new Claude session or unzip it into a new repo if GitHub access is ever a problem.
