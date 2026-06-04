# Lanternhaven — Build Contracts (authoritative; do NOT deviate)

Stack: **React 18 + TypeScript + Vite + Tailwind**. No new npm deps. No network. Path alias `@/` → `src/`.
Visual reference: read `prototype/index.html` (the look + interactions are already validated there). Spec: `docs/superpowers/specs/2026-06-04-lanternhaven-design.md`.
Tone rules (hard): no timers, no red-X, no speed/score, no streaks; praise strategy not ability; wrong = warm, debuggable, in-fiction; faith enacted not preached.

Tailwind tokens available: colors `paper paper2 kraft kraftd ink inksoft glow glowsoft leaf leafd berry rose sky1 sky2 sky3 good plum`; fonts `font-hand` (headings) `font-serif` (body); animations `animate-fade animate-bob animate-pop`; helpers `.paper-texture .glued .glued-lg .lantern-glow`.

Cast (locked): **Alana** (player/hero), **Tova** (Lantern-Keeper mentor), **Pip** (impulsive boy, the Mistake-Detective culprit), **Wisp** (folded-paper lantern-sprite companion), **the Maker** (off-stage).

---

## Existing files (DONE — import from these, do not modify)

`@/shared/types.ts` exports: `Skill`, `EventKind`, `AttemptEvent` (zod+type), `ProblemKind`, `ProblemSpec` (zod+type), `StoryPanel`, `ChapterStep`, `Chapter`.
`@/engine/rng.ts` exports: `makeRng(seed)→Rng`, `randInt(rng,lo,hi)`, `shuffle(arr,rng)`.

`ProblemSpec` fields: `{ id, skill, kind:'build'|'read'|'compare'|'round'|'addsub'|'detective', prompt, target:number|string, homes?, options?:(number|string)[], place?, bug?, n?, low?, high?, mid?, a?, b?, op?:'+'|'-' }`.
`ChapterStep` union: `{type:'story',panels:StoryPanel[]}` | `{type:'predict',prompt,choices:string[]}` | `{type:'comprehend',prompt,deed,options:{label,value}[],correct,reread:Record<string,string>,success}` | `{type:'make',build:ProblemSpec,intro?}` | `{type:'place',cottageNumber}` | `{type:'reward',line}`.

---

## Engine (pure, vitest-tested). Files under `@/engine/`

`numberWords.ts`: `toWords(n:number):string` — EXACT: toWords(0)='zero', 407='Four hundred seven', 240006='Two hundred forty thousand, six', 52406='Fifty-two thousand, four hundred six', 1000000='one million'. Also `commas(n):string` = `n.toLocaleString('en-US')`.
`placeValue.ts`: `digitsToNumber(d:number[]):number` (index0=ones) e.g. [7,0,4]→407; `numberToDigits(n,len):number[]` 407,3→[7,0,4]; `expandedForm(n):number[]` 407→[400,0,7] (high→low, keeps internal zeros); `compare(a,b):'<'|'>'|'='`; `POWER_NAMES=['ones','tens','hundreds','thousands','ten-thousands','hundred-thousands']`; `PLACE_LABELS=['Ones','Tens','Hundreds','Thousands','Ten-Thousands','Hundred-Thousands']`.
`generators.ts`: `Band='easy'|'medium'|'hard'`; `genBuild(seed,band?):ProblemSpec` (target≤1e6, deterministic per seed, prompt=word or expanded form, homes=#digits); `genRead(seed,band?)` (target=word form string, n=number, options=3 word forms); `genCompare(seed,band?)` (a,b incl. longer≠bigger trap, target='<'/'>'/'=' , options ['<','>','=']); `genRound(seed,place?:'ten'|'hundred'|'thousand'|'ten-thousand')` (n,low,high,mid,place, target=rounded); `genAddSub(seed)` (a,b,op, target=result, regrouping). All deterministic.
`mastery.ts`: `GateSpec={skill,needed,window}`; `WEEK1_GATE:GateSpec[]` = build/read/compare/round/add_sub_regroup (needed 4/3/3/3/3, window 8); `gatePassed(skill,events,{needed,window}):boolean` (≥needed correct in last `window` events of that skill; misses never subtract); `week1Complete(events):boolean`; `gateProgress(events):Record<string,boolean>`.

## Storage (localStorage; the SQLite swap comes later). Files under `@/storage/`

`eventLog.ts`:
```ts
export class EventLog {
  constructor(persist?: boolean)            // default true; key 'lh.events.v1'
  append(e: AttemptEvent): void             // validates via AttemptEvent.parse
  all(): AttemptEvent[]
  recent(skill: string, n: number): AttemptEvent[]  // most-recent first
  accuracy(skill: string): number           // 0..1, 0 if none
  clear(): void
}
export const eventLog: EventLog             // singleton
export function track(e: Omit<AttemptEvent,'ts'> & {ts?: number}): void  // fills ts=Date.now(), appends to singleton
```
`store.ts`:
```ts
export interface Settings { narrationOn:boolean; ttsRate:number; reduceMotion:boolean; muted:boolean; learnerName:string }
export interface Placement { cottageId:string; x:number; y:number; doorColor:string; number:number }
export interface World { placements:Placement[]; decor:Record<string,string> }
export interface Progress { currentWeek:number; week1Complete:boolean; lastScene?:string }
export const DEFAULT_SETTINGS:Settings   // {narrationOn:true, ttsRate:0.95, reduceMotion:false, muted:false, learnerName:'Alana'}
export function getSettings():Settings; export function setSettings(p:Partial<Settings>):void
export function getProgress():Progress; export function setProgress(p:Partial<Progress>):void
export function getWorld():World;       export function setWorld(w:World):void
```

## State stores (zustand). Files under `@/state/`

`sceneStore.ts`:
```ts
export type SceneName='title'|'map'|'chapter'|'practice'|'decorate'|'reward'|'finale'|'dashboard'
interface SceneState { name:SceneName; params:any; sessionId:string; go:(n:SceneName,params?:any)=>void; back:()=>void }
export const useScene = create<SceneState>(...)   // sessionId set once at module load = String(Date.now())
```
Navigation params: chapter `{chapterId}`; practice `{mode:'read'|'compare'|'round'|'addsub'|'detective', title, skill}`; decorate `{cottageNumber}`; reward `{line, next?:SceneName, nextParams?}`.

`worldStore.ts`:
```ts
interface WorldState { placements:Placement[]; decor:Record<string,string>;
  placeCottage:(p:Placement)=>void; setDecor:(k:string,v:string)=>void; reset:()=>void }
export const useWorld = create<WorldState>(...)   // hydrate from getWorld(); on every change call setWorld(...)
```
`wispStore.ts`:
```ts
export type WispMood='idle'|'curious'|'celebrate'|'encourage'|'think'
interface WispState { message:string; mood:WispMood; visible:boolean; say:(m:string,mood?:WispMood)=>void; hide:()=>void }
export const useWisp = create<WispState>(...)
```

## Manipulatives. Files under `@/manipulatives/`

`types.ts`:
```ts
import type { ProblemSpec } from '@/shared/types'
export interface ManipResult { correct:boolean; response:string; usedManip?:boolean }
export interface ManipProps { spec:ProblemSpec; onAttempt:(r:ManipResult)=>void; onComplete:(obj:{value:number})=>void }
```
Components (named exports, conform to `ManipProps` except EquationPane):
- `EquationPane.tsx`: `export function EquationPane({value}:{value:number})` — shows standard form (commas), word form (toWords), expanded form; the live "Story Ledger".
- `PlaceValueChart.tsx`: `export function PlaceValueChart(p:ManipProps)` — N homes (ones→) from `spec.homes`; click-home-then-tap-digit; live `<EquationPane value={built}/>` on the right; a "🖌️ Paint the door" button calls onAttempt; if built===Number(spec.target)→onComplete + glow, else warm reread (confused-traveler line, NO red). Port prototype's builder.
- `NumberLine.tsx`: `export function NumberLine(p:ManipProps)` — uses spec.n/low/high/mid/place; two lantern-posts + midpoint; click nearer post → onAttempt; correct lights post + onComplete(rounded). Comment that fractions/decimals reuse it later.
- `BaseTenBundles.tsx`: `export function BaseTenBundles(p:ManipProps)` — uses spec.a/b/op; base-ten pieces + column algorithm + a stock bar; submit → onAttempt/onComplete.

## Story + companion. Files under `@/story/` and `@/companion/`

- `@/story/StoryView.tsx`: `export function StoryView({panels,onDone}:{panels:StoryPanel[];onDone:()=>void})` — renders speaker+text, auto-narrates (NarrationButton), vocab words tappable; "Continue →" → onDone.
- `@/story/NarrationButton.tsx`: `export function NarrationButton({text}:{text:string})` — Web Speech API `speechSynthesis` (offline TTS), respects settings.narrationOn/ttsRate/muted.
- `@/story/VocabGloss.tsx`: `export function VocabGloss({word,gloss}:{word:string;gloss:string})` — dotted word with tap/hover gloss tooltip; logs `track({kind:'reading_clarify',skill:'reading_vocab',...})`.
- `@/story/ComprehensionChoice.tsx`: `export function ComprehensionChoice({step,sessionId,onDone}:{step:Extract<ChapterStep,{type:'predict'}>|Extract<ChapterStep,{type:'comprehend'}>;sessionId:string;onDone:(r:{correct:boolean;value:string})=>void})` — predict: any choice honored (good thinking) → track reading_predict; comprehend: correct value advances (show step.success), wrong → in-fiction reread from step.reread[value] (warm, retry, NO red) → track reading_inference. Port prototype `muddlePick` warmth.
- `@/companion/Wisp.tsx`: `export function Wisp()` — reads useWisp; folded-paper lantern sprite (animate-bob) + speech bubble; encourage never disappoint.

## Scenes. Files under `@/scenes/`  (no props; read stores; navigate via useScene().go)

- `SceneFrame.tsx`: `export function SceneFrame({children}:{children:React.ReactNode})` — full-screen night→paper background + starfield + `<Wisp/>` overlay; centered paper "stage" card (.paper-texture .glued-lg) wrapping children.
- `TitleScene.tsx`, `VillageMapScene.tsx` (hub: shows placed cottages from useWorld + chore markers → go('practice',{mode...}) or go('chapter',{chapterId}); lights "ready" strands from gateProgress(eventLog.all())), `DecorateScene.tsx` (free zone: click hill to place cottage via useWorld.placeCottage + door-color palette; never graded; then go('reward' or 'map')), `RewardScene.tsx` (small win, Wisp praises strategy, optional cozy-stop + invitation, then go back per params.next), `FinaleScene.tsx` ("The First Travelers Arrive" + gratitude beat → setProgress({week1Complete:true})), `DashboardScene.tsx` (PIN gate 7×8; reads eventLog → skills practiced, growth-framed accuracy, comprehension evidence, rhythm; NEVER WPM/reading-level/speed/streak).
- `ChapterScene.tsx`: `export function ChapterScene()` — reads useScene().params.chapterId, loads chapter via `getChapter(id)` from content, walks `chapter.steps` with an internal index: story→StoryView, predict/comprehend→ComprehensionChoice (log), make→`<ActivityHost spec={step.build} sessionId weekId onComplete={...}/>`, place→go('decorate',{cottageNumber}), reward→go('reward',{line,next:'map'}). On chapter end → go('map') (or finale for ch3).
- `ActivityHost.tsx`: `export function ActivityHost({spec,sessionId,weekId,onComplete}:{spec:ProblemSpec;sessionId:string;weekId:string;onComplete:(value:number)=>void})` — maps spec.kind→manipulative (build→PlaceValueChart, round→NumberLine, addsub→BaseTenBundles, compare→a simple inline `<` `>` `=` picker, read→a simple word-form picker, detective→PlaceValueChart in fix mode); wires onAttempt→`track({kind:'math_attempt',skill:spec.skill,itemId:spec.id,correct,attemptNo,sessionId,scene:'activity',weekId,response})` (log EVERY attempt) and onComplete→passes value up. Two reps panels NOT required here; the manipulative owns its own EquationPane.
- `PracticeScene.tsx`: `export function PracticeScene()` — reads params.{mode,skill,title}; pulls a sequence (~6) of generated ProblemSpecs (gen* by mode, seeds from a counter), runs each through ActivityHost; cozy "lanterns lit" progress (never x/y); when done go('map'). No timer.

## Content. Files under `@/content/week1/`

- `chapters.ts`: `export const WEEK1_CHAPTERS: Record<string,Chapter>` for `ch1`,`ch2`,`ch3`; `export function getChapter(id:string):Chapter`. Use the EXACT story + the 407 comprehend beat + warm reread lines from `prototype/index.html` and `.research/week1-vertical-slice-spec.md` §2. ch1=arrival+predict (no math); ch2=vocab front-load + 407 comprehend + a make(build 407); ch3=finale gate text.
- `cottages.ts`: `export const CURATED_DEEDS:{target:number;prompt:string}[]` = [{407,'four hundred seven'},{3000,'three thousand'},{12,'twelve'},{240006,'two hundred forty thousand, six'}]; plus `buildSpecFor(target,prompt):ProblemSpec`.
- `week1.ts`: `export const WEEK1 = { id:'week1', title:'Lantern Square', practiceModes:[{key,title,mode,skill}], gate:WEEK1_GATE }` covering read/compare/round/addsub/detective.

## Integration (orchestrator writes): `@/App.tsx` switches on `useScene().name` → renders the scene inside `<SceneFrame>`.
