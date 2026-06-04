# Lanternhaven — Week 1 Vertical Slice Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a polished, end-to-end, genuinely fun Week-1 (Place Value, 4.NBT.1–4) slice of Lanternhaven — "Alana Arrives in Lanternhaven" — that she can play fully solo on a Mac.

**Architecture:** Electron (electron-vite) + React + TypeScript + Tailwind. **Content is data, the engine is code:** a small stable engine renders a large, growing set of typed JSON/TS content. A zustand-driven scene stack drives `Title → Chapter → Activity → Decorate → Reward → Finale`, with a single `ChapterScene` step machine (READ→COMPREHEND→MAKE→PLACE) walking a `Chapter` data object. Two-tier local persistence: `electron-store` (settings/progress/world) + `better-sqlite3` (append-only attempt-event log; mastery + dashboard are *derived* from it). Fully offline, zero network.

**Tech Stack:** electron-vite, React 18, TypeScript, TailwindCSS v3, zustand, better-sqlite3, electron-store, zod, howler, framer-motion, **vitest** (pure-logic tests). Rive companion + human VO **deferred** (sprite + offline TTS for the slice).

**Testing philosophy:** Pure logic in `src/renderer/engine/**` and `src/main/db/**` is TDD'd with vitest (real failing-test-first). React components/scenes are built to an explicit contract and verified by `npm run dev` + a documented manual happy-path, plus one Playwright-free smoke check of the pure data flow. This matches a UI-heavy app where unit-testing pixels is low value.

**Locked decisions (spec §0, §13):** avatar = **Alana**, mentor = **Tova**, boy = **Pip**, companion = **Wisp** (folded-paper lantern-sprite). Narration = offline TTS for the slice. Optional cardboard plaque = included as a bonus. App ships unsigned (documented). Gentle optional stop nudge, no streaks. Camera deferred.

**Source spec:** `docs/superpowers/specs/2026-06-04-lanternhaven-design.md` (esp. §7 manipulatives, §12 build order) and `.research/week1-vertical-slice-spec.md` (the canonical Week-1 detail).

---

## File Structure

```
lanternhaven/
├─ electron.vite.config.ts
├─ package.json            # scripts: dev, build, test, rebuild
├─ INSTALL.txt             # how a non-technical parent opens the unsigned app
├─ src/
│  ├─ main/
│  │  ├─ index.ts          # BrowserWindow, security flags, app lifecycle
│  │  ├─ db/
│  │  │  ├─ eventLog.ts    # better-sqlite3 append-only log (pure-ish; unit-tested)
│  │  │  └─ schema.sql     # events table DDL
│  │  ├─ store.ts          # electron-store wrapper (settings/progress/world)
│  │  └─ ipc.ts            # typed IPC handlers (log event, query aggregates, store get/set)
│  ├─ preload/
│  │  └─ index.ts          # contextBridge: window.lh = { logEvent, query, store }
│  ├─ shared/
│  │  └─ types.ts          # zod schemas + TS types: AttemptEvent, Chapter, ProblemSpec, Skill…
│  └─ renderer/
│     ├─ main.tsx, App.tsx, index.css (Tailwind)
│     ├─ engine/                 # PURE, unit-tested
│     │  ├─ numberWords.ts       # toWords / numberUtils
│     │  ├─ placeValue.ts        # digits<->number, validateBuild, comparison
│     │  ├─ generators.ts        # seeded problem generators (build/read/compare/round/addsub)
│     │  ├─ mastery.ts           # rolling-window gate evaluator over events
│     │  └─ rng.ts               # seeded RNG (deterministic tests)
│     ├─ state/
│     │  ├─ sceneStore.ts        # zustand scene stack + session id
│     │  └─ worldStore.ts        # placements/decor (the free zone) + progress mirror
│     ├─ scenes/
│     │  ├─ SceneFrame.tsx       # persistent frame: starfield, companion, audio
│     │  ├─ TitleScene.tsx, VillageMapScene.tsx, ChapterScene.tsx,
│     │  │  DecorateScene.tsx, RewardScene.tsx, FinaleScene.tsx, DashboardScene.tsx
│     ├─ activities/             # the rep generators (skins on manipulatives)
│     │  ├─ ActivityHost.tsx     # ProblemSpec -> manipulative; logs every attempt
│     │  ├─ NumberCottage.tsx, ReadRegister.tsx, GateCompare.tsx,
│     │  │  LanternRoundup.tsx, HarvestHall.tsx, MistakeDetective.tsx
│     ├─ manipulatives/
│     │  ├─ PlaceValueChart.tsx  # plaque builder: tiles+bundles+live notation
│     │  ├─ NumberLine.tsx       # hero tool (rounding mode in Wk1; reused later)
│     │  ├─ BaseTenBundles.tsx   # regroup add/sub
│     │  └─ EquationPane.tsx     # the live "Story Ledger" half
│     ├─ story/
│     │  ├─ StoryPanel.tsx, ComprehensionChoice.tsx, NarrationButton.tsx, VocabGloss.tsx, FieldGuide.tsx
│     ├─ companion/Wisp.tsx      # sprite v1 (framer-motion states)
│     └─ content/week1/          # the DATA
│        ├─ week1.ts             # week meta + skill nodes + mastery gate config
│        ├─ chapters.ts          # Ch.1–3 panels, predict + comprehension beats, vocab
│        └─ cottages.ts          # curated deeds (407, 3000, 12, 240006 …) + generator ramps
└─ assets/  (paper textures, sfx, tts voice config)
```

---

## Phase 0 — Project setup

### Task 1: Scaffold the app + git

**Files:** whole project (run in `/Users/david/Repo/alana-math-toys`).

- [ ] **Step 1: Scaffold electron-vite React-TS into the repo**

```bash
cd /Users/david/Repo/alana-math-toys
npm create @quick-start/electron@latest lanternhaven -- --template react-ts
cd lanternhaven
npm install
```
(If the tool insists on an empty dir, scaffold in `./lanternhaven` as shown — the app lives there; `docs/`, `.research/`, `prototype/` stay at repo root.)

- [ ] **Step 2: Add dependencies**

```bash
npm install zustand better-sqlite3 electron-store zod howler framer-motion date-fns
npm install -D vitest @types/better-sqlite3 @types/howler tailwindcss@3 postcss autoprefixer electron-rebuild
npx tailwindcss init -p
```

- [ ] **Step 3: Rebuild native module + git init**

```bash
npx electron-rebuild -f -w better-sqlite3
git init && printf "node_modules\ndist\nout\n*.log\n.DS_Store\n" > .gitignore
```

- [ ] **Step 4: Verify dev boots**

Run: `npm run dev` → Expected: the default electron-vite window opens. Close it.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "chore: scaffold electron-vite react-ts + deps + git"
```

### Task 2: Security hardening + Tailwind + paper theme tokens

**Files:** Modify `src/main/index.ts`; `electron.vite.config.ts`; `tailwind.config.js`; `src/renderer/src/assets/index.css` (or `index.css`).

- [ ] **Step 1: Lock the BrowserWindow security flags** in `src/main/index.ts` webPreferences:

```ts
webPreferences: {
  preload: join(__dirname, '../preload/index.js'),
  contextIsolation: true,
  nodeIntegration: false,
  sandbox: false, // better-sqlite3 is in main, renderer stays sandboxed via contextIsolation; set true once verified
}
```
Add a strict CSP in the renderer `index.html` `<head>`:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; media-src 'self' data:;">
```

- [ ] **Step 2: Configure Tailwind** `tailwind.config.js` content globs `./src/renderer/**/*.{html,tsx}` and theme paper palette:

```js
theme: { extend: { colors: {
  kraft:'#d9b88a', paper:'#fbf3e2', paper2:'#f3e7cd', ink:'#4a3b2a', inkSoft:'#6b5740',
  glow:'#ffd66e', leaf:'#5f9e5a', berry:'#b9543f', sky1:'#222a52', good:'#3f8f5f' },
  fontFamily:{ hand:['"Marker Felt"','"Chalkboard SE"','cursive'], serif:['"Iowan Old Style"','Georgia','serif'] } } }
```
Add Tailwind directives to the renderer CSS entry.

- [ ] **Step 3: Verify** `npm run dev` shows a Tailwind-styled test div (`<div className="bg-paper text-ink font-hand p-6">Lanternhaven</div>`). 

- [ ] **Step 4: Commit** `git commit -am "chore: security flags, CSP, tailwind paper theme"`

---

## Phase 1 — Shared types + data spine

### Task 3: Shared types & zod schemas

**Files:** Create `src/shared/types.ts`. **Test:** `src/shared/types.test.ts`.

- [ ] **Step 1: Write failing test** for the AttemptEvent schema:

```ts
import { describe, it, expect } from 'vitest'
import { AttemptEvent } from './types'
describe('AttemptEvent', () => {
  it('accepts a valid math attempt and rejects a bad one', () => {
    const ok = AttemptEvent.safeParse({ ts: 1, sessionId: 's', scene: 'make/cottage',
      weekId: 'week1', chapterId: 'ch2', kind: 'math_attempt', skill: 'place_value_build',
      itemId: 'c-407', correct: true, attemptNo: 1 })
    expect(ok.success).toBe(true)
    expect(AttemptEvent.safeParse({ ts: 1 }).success).toBe(false)
  })
})
```

- [ ] **Step 2: Run** `npx vitest run src/shared/types.test.ts` → FAIL (module not found).

- [ ] **Step 3: Implement** `src/shared/types.ts`:

```ts
import { z } from 'zod'
export const Skill = z.enum([
  'place_value_build','place_value_read','compare','round','add_sub_regroup','placeholder_zero',
  'reading_predict','reading_inference','reading_vocab','reading_retell','reading_monitor'
])
export type Skill = z.infer<typeof Skill>
export const EventKind = z.enum(['math_attempt','reading_inference','reading_retell','reading_clarify',
  'reading_predict','warmup','build_complete','placement'])
export const AttemptEvent = z.object({
  ts: z.number(), sessionId: z.string(), scene: z.string(),
  weekId: z.string(), chapterId: z.string().optional(),
  kind: EventKind, skill: Skill.optional(), itemId: z.string().optional(),
  itemPayload: z.string().optional(), correct: z.boolean().optional(),
  attemptNo: z.number().default(1), hintUsed: z.boolean().default(false),
  usedManip: z.boolean().default(false), msOnItem: z.number().optional(), response: z.string().optional(),
})
export type AttemptEvent = z.infer<typeof AttemptEvent>

// Content types
export const ProblemSpec = z.object({
  id: z.string(), skill: Skill, kind: z.enum(['build','read','compare','round','addsub','detective']),
  prompt: z.string(), target: z.union([z.number(), z.string()]),
  homes: z.number().optional(), options: z.array(z.union([z.number(),z.string()])).optional(),
  place: z.string().optional(), bug: z.string().optional(),
})
export type ProblemSpec = z.infer<typeof ProblemSpec>

export type ChapterStep =
  | { type: 'story'; panels: StoryPanel[] }
  | { type: 'predict'; prompt: string; choices: string[] }
  | { type: 'comprehend'; prompt: string; deed: string; options: {label:string; value:string}[]; correct: string; reread: Record<string,string> }
  | { type: 'make'; build: ProblemSpec }
  | { type: 'place' }
  | { type: 'reward'; line: string }
export interface StoryPanel { speaker?: string; text: string; vocab?: Record<string,string> }
export interface Chapter { id: string; weekId: string; title: string; steps: ChapterStep[] }
```

- [ ] **Step 4: Run** `npx vitest run src/shared/types.test.ts` → PASS.
- [ ] **Step 5: Commit** `git commit -am "feat: shared zod types for events + content"`

### Task 4: SQLite append-only event log (main)

**Files:** Create `src/main/db/eventLog.ts`, `src/main/db/schema.sql`. **Test:** `src/main/db/eventLog.test.ts`.

- [ ] **Step 1: Failing test** (use an in-memory DB):

```ts
import { describe, it, expect } from 'vitest'
import { EventLog } from './eventLog'
describe('EventLog', () => {
  it('appends and queries by skill', () => {
    const log = new EventLog(':memory:')
    log.append({ ts: 1, sessionId:'s', scene:'x', weekId:'week1', kind:'math_attempt',
      skill:'round', correct:true, attemptNo:1, hintUsed:false, usedManip:false })
    log.append({ ts: 2, sessionId:'s', scene:'x', weekId:'week1', kind:'math_attempt',
      skill:'round', correct:false, attemptNo:1, hintUsed:false, usedManip:false })
    const rows = log.recent('round', 10)
    expect(rows.length).toBe(2)
    expect(log.accuracy('round')).toBeCloseTo(0.5)
  })
})
```

- [ ] **Step 2: Run** `npx vitest run src/main/db/eventLog.test.ts` → FAIL.

- [ ] **Step 3: Implement** `schema.sql` (events table with all spec §10 columns) and `eventLog.ts`:

```ts
import Database from 'better-sqlite3'
import type { AttemptEvent } from '../../shared/types'
const DDL = `CREATE TABLE IF NOT EXISTS events(
  id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, session_id TEXT, scene TEXT,
  week_id TEXT, chapter_id TEXT, kind TEXT, skill TEXT, item_id TEXT, item_payload TEXT,
  correct INTEGER, attempt_no INTEGER, hint_used INTEGER, used_manip INTEGER, ms_on_item INTEGER, response TEXT);`
export class EventLog {
  private db: Database.Database
  constructor(path: string){ this.db = new Database(path); this.db.exec(DDL) }
  append(e: AttemptEvent){
    this.db.prepare(`INSERT INTO events(ts,session_id,scene,week_id,chapter_id,kind,skill,item_id,item_payload,correct,attempt_no,hint_used,used_manip,ms_on_item,response)
      VALUES(@ts,@sessionId,@scene,@weekId,@chapterId,@kind,@skill,@itemId,@itemPayload,@correct,@attemptNo,@hintUsed,@usedManip,@msOnItem,@response)`)
      .run({ chapterId:null,skill:null,itemId:null,itemPayload:null,correct:null,msOnItem:null,response:null,
        ...e, correct: e.correct==null?null:(e.correct?1:0), hintUsed:e.hintUsed?1:0, usedManip:e.usedManip?1:0 })
  }
  recent(skill: string, n: number){ return this.db.prepare(`SELECT * FROM events WHERE skill=? ORDER BY ts DESC LIMIT ?`).all(skill, n) }
  accuracy(skill: string){ const r:any = this.db.prepare(`SELECT AVG(correct) a FROM events WHERE skill=? AND correct IS NOT NULL`).get(skill); return r?.a ?? 0 }
  all(){ return this.db.prepare(`SELECT * FROM events ORDER BY ts`).all() }
}
```

- [ ] **Step 4: Run** test → PASS. (Confirms native module + ABI work.)
- [ ] **Step 5: Commit** `git commit -am "feat: sqlite append-only event log + tests"`

### Task 5: electron-store wrapper + typed IPC + preload bridge

**Files:** Create `src/main/store.ts`, `src/main/ipc.ts`; modify `src/main/index.ts`; rewrite `src/preload/index.ts` + `src/preload/index.d.ts`.

- [ ] **Step 1:** `store.ts` wraps electron-store with typed get/set for `settings` (narrationOn:true, ttsRate, reduceMotion, learnerName:'Alana'), `progress` (currentWeek:1, unlockedChapters:[], masteryByGate:{}, lastScene), `world` (placements:[], decor:{}).
- [ ] **Step 2:** `ipc.ts` registers handlers: `lh:logEvent`(append to EventLog under `app.getPath('userData')/lanternhaven.db`), `lh:query`(dashboard aggregates + `recent`/`accuracy`), `lh:storeGet`/`lh:storeSet`. Call `registerIpc()` from `main/index.ts` after app ready.
- [ ] **Step 3:** `preload/index.ts` exposes `contextBridge.exposeInMainWorld('lh', { logEvent, query, storeGet, storeSet })` (all `ipcRenderer.invoke`). Add matching `Window.lh` type in `index.d.ts` and re-export shared types.
- [ ] **Step 4: Verify** `npm run dev`; in DevTools console `await window.lh.logEvent({...})` then `await window.lh.query('accuracy','round')` returns a number. Confirm the `.db` file appears under userData.
- [ ] **Step 5: Commit** `git commit -am "feat: electron-store + typed ipc + preload bridge"`

---

## Phase 2 — Pure engine (TDD)

### Task 6: Number words + utils

**Files:** Create `src/renderer/src/engine/numberWords.ts`, `src/renderer/src/engine/rng.ts`. **Test:** `numberWords.test.ts`.

- [ ] **Step 1: Failing test** — assert the exact cases (already validated in the prototype):

```ts
import { toWords } from './numberWords'
import { it, expect } from 'vitest'
it('reads grade-4 numbers correctly', () => {
  expect(toWords(0)).toBe('zero')
  expect(toWords(407)).toBe('Four hundred seven')
  expect(toWords(240006)).toBe('Two hundred forty thousand, six')
  expect(toWords(52406)).toBe('Fifty-two thousand, four hundred six')
  expect(toWords(1000000)).toBe('one million')
})
```

- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** `toWords` (port the verified prototype implementation: ONES/TENS, `under1000`, thousands split, capitalize) + `rng.ts` (mulberry32 seeded RNG: `makeRng(seed)→()=>[0,1)`, `randInt(rng,lo,hi)`).
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `git commit -am "feat: toWords + seeded rng (tested)"`

### Task 7: Place-value model

**Files:** `src/renderer/src/engine/placeValue.ts`. **Test:** `placeValue.test.ts`.

- [ ] **Step 1: Failing test:**

```ts
import { digitsToNumber, numberToDigits, expandedForm, compare } from './placeValue'
import { it, expect } from 'vitest'
it('round-trips digits and number', () => {
  expect(digitsToNumber([7,0,4])).toBe(407)        // index 0 = ones
  expect(numberToDigits(407,3)).toEqual([7,0,4])
})
it('teaches placeholder + comparison', () => {
  expect(expandedForm(407)).toEqual([400,0,7])     // hundreds, tens, ones (nonzero+zeros kept by place)
  expect(compare(9000,12000)).toBe('<')            // longer ≠ bigger trap
  expect(compare(50,50)).toBe('=')
})
```

- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** the four pure functions. **Step 4: Run** → PASS. **Step 5: Commit** `git commit -am "feat: place-value model (tested)"`

### Task 8: Problem generators (seeded, grade-4 ceilings)

**Files:** `src/renderer/src/engine/generators.ts`. **Test:** `generators.test.ts`.

- [ ] **Step 1: Failing test** — generators are deterministic per seed and respect ceilings:

```ts
import { genBuild, genCompare, genRound, genAddSub } from './generators'
import { it, expect } from 'vitest'
it('build problems stay <= 1,000,000 and are deterministic', () => {
  const a = genBuild(42, 'medium'); const b = genBuild(42, 'medium')
  expect(a).toEqual(b)
  expect(a.target as number).toBeLessThanOrEqual(1_000_000)
  expect(a.prompt.length).toBeGreaterThan(0)        // word/expanded form deed
})
it('round problems carry a named place and nearest multiples', () => {
  const r = genRound(7, 'thousand'); expect(r.place).toBe('thousand')
})
it('addsub requires regrouping within range', () => {
  const p = genAddSub(3); expect((p.target as number)).toBeGreaterThanOrEqual(0)
})
```

- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** generators using `rng`+`toWords`: `genBuild` (random number by difficulty band, prompt = word or expanded form, with curated early-clean numbers seeded by an index), `genRead` (inverse), `genCompare` (two numbers incl. the longer≠bigger trap), `genRound` (number + place + low/high/mid multiples), `genAddSub` (two addends forcing a carry/borrow). Each returns a `ProblemSpec`. **Step 4: Run** → PASS. **Step 5: Commit** `git commit -am "feat: seeded problem generators (tested)"`

### Task 9: Mastery-gate evaluator

**Files:** `src/renderer/src/engine/mastery.ts`. **Test:** `mastery.test.ts`.

- [ ] **Step 1: Failing test** — rolling window, retry-friendly, never punitive:

```ts
import { gatePassed, WEEK1_GATE } from './mastery'
import { it, expect } from 'vitest'
const ev = (skill:string, correct:boolean, ts:number) => ({skill, correct, ts, kind:'math_attempt'} as any)
it('passes a strand after enough recent correct, ignoring an early stumble', () => {
  const events = [ ev('round',false,1), ev('round',true,2), ev('round',true,3), ev('round',true,4) ]
  expect(gatePassed('round', events, {needed:3, window:5})).toBe(true)
})
it('does not pass with too few correct', () => {
  expect(gatePassed('round', [ev('round',true,1)], {needed:3, window:5})).toBe(false)
})
it('WEEK1_GATE lists the five strands', () => {
  expect(WEEK1_GATE.map(s=>s.skill)).toContain('place_value_build')
})
```

- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** `gatePassed(skill, events, {needed,window})` = look at the last `window` events for that skill, pass if `>= needed` correct; `WEEK1_GATE` = `[place_value_build, place_value_read, compare, round, add_sub_regroup]` with thresholds; `week1Complete(events)` = all strands passed. **Mistakes never decrement** — they just delay. **Step 4: Run** → PASS. **Step 5: Commit** `git commit -am "feat: rolling-window mastery gate (tested)"`

---

## Phase 3 — Scene framework + state

### Task 10: zustand scene store + world store

**Files:** `src/renderer/src/state/sceneStore.ts`, `worldStore.ts`.

- [ ] **Step 1:** `sceneStore`: `{ stack: SceneRef[], sessionId, push(ref), pop(), replace(ref), current() }`. `SceneRef = { name: 'title'|'map'|'chapter'|'decorate'|'reward'|'finale'|'dashboard', params?: any }`. `sessionId` generated once at boot (pass a timestamp from main via `storeGet`, since `Date.now()` is fine in the renderer at runtime).
- [ ] **Step 2:** `worldStore`: placements `[{cottageId, x, y, doorColor, number}]`, decor map; `placeCottage`, `setDoorColor`; persists via `window.lh.storeSet('world', ...)` (debounced) and hydrates on boot.
- [ ] **Step 3: Verify** by temporary buttons in `App.tsx` that push/pop scenes and log the stack. **Step 4: Commit** `git commit -am "feat: scene + world zustand stores"`

### Task 11: SceneFrame + Title + VillageMap + App router

**Files:** `src/renderer/src/scenes/SceneFrame.tsx`, `TitleScene.tsx`, `VillageMapScene.tsx`; rewrite `App.tsx`.

- [ ] **Step 1:** `App.tsx` reads `sceneStore.current().name` and renders the matching scene inside `<SceneFrame>` (which holds the persistent starfield bg, the `<Wisp>` companion slot, and an audio context). 
- [ ] **Step 2:** `TitleScene` — starfield + hand-lettered "Lanternhaven" + Continue/New → pushes `chapter:ch1` (or `map` if returning). Port the prototype's title visuals into Tailwind/components.
- [ ] **Step 3:** `VillageMapScene` — the hub hillside showing placed cottages (from worldStore) + chore markers that route to activities; shows which strands are "ready" (from mastery). 
- [ ] **Step 4: Verify** `npm run dev`: title → map navigates. **Step 5: Commit** `git commit -am "feat: scene frame, title, village map"`

---

## Phase 4 — Manipulatives (build to contract; verify in dev)

> **Shared contract for every manipulative:** props `{ spec: ProblemSpec, onAttempt(result: {correct:boolean, response:string, usedManip:boolean}): void, onComplete(obj: {value:number}): void }`. Renders LEFT = making panel, RIGHT = `<EquationPane>` live notation. Wrong answer = a *physically truthful* in-world consequence (no red X). Port the verified interaction model from `prototype/index.html`.

### Task 12: EquationPane + PlaceValueChart (plaque builder)

**Files:** `src/renderer/src/manipulatives/EquationPane.tsx`, `PlaceValueChart.tsx`.

- [ ] **Step 1:** `EquationPane` shows standard form (commas), word form (`toWords`), and expanded form, updating live from a `number` prop.
- [ ] **Step 2:** `PlaceValueChart` — N labeled "homes" (ones→hundred-thousands), click-a-home-then-tap-a-digit (port from prototype `placeDigit/selectHome`), optional base-ten bundles toggle. Calls `onAttempt` when the learner taps "Paint the door"; if `digitsToNumber == spec.target` → success + `onComplete`, else warm reread feedback (the confused-traveler line). Period comma between thousands/hundreds.
- [ ] **Step 3:** Add a tiny pure test `placeValueChart.logic.test.ts` for the digit-array→number check it uses (reuse `digitsToNumber`).
- [ ] **Step 4: Verify** in a dev harness route: build 407 (with the zero), see the live word form, trigger the warm reread on a wrong paint. **Step 5: Commit** `git commit -am "feat: equation pane + place-value plaque builder"`

### Task 13: NumberLine (hero tool, rounding mode)

**Files:** `src/renderer/src/manipulatives/NumberLine.tsx`.

- [ ] **Step 1:** Render a kraft line with two lantern-posts (nearest multiples) + a midpoint "round up" marker + the number's dot at its proportional position (port from prototype `SCENES.roundup`). Click the nearer post → `onAttempt`; correct lights the post + `onComplete(rounded)`; wrong = gentle nudge, retry. Props accept `{ n, place, low, high, mid }` from `genRound`.
- [ ] **Step 2:** **Design note in code comment:** the same component will host fraction/decimal pins in Weeks 4–5 (don't hard-code integer-only assumptions in the geometry).
- [ ] **Step 3: Verify** in dev: round 2,847 → 3,000; lantern lights. **Step 4: Commit** `git commit -am "feat: number-line hero tool (rounding)"`

### Task 14: BaseTenBundles + column add/sub

**Files:** `src/renderer/src/manipulatives/BaseTenBundles.tsx`.

- [ ] **Step 1:** Show base-ten pieces (ones/tens/hundreds/thousands) beside a column algorithm; a carry/borrow visibly trades a bundle up/down a place; the Harvest Hall "stock bar" rises/falls = the answer made physical. `onAttempt` on submit; wrong = the stock bar visibly off, warm redo.
- [ ] **Step 2: Verify** a regrouping add and a borrow subtract in dev. **Step 3: Commit** `git commit -am "feat: base-ten bundles + column add/sub"`

---

## Phase 5 — Story + core loop

### Task 15: StoryPanel + NarrationButton (TTS) + VocabGloss + FieldGuide

**Files:** `src/renderer/src/story/*.tsx`.

- [ ] **Step 1:** `NarrationButton` uses the Web Speech API (`speechSynthesis`) for offline TTS (rate from settings; on by default). `StoryPanel` renders speaker + text with karaoke-ish current-sentence emphasis and auto-plays narration. `VocabGloss` makes flagged words tappable → kid gloss tooltip + drops a `FieldGuide` card; logs a `reading_clarify` positive event. 
- [ ] **Step 2: Verify** narration speaks; tapping a vocab word shows the gloss. **Step 3: Commit** `git commit -am "feat: story panel, offline TTS narration, vocab gloss"`

### Task 16: ComprehensionChoice (predict + comprehend-as-choice)

**Files:** `src/renderer/src/story/ComprehensionChoice.tsx`.

- [ ] **Step 1:** Render a `predict` step (any choice honored → `reading_predict` event, warm "good thinking") and a `comprehend` step (the deed + options; correct value advances; wrong → in-fiction reread from `step.reread[value]`, logs `reading_inference` with correct=false, **no red X**, retry). Port the prototype's `muddlePick` warmth exactly.
- [ ] **Step 2: Verify** the "which means 407?" beat: wrong → confused traveler + reread; right → advance. **Step 3: Commit** `git commit -am "feat: comprehension-as-choice (predict + comprehend)"`

### Task 17: ChapterScene step machine + ActivityHost

**Files:** `src/renderer/src/scenes/ChapterScene.tsx`, `src/renderer/src/activities/ActivityHost.tsx`.

- [ ] **Step 1:** `ChapterScene` walks `chapter.steps` in order, rendering the right sub-component per `ChapterStep.type` (`story`→StoryPanel, `predict`/`comprehend`→ComprehensionChoice, `make`→ActivityHost, `place`→push DecorateScene, `reward`→push RewardScene). Advancing a step is a pure index increment; the whole chapter is data.
- [ ] **Step 2:** `ActivityHost` maps `spec.kind`→manipulative (`build`→PlaceValueChart, `round`→NumberLine, `addsub`→BaseTenBundles, `read`→ReadRegister, `compare`→GateCompare, `detective`→MistakeDetective) and wires `onAttempt`→`window.lh.logEvent(...)` (logs EVERY attempt with skill, correct, attemptNo, usedManip) and `onComplete`→advance.
- [ ] **Step 3: Verify** a full data-driven chapter runs end to end in dev. **Step 4: Commit** `git commit -am "feat: chapter step machine + activity host (logs every attempt)"`

### Task 18: DecorateScene (the sacred free zone) + RewardScene + Wisp

**Files:** `DecorateScene.tsx`, `RewardScene.tsx`, `companion/Wisp.tsx`.

- [ ] **Step 1:** `DecorateScene` — click hillside to place the just-built cottage, pick a door color (paper palette); writes to `worldStore`; **never evaluated**; logs a `placement` event only as world memory. Port the prototype `placeCottage/drawPlaced`.
- [ ] **Step 2:** `Wisp` — framer-motion sprite states (idle/curious/celebrate/encourage); a speech bubble API `wisp.say(msg)`. **Encourage, never disappointment** on wrong.
- [ ] **Step 3:** `RewardScene` — small visible win (lantern/cottage glow), companion praises *strategy/persistence*, gentle optional "cozy place to stop 🌙" after ~25–30 min (from session start), optional Invitation card.
- [ ] **Step 4: Verify** place + decorate persists across app restart; reward shows. **Step 5: Commit** `git commit -am "feat: decorate free-zone, wisp companion, reward"`

---

## Phase 6 — Week-1 content + the five practice modes

### Task 19: Author Week-1 content data (Ch.1–3, cottages, vocab, gate)

**Files:** `src/renderer/src/content/week1/week1.ts`, `chapters.ts`, `cottages.ts`.

- [ ] **Step 1:** `chapters.ts` — Ch.1 "The Hill at Dusk" (wonder + meet Tova + Wisp + a `predict` step, no math), Ch.2 "The Muddled Register" (vocab front-load: register/digit/place/thousands/ones/tally; the `comprehend` 407 beat; then a `make` build), Ch.3 "The First Travelers Arrive" (finale, gated). All text in the spec's warm voice; faith enacted, never preached. Use the exact reread lines from the prototype.
- [ ] **Step 2:** `cottages.ts` — curated clean first deeds (407, 3,000, 12, 240,006) then generator ramps via `genBuild`. `week1.ts` — skill nodes + `WEEK1_GATE` config + the five practice-mode configs (each a `{title, kind, skill, count}` skin).
- [ ] **Step 3:** Validate all content through the zod schemas at load (a typo throws loudly). Add `content.test.ts` asserting `chapters` parse and the 407 comprehend step's `correct === '407'`.
- [ ] **Step 4: Verify** Ch.1→Ch.2 plays with real content. **Step 5: Commit** `git commit -am "feat: week-1 content (ch1-3, cottages, vocab, gate)"`

### Task 20: The five practice activities (skins on the manipulatives)

**Files:** `activities/ReadRegister.tsx`, `GateCompare.tsx`, `LanternRoundup.tsx`, `HarvestHall.tsx`, `MistakeDetective.tsx`.

- [ ] **Step 1:** Each is a thin story-skin that pulls a `ProblemSpec` from the matching generator and renders via the shared manipulatives: `ReadRegister`(read), `GateCompare`(compare, two travelers), `LanternRoundup`(round, NumberLine), `HarvestHall`(addsub, BaseTenBundles, stock bar), `MistakeDetective`(detective — present Pip's classic bug, she names+fixes it; targeted by recent error log). Each generates many problems (no x/y shown; "lit lanterns" style progress).
- [ ] **Step 2:** Wire them as chore markers on `VillageMapScene`. Each logs attempts via ActivityHost path.
- [ ] **Step 3: Verify** each runs ~5 reps in dev with no timer/score. **Step 4: Commit** `git commit -am "feat: five place-value practice modes"`

---

## Phase 7 — Mastery wiring, finale, dashboard, invitation

### Task 21: Mastery gate → Chapter 3 finale

**Files:** modify `VillageMapScene.tsx`, `ChapterScene.tsx`; `FinaleScene.tsx`.

- [ ] **Step 1:** On entering the map, query the event log and run `week1Complete(events)`; light each "ready" strand in-fiction. When all five pass, unlock Ch.3 finale ("The First Travelers Arrive" + gratitude beat + "Keeper of the Register"), set `masteryByGate.week1=true` in store. A gate she hasn't passed is invisible (no quiz screen).
- [ ] **Step 2: Verify** by playing enough reps to flip the gate → finale plays. **Step 3: Commit** `git commit -am "feat: week-1 mastery gate -> finale"`

### Task 22: Parent dashboard (PIN-gated, reads the log)

**Files:** `DashboardScene.tsx`; add `lh:query` dashboard aggregates in `ipc.ts`.

- [ ] **Step 1:** PIN gate = a small `7×8` problem (port prototype). On unlock, read derived aggregates: skills practiced (fractions/×/÷ pinned for later), growth-framed accuracy ("rounding 50%→80%"), recent struggles *with the misconception* ("ordered 1/4>1/2 — whole-number bias"), comprehension **evidence** strings, cozy rhythm ("played 4 of 7 days"), invitation cue cards. **Never** show WPM/reading-level/speed/streak.
- [ ] **Step 2: Verify** dashboard renders real numbers from played sessions. **Step 3: Commit** `git commit -am "feat: pin-gated parent dashboard from event log"`

### Task 23: Invitation overlay + INSTALL doc

**Files:** `story/InvitationCard.tsx`; `INSTALL.txt`.

- [ ] **Step 1:** A dismissible "lantern envelope" at natural high points (after finale: "give someone a tour"); always optional, never logged as a streak. `INSTALL.txt`: how to open the unsigned app (right-click → Open) + where data lives (userData) + how to back up (copy the file).
- [ ] **Step 2: Commit** `git commit -am "feat: optional invitation overlay + INSTALL doc"`

---

## Phase 8 — Aesthetic pass, audio, smoke test, package

### Task 24: Paper-collage aesthetic pass

**Files:** components' classes; `assets/` textures.

- [ ] **Step 1:** Apply the one-page style guide (kraft texture, torn edges, glued drop-shadows, hand-lettered headings, lantern glow, star sky, generous whitespace) across scenes; port the prototype's CSS feel. Respect `reduceMotion`.
- [ ] **Step 2: Verify** the app *looks* like Alana's cardboard world. **Step 3: Commit** `git commit -am "style: paper-collage aesthetic pass"`

### Task 25: Minimal audio (Howler) + gentle SFX

- [ ] **Step 1:** Add gentle paper-rustle/soft-chime SFX (CC0) on place/correct/lantern-light; **no buzzers**; respect a mute setting. **Step 2: Commit** `git commit -am "feat: gentle sfx (no buzzers)"`

### Task 26: Happy-path smoke test + run + (optional) dmg

**Files:** `src/renderer/src/engine/__smoke__/flow.test.ts`.

- [ ] **Step 1:** A vitest "flow" test that drives the pure pipeline: generate a build problem → solve → append events → assert `week1Complete` flips after enough correct, and the dashboard aggregate query returns sane numbers. (No browser needed — exercises the data spine end to end.)
- [ ] **Step 2:** `npm run dev` and manually walk the **golden path**: Title → Ch.1 → predict → Ch.2 vocab → 407 comprehend (try a wrong one → warm reread → right) → build 407 → decorate → round-up reps → harvest add/sub → mistake detective → gate flips → finale → check dashboard. Fix anything that breaks.
- [ ] **Step 3 (optional):** `npm run build` → electron-builder `.dmg`; if no signing, document the open step (already in INSTALL.txt).
- [ ] **Step 4: Commit** `git commit -am "test: data-spine smoke flow + week-1 golden path verified"`

---

## Self-Review (run before handing off)

- **Spec coverage:** core loop (Tasks 15–18) ✓ · repetition/practice (Tasks 8, 20) ✓ · manipulatives incl. number line (Tasks 12–14) ✓ · reading-comprehension (Tasks 15–16) ✓ · independence/TTS (Task 15) ✓ · faith-enacted content (Task 19) ✓ · mastery gate (Tasks 9, 21) ✓ · parent dashboard (Task 22) ✓ · privacy/offline (Task 2 CSP, all-local) ✓ · cardboard bonus → deferred-optional (not in critical path; add after Task 26 if time). **Gap noted:** full spaced-repetition scheduler is *deferred* (slice uses generators + rolling-window gate; the event log makes the scheduler free to add in Week 2) — explicitly out of the slice per spec §12 MVP cuts.
- **Placeholder scan:** pure-logic tasks carry real code+tests; UI tasks carry contracts + the prototype as the reference implementation (no "TBD").
- **Type consistency:** `AttemptEvent`, `ProblemSpec`, `Chapter`/`ChapterStep`, `Skill` defined once in `shared/types.ts` and reused; manipulative contract `{spec,onAttempt,onComplete}` consistent across Tasks 12–14, 17, 20.

---

## Execution

Build order follows the tasks (data spine → pure engine → manipulatives → loop → content → mastery/dashboard → polish). The riskiest/highest-value pieces (manipulatives + event log) come early, exactly as spec §12 advises. The `prototype/index.html` is the visual + interaction reference for every UI task.
