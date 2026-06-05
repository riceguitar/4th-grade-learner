# Lanternhaven

**A cozy, game-like web app that teaches 4th-grade math woven into a reading adventure.**

Lanternhaven is a warm little village you help rebuild by doing math and reading
stories. There are **no scores, no timers, no red Xs** — mistakes are just a gentle
"try again" in the story. You read a chapter, solve a hands-on math puzzle to *make*
something, set it down in your world, and decorate. Finishing each region unlocks a
lasting reward (a house to build, an airplane in your sky, a wandering gorilla, a
little theme song). It runs entirely in the browser and saves your progress locally.

Built for a 9–10 year old relearning 4th grade over a summer — but it works for any
kid (or grown-up) who wants a friendlier way through fractions, decimals, long
division, area, angles, and reading comprehension.

---

## Quick start (run it in ~2 minutes)

You need **[Node.js](https://nodejs.org) 18 or newer** (which includes `npm`).
Check with `node -v`.

```bash
# 1. Get the code
git clone https://github.com/riceguitar/4th-grade-learner.git
cd 4th-grade-learner

# 2. Install dependencies
npm install

# 3. Start it
npm run dev
```

Then open **http://localhost:5173** in your browser. That's it — pick a nickname and
age, and you're in. Everything saves to your browser automatically.

> **On a phone or tablet?** It's touch-friendly and works great on mobile browsers —
> the math even gets an on-screen number pad. To open it on another device on your
> Wi-Fi, the dev server already listens on your network; use the "Network" URL that
> `npm run dev` prints (e.g. `http://192.168.x.x:5173`).

---

## Other commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the live dev server (hot-reloads as you edit) |
| `npm run build` | Build the optimized production site into `dist/` |
| `npm run preview` | Serve the production build locally to check it |
| `npm test` | Run the test suite once (Vitest) |
| `npm run test:watch` | Run tests in watch mode |
| `npm run typecheck` | Type-check with TypeScript (no output, just errors) |

## Run it as a desktop app (optional)

Lanternhaven also ships an [Electron](https://www.electronjs.org/) shell, so you can
run it as a real Mac/Windows/Linux app instead of in a browser tab:

```bash
npm run app:run      # build, then launch in an Electron window
npm run app:build    # package a distributable .app (macOS, unsigned)
```

## Optional: cross-device cloud save (PHP + MySQL)

By default everything is stored in the browser (no account, no server needed). If you
want a child's village to follow them across devices, there's a tiny optional backend
in [`server/`](server/) — one PHP endpoint + one MySQL table, keyed by *nickname + age*
(no passwords, no real auth):

1. Copy `server/config.example.php` to `server/config.php` and fill in your database
   name / user / password (this file is gitignored and never committed).
2. Import `server/schema.sql` to create the `players` table.
3. Host `server/api.php` somewhere that runs PHP + MySQL.

Sync is best-effort and offline-safe: the browser is always the source of truth, and
the server just keeps a backup copy. See [`server/README.md`](server/README.md).

---

## What's inside

Ten weekly "regions," roughly the arc of a 4th-grade year:

| Weeks | Region(s) | Math |
| --- | --- | --- |
| 1 | Lantern Square | Place value: read/write, compare, round, add & subtract with regrouping |
| 2 | The Workshops Row | Multi-digit multiplication (area model) |
| 3 | The Mill & Orchard Lane | Long division + factors / prime & composite |
| 4–6 | Ribbon Row · The Bakehouse · The Candle Loft | Fractions: equivalence, comparison, add/subtract, × whole numbers |
| 7 | The Coin Mint | Decimals: tenths & hundredths, compare |
| 8 | The Builder's Yard | Area, perimeter & measurement conversion |
| 9 | The Stained-Glass Workshop | Angles & geometry (lines, triangles, symmetry) |
| 10 | The Festival of Lanterns | Grand finale — mixed mastery |

Each region carries a **reading-comprehension** beat (main idea, inference, cause &
effect, sequencing…) and quietly **enacts a value** through the characters' choices
(honesty, generosity, perseverance, stewardship, gratitude) — never preached.

The math is taught with hands-on **manipulatives**: a place-value plaque, a number
line, base-ten bundles, an area model, partial-quotients division, a fraction tape
bar, a hundredths grid, a protractor, and more. There's also a **free decorate zone**
— a hill and step-inside **dollhouse** with hundreds of pieces of original SVG art —
that is never graded. Decorating *is* the reward.

## Design principles

- **Supplementary, never punishing.** No scores, no streaks, no timers, no red Xs.
- **Nothing is locked.** Skip to any week or lesson freely; finishing a week *rewards*
  you, it doesn't gate the next one.
- **Reading + math + building are one action**, so reading practice never feels bolted on.
- **Lots of repetition**, especially fractions and long multiplication/division.
- **Independent-first**, with warm optional moments to invite family in.

## Project structure

```
src/
  scenes/        screens (title, village map, chapter, practice, decorate, dollhouse, finale)
  content/       the story + per-week chapters and practice modes (data, not code)
  manipulatives/ the hands-on math tools
  engine/        problem generators, mastery rules, number helpers
  decorate/      the hill + dollhouse art and views
  rewards/       per-week earned rewards
  audio/         the Web-Audio village song
  storage/ sync/ local persistence + optional server sync
electron/        desktop shell
server/          optional PHP + MySQL backend
```

## Tech stack

React 18 · TypeScript (strict) · Vite · Tailwind CSS · Zustand · Zod · Vitest ·
Electron (optional) · PHP + MySQL (optional backend). All art is original inline SVG.

## License

No license yet — © the author, all rights reserved for now. Open an issue if you'd
like to use it and we'll sort something out.
