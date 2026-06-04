# Lanternhaven — Week 1 Vertical Slice Spec

**Theme: PLACE VALUE — "Alana Arrives in Lanternhaven"**
**Standards: 4.NBT.1–4** (read/write/compare numbers to 1,000,000; rounding; standard-algorithm add/subtract)
**Goal: ship a polished, end-to-end, genuinely fun ~1-week build that Alana can play fully solo, today.**

> This is the FIRST thing we build. It must be complete on its own — a small, beautiful, finishable arc — not a stub of a bigger thing. Everything here is scoped so one developer (with AI help) can ship it in ~a week. The "MVP Scope Cut" section (§9) is the contract for what's IN vs. deferred. When in doubt, cut to §9.

---

## 0. The North Star for Week 1

Alana is a traveler who crests the hill at dusk and sees Lanternhaven for the first time: a cozy village under an enormous sky of stars, lanterns just being lit. The village has been **waiting for someone who can count, sort, and set things in their right place** — because more travelers are coming, and Lanternhaven has fallen into a gentle muddle. The Lantern-Keeper greets her not as a student but as **the new Keeper of the Register** — the one who helps the village know how many of everything it has, and put each number in its right home.

That single metaphor — **"every digit has a home, every thing has its place"** — *is* place value. It is also hospitality, order, and welcome. Week 1's whole job: make Alana feel **chosen, capable, and at home**, while she quietly masters reading/writing/comparing/rounding numbers to 1,000,000 and standard-algorithm add/subtract — with **lots and lots of reps**, all disguised as helping the village get ready.

**The acid test applied to every Week-1 activity:** *If I deleted the place-value math, would the action still make sense?* If yes, it's chocolate-covered broccoli — rebuild it. (In Week 1 the answer is always "no": the number she builds **is** the cottage number, the harvest count, the lantern total.)

---

## 1. The Cast (Week 1 introduces all of them; tiny, warm, reusable)

Keep it tiny — 1 hero avatar + 3 villagers + 1 companion + an off-stage Maker. All reused every later week.

| Character | Role in Week 1 | Voice / function |
|---|---|---|
| **Alana (the avatar)** | The newly-arrived traveler, named **Keeper of the Register**. The player. | Her *making and care* are the decisive strength. She is never a sidekick. |
| **Mara Lantern, the Lantern-Keeper** | The warm grandmotherly mentor who welcomes Alana and hands her the Register. Front-loads vocabulary, asks (never tells). | Mentor wisdom only when *asked*; short, proverb-shaped. Models good-reader think-alouds early, fades them. |
| **Pip** | The brave, impulsive village boy who "already counted everything" — and got it muddled (great mistakes to debug). | Comic-relief + the in-world source of the **Mistake Detective** beats. His errors are the classic place-value bugs. |
| **Bramble** | A small paper-collage **companion creature** (a hedgehog made of folded kraft paper) who lives on the number line. | The one animated companion (Rive v2 / sprite v1). Reacts to right/wrong with warmth; asks "Wait — did you get that part?" (metacognition). |
| **The Maker** *(off-stage, never on screen)* | The One who "lit the stars over Lanternhaven." | Fingerprints only: the beauty of the stars, the rightness of welcome. Characters are grateful to him; he never lectures. |

**Faith framing for Week 1 (enacted, never preached):** putting every number and every traveler *in their right place* is **hospitality and order** — making room, so no one who arrives is left uncounted or unwelcome. The values surfaced this week: **welcome / hospitality, honesty (counting truthfully), and stewardship (caring for what the village has).** No narrator morals. No sermon. One optional short gratitude beat when the first cottages glow.

---

## 2. The Opening Story — Chapters 1–2 (the welcome + the first need)

Delivered as illustrated story panels (cardboard/construction-paper collage), text on screen + warm TTS narration (see §9 for the narration MVP). Reading level: rich but accessible; **comprehension, not decoding, is the target** — so every comprehension beat is about *meaning* (inference, motivation, cause/effect), never surface recall.

### Chapter 1 — "The Hill at Dusk" (pure welcome, no math gate; establish wonder + relatedness)
- **WONDER beat (opens the whole app):** Alana crests the hill. The sky is *thick* with stars — more than she's ever seen. A field of lanterns flickers awake below. Narration: *"They say the Maker lit these stars first, before anything else, so travelers would always find their way home."*
- **Meet Mara**, who is lighting lanterns. She's been hoping someone would come — the village is getting ready for a season of travelers and "everything's gotten into a bit of a muddle." She doesn't know how many cottages are ready, how many lanterns are lit, how many baskets the harvest gave.
- **The companion appears:** Bramble the paper hedgehog tumbles out of a basket. He "lives on the line" — foreshadows the number line.
- **PREDICT gate (reading comprehension, low-stakes, ungraded):** *"Mara needs help getting Lanternhaven ready before the travelers come. What do you think she'll ask you to do first?"* (2–3 warm choices; any choice is honored and leads on — this teaches prediction, not a "right answer.")
- **No math yet.** End Chapter 1 on Mara handing Alana a big, blank, beautiful book: **The Register.** "Will you be our Keeper of the Register?" → Alana says yes → soft chime, the first lantern by the Register House glows. **First visible win, zero math required.**

### Chapter 2 — "The Muddled Register" (the first NEED + the first comprehension choice that gates the first MAKE)
- **Front-load vocabulary (attacks her #1 hidden gap):** Mara, turning pages, names the words Alana will need, as part of the story: **"register," "digit," "place," "thousands," "ones," "tally."** Each is tappable for a kid-friendly gloss that also drops a "field-guide" card into her world (background knowledge as a collectible).
- **The need revealed:** The Register's first page is the **Cottage Roll** — every cottage needs its number painted on its door so travelers can find the right one. Pip "helpfully" already numbered some… but he wrote *four hundred and seven* as **47** (forgot the placeholder zero) and put **2** where it should say **200**. The doors are muddled; travelers will knock on the wrong homes.
- **COMPREHEND beat (the gating choice — motivation + cause/effect, NOT recall):** Mara reads aloud the deed for the first cottage: *"This is Old Fern's cottage — the four-hundred-and-seventh home built in Lanternhaven."* Alana must choose **which painted number actually means four hundred seven**: `47`, `407`, `470`, `4007`. This is a **comprehension-as-place-value** beat: she has to map the *spoken/word form* to the *standard form*, and understand *why the zero matters* (without the 0, travelers find the wrong door — cause/effect made visible). A wrong pick → Pip cheerfully knocks on the wrong door, a confused traveler answers, Mara *warmly re-explains* ("the 0 holds the tens' place so the 4 stays in the hundreds"), and Alana tries again. **No red X, no shame** — a confused-traveler animation and a reread.
- This choice **unlocks the first MAKE** (numbering the cottages — §3).

> **Why this is the right opener:** It fuses all three threads on day one. *Reading* = understand Mara's deed and Pip's mistake. *Math* = place value is literally which digit lives in which house. *Making* = she paints/places the cottage numbers and her village lights up. And the faith note (welcome, every home findable) is enacted, never said.

---

## 3. The First Build — the full READ → COMPREHEND → MAKE → PLACE loop

**Build: "Number the Cottages."** This is the canonical Week-1 loop and the template every other build copies.

### READ (the need + clue + materials)
- Chapter 2 reveals the need (cottages must be correctly numbered) and the materials (a stack of **blank door-plaques** and a **paint set of digit-tiles** 0–9).
- A clue card from Mara: *"Each cottage's number tells its story — read it from the deed, place each digit in its right home."*

### COMPREHEND (the choice that requires understanding)
- For each of the first cottages, Mara's **deed is given in word form or expanded form** (e.g., *"two hundred forty thousand, six"* / *"4 hundred-thousands + 0 ten-thousands + 7 thousands + 0 hundreds + 0 tens + 9 ones"*). Alana must understand it to build it. **Reading the deed correctly is the gate** — misread the deed and she'll build the wrong plaque.
- The very first cottages are **curated clean** (407, 3,000, 12, 240,006) so she gets early wins; numbers grow toward 1,000,000 across the build.

### MAKE (place value literally sizes/builds the object — the math's output IS the cottage number)
- The core manipulative appears: the **Place-Value Plaque Builder** (see §5). Six "homes" left→right: **hundred-thousands, ten-thousands, thousands, hundreds, tens, ones.** Each home is a labeled wooden slot styled like a tiny shelf on the door-plaque.
- Alana **drags digit-tiles** (and/or drags base-ten/place-value bundles) into each home to build the number the deed describes. The screen shows **two representations side-by-side at all times** (CRA): the **collage manipulative** (bundles/tiles) on the left, the **growing standard-form number + word form** on the right, updating live as she places each tile.
- **Zero-as-placeholder is felt, not told:** to build 407 she must put a `0`-tile in the *tens* home or the `4` slides into the wrong house and the plaque visibly reads `47` — a wrong-sized door number that doesn't match the deed. Debuggable, in-world, never a buzzer.
- The **output of the math IS the object:** the digits she places literally become the number painted on that cottage's door. Correct → the plaque snaps onto the door and the cottage's window lights warm gold.

### PLACE & DECORATE (free, never graded — the sacred zone)
- After each cottage is correctly numbered, Alana **places that cottage on her village hillside** (drag to any spot) and **decorates freely**: paper palette of door colors, window-box flowers, lantern styles, a path of torn-paper stepping stones. **Zero math, zero evaluation.** This is hers.
- **World memory:** the village hillside permanently grows. By the end of the build, a cluster of correctly-numbered, glowing cottages she arranged and decorated is *her* Lanternhaven. This is the competence + relatedness payoff and the thing she'll want to show Dad (see §8 Invitation Moments).

### The loop, one line:
**READ the deed → COMPREHEND which number it means & why the zero matters → MAKE it in the Place-Value Plaque Builder (the number you build IS the door number) → PLACE & DECORATE the cottage on your hill → the village lights up and the story advances.**

---

## 4. Practice Activities — LOTS of place-value reps, all in-world

Repetition is a hard constraint. Week 1 needs **high-volume, spaced, spiraling** place-value practice that never feels like a worksheet. Each practice mode is a small village chore, retry-friendly, no timer, no streak, no score. The **same** Place-Value Plaque/Chart/Number-Line components are reused so there's nothing new to learn — just more reps with fresh numbers. Numbers are **procedurally generated** within grade-4 ceilings (≤ 1,000,000) with curated difficulty ramps.

> **Rep budget target for Week 1:** ~120–180 individual place-value interactions across the week (build + read/write + compare + round + add/subtract), spread over ~5 short daily sessions, with **spiral re-serving** of earlier skills inside later chores. No single sitting is long; the volume comes from spacing.

### 4.1 "Number the Cottages" (build/write reps) — the main loop above
Read a deed (word/expanded form) → build standard form on the plaque. **Spirals all week:** new cottages keep arriving as travelers come, so this is the evergreen rep engine. ~6–10 cottages/day.

### 4.2 "Read the Register Aloud" (read reps — standard → word/expanded form)
The inverse of 4.1. A number is painted on a plaque; Alana taps/drags word-form chips ("three hundred", "thousand", "forty") to *read it back*, or chooses the matching expanded form. Bramble "reads along." Strengthens read/write both directions. ~8–12 reps/day.

### 4.3 "Two Travelers at the Gate" (compare reps — 4.NBT.2: <, >, =)
Two travelers arrive; each carries a number (their "miles traveled," "lanterns made," etc.). The **gatekeeper can only admit them in order** — Alana places `<`, `>`, or `=` between the two numbers, scaffolded by the place-value chart (line digits up by place; compare from the left). Wrong → the travelers gently bump and Mara nudges "compare the biggest home first." ~10–15 reps/day, numbers up to 1,000,000.

### 4.4 "Lantern Round-Up" (rounding reps — 4.NBT.3) — number line is the hero
Mara needs an *estimate* — "about how many lanterns?" — to order paper from the next village. Alana rounds a number to a named place (ten, hundred, thousand, ten-thousand). **The number line is the hero tool:** the number sits on a 0-anchored line between two "lantern posts" (the two nearest multiples); Alana sees which post it's closer to and **slides it home**, then reads the rounded value. Halfway gets the explicit "round up" rule with the midpoint marked. ~8–12 reps/day. *(This number line is the same component reused for fractions/decimals in Weeks 4–5 — establishing the hero tool early.)*

### 4.5 "Stock the Harvest Hall" (add/subtract reps — 4.NBT.4: standard algorithm)
The harvest comes in; the Harvest Hall must be stocked to feed arriving travelers. Alana **adds** day's baskets to the running total and **subtracts** what's eaten — using the **standard algorithm with regrouping**, shown with **two representations side-by-side**: base-ten bundles being regrouped (carry/borrow shown as a bundle of 10 trading up a place) next to the column algorithm with the little carried/borrowed digits. The Hall's stock bar visibly rises/falls = the answer made physical. ~6–10 multi-digit problems/day, regrouping required, sums/differences within grade-4 range.

### 4.6 "Mistake Detective: Pip's Muddle" (error-analysis reps — the highest-value comprehension+math beat)
Pip presents his miscounts; Alana **diagnoses and fixes** the classic place-value bugs:
- forgot the placeholder zero (`47` for 407),
- digit-value vs place confusion (called the `4` in 240 "four"),
- "longer number is bigger" (`9,000` vs `12,000`),
- regrouping slip (forgot to carry).
She finds the bug, names it ("the zero fell out of its home!"), and repairs it. **Mistakes are framed as brain-growth and as *debuggable in-world consequences*** — exactly the research rule. Pip is grateful, never humiliated. ~3–5/day, rotating bug types. This doubles as reading-comprehension (she must understand *what Pip meant to count* vs *what he wrote*).

> **All five practice modes reuse the Place-Value Chart, Plaque Builder, and Number Line.** No new UI per mode = faster build + zero learning-curve tax + maximum reps. Each mode is just a different *story chore* wrapped around the same manipulatives.

---

## 5. Manipulatives (the place-value tool set)

One small, reusable manipulative kit — the visual heart of Week 1. All rendered in the cardboard/collage aesthetic (kraft texture, torn edges, glued-shadow depth). Crisp DOM/SVG text (not WebGL) so a strong reader gets sharp numbers.

### 5.1 Place-Value Chart / Plaque Builder (primary)
- Six labeled "homes" left→right: **HThousands · TThousands · Thousands · Hundreds · Tens · Ones**, with the comma groupings shown (period coloring: thousands period vs ones period subtly tinted, like construction-paper bands).
- Accepts **drag-drop digit-tiles (0–9)** AND **base-ten/place-value bundles** (a "bundle of 10" graphic that visibly trades up: ten ones snap into one ten-rod, ten ten-rods into one hundred-flat, etc., up the chart). This is the concrete→representational bridge: she can work in bundles when a number is hard, tiles when she's confident — **dropping back to bundles is never framed as failure.**
- **Live-linked notation:** as she builds, the standard form, the word form, and the expanded form all update beside it. Watching the picture and the symbol move together is the CRA spine made literal.

### 5.2 The Number Line (the hero tool, introduced in Week 1)
- A horizontal kraft-paper line with lantern-post tick marks. Used for **rounding** (which post is the number nearest?) in Week 1.
- **Deliberately the same component** that will host fractions (1/2) and decimals (0.5) landing on the same point in Weeks 4–5. Establishing it now means it's a familiar friend, not a new tool, when the hardest content arrives. Bramble the companion literally lives and hops on this line.

### 5.3 Base-Ten Bundles (for add/subtract regrouping)
- Ones cubes, ten-rods, hundred-flats, thousand-cubes as torn-paper collage pieces. Used in §4.5 to *show* the carry/borrow as a physical trade beside the algorithm. Reused as the bundle source for the Plaque Builder.

That's the whole kit. Three components, reused everywhere.

---

## 6. The Mastery Gate (how Week 1 is "complete")

Mastery is demonstrated, low-stakes, and **retry-friendly** — never a timed test. Week 1 completes when Alana can do all of the below *across spaced sessions* (tracked in the append-only attempt log, evaluated on a rolling recent-window so an early stumble never permanently counts against her).

**The win condition ("Keeper of the Register"):** Lanternhaven is ready for the travelers — the cottages are numbered, the gate is in order, the lanterns estimated, the Harvest Hall stocked. Concretely, Alana has demonstrated:

1. **Read/write to 1,000,000** — correctly builds (standard form) from word/expanded form **and** reads back (word/expanded) from standard form, including **numbers with internal/trailing zeros** (placeholder mastery). *Rolling recent accuracy across §4.1 + §4.2.*
2. **Compare** — places `<`/`>`/`=` correctly for pairs up to 1,000,000, including the "longer ≠ bigger" trap. *§4.3.*
3. **Round** — rounds to ten, hundred, thousand, and ten-thousand using the number line, including a halfway case. *§4.4.*
4. **Standard-algorithm add & subtract** — multi-digit with **regrouping** (carry and borrow), within grade-4 range. *§4.5.*
5. **Zero-as-placeholder** — explicitly demonstrated by correctly handling at least a few numbers where a missing/extra zero changes the value (built into 1 + via the Mistake Detective fix in §4.6).

**Gate mechanic, in fiction:** when the rolling-window evidence clears each strand, that part of the village "comes ready" (cottages glow, the gate-keeper smiles, the Hall fills, the round-up paper order ships). When all five are ready, **Chapter 3 — "The First Travelers Arrive"** plays: at dusk, lanterns all lit, the first travelers crest the hill and Alana's correctly-numbered, decorated village welcomes them home. Mara names her, truly, **Keeper of the Register.** A short, honest gratitude beat (the Maker's stars, the work of her hands). **This is the Week-1 finale and the natural hand-off to Week 2.**

**Mastery rules (from research):** no timers, no speed, no streaks. Praise **strategy & persistence** ("you found Pip's missing zero," "you stuck with the tricky one"), never ability. A miss never blocks her — it just means a few more friendly reps of that chore before that part of the village "comes ready." She is **never stuck waiting on a grown-up** to advance.

---

## 7. Screen Flow / Scene List (what a dev implements)

Scene-router model: **Map → Chapter → Activity → Reward**, React-DOM-first, each scene a route. Listed in build order.

| # | Scene (route) | What it is | Key components | Persistence writes |
|---|---|---|---|---|
| S0 | **Boot / Title** (`/`) | "Lanternhaven" title over the starfield; Continue or New. | Starfield, title card | load profile/progress |
| S1 | **Story Panel** (`/chapter/:id`) | Illustrated story beats (Ch.1–3) with text + TTS narration; tappable vocab glossary. | `StoryPanel`, `NarrationPlayer`, `VocabGloss` | none (read events optional) |
| S2 | **Comprehension Choice** (`/chapter/:id/choose`) | Predict/comprehend beats; warm choices; misread → reread loop. | `ChoicePanel`, in-fiction feedback | attempt-event (comprehension) |
| S3 | **Village Map / Hillside** (`/village`) | The hub. Her growing, decorated Lanternhaven; entry points to today's chores (cottages, gate, lanterns, hall, Pip). Shows what's "ready." | `VillageMap`, `ChoreMarkers`, progress glow | none (renders state) |
| S4 | **Plaque Builder Activity** (`/make/cottage`) | The first build + §4.1/§4.2 read/write reps. Manipulative + live notation side-by-side. | `PlaceValueChart`, `DigitTiles`, `BaseTenBundles`, `LiveNotation` | attempt-events (per number) |
| S5 | **Gate / Compare Activity** (`/practice/compare`) | §4.3 two-travelers comparison. | `PlaceValueChart`, `CompareGlyphs` | attempt-events |
| S6 | **Lantern Round-Up Activity** (`/practice/round`) | §4.4 rounding on the number line. | `NumberLine`, `RoundingPosts`, `Bramble` | attempt-events |
| S7 | **Harvest Hall Activity** (`/practice/addsub`) | §4.5 standard-algorithm add/subtract with bundle regrouping. | `BaseTenBundles`, `ColumnAlgorithm`, `StockBar` | attempt-events |
| S8 | **Mistake Detective Activity** (`/practice/detective`) | §4.6 diagnose/fix Pip's place-value bugs. | reuses chart + `BugCard` | attempt-events |
| S9 | **Place & Decorate** (`/decorate`) | The free, ungraded creative zone; drag/place/style the just-built object on the hillside. | `DecorPalette`, `DragPlace`, world canvas | world-state (placement/decor) |
| S10 | **Reward / Beat Complete** (`/reward/:id`) | Small visible win: lantern lights, cottage glows, "village came a little more ready." Companion celebrates strategy/persistence. | `RewardPop` (Framer Motion), `CompanionReact` | progress flags |
| S11 | **Chapter 3 Finale** (`/finale`) | "The First Travelers Arrive" — Week-1 capstone + gratitude beat + "Keeper of the Register." | `StoryPanel`, big reward sequence | mark Week-1 complete |
| S12 | **Invitation Moment overlay** | Optional warm prompt to show Dad/Mom/brother the village. Skippable, never blocking. | `InvitationCard` | none |
| S13 | **Parent Dashboard** (`/grownup`) | PIN-gated by a small math problem (e.g., 7×8); reads the attempt log: time-in-app, skills practiced, recent struggles. **Reports comprehension/strategy evidence, NOT speed or reading level.** | `MathGate`, `ProgressReadout` | reads SQLite |

**Daily session shape (Cozy Grove pacing, ~20–30 min, natural stop):**
`S3 Village Map → today's Chapter beat (S1/S2) → the day's MAKE (S4) → 2–3 short practice chores (S5/S6/S7/S8, spiraled) → S9 decorate → S10 reward → optional S12 invitation.` Ends on a visible win that leaves her wanting tomorrow. **No binge:** the day's new chapter + buildable is the dose; the map shows "come back tomorrow, more travelers are on the road."

---

## 8. Independent-First + Invitation Moments (David's constraint #1)

- **Fully solo:** TTS narration + tappable vocab glosses mean Alana never needs an adult to read for her. Every gate is retry-friendly and self-advancing — **she is never blocked waiting on a grown-up.** Hints are guiding questions/visual nudges from Mara or Bramble, never a breadcrumb to the answer.
- **Optional Invitation Moments (warm, skippable, never required):**
  - After Chapter 3 finale: *"Want to give someone a tour of Lanternhaven?"* → a guided "show Dad your village" walk-through (she narrates what she built and why).
  - A "**Two Travelers**" compare round can be flagged "play this one with a grown-up?" — a 2-minute co-op where a brother reads one traveler's number aloud.
  - The Mistake Detective beat has an optional "**catch the bug together**" mode.
  - Parent cue cards surfaced in S13: *"What are you making? How'd you figure that out?"* — admiring audience, **never tutor/corrector.**

---

## 9. MVP Scope Cut — what's IN the 1-week slice vs DEFERRED

This is the contract. Build the IN column; stub or skip the DEFERRED column. The slice must be **end-to-end and delightful** with only the IN column.

### IN (ship this week)
- **Story:** Chapters 1, 2, 3 written + illustrated (collage panels). Cast of 5. The full arrival arc.
- **Core loop:** READ → COMPREHEND → MAKE → PLACE → reward, fully working for "Number the Cottages."
- **Manipulatives:** Place-Value Chart/Plaque Builder (digit-tiles + bundles, live notation), Number Line (rounding), Base-Ten Bundles (add/sub regrouping). All three.
- **Practice modes:** all five (§4.1–4.6) — but each is "just a story skin on the same 3 components," so the cost is content/config, not new engines. Numbers procedurally generated within grade-4 ceilings with a hand-tuned difficulty ramp.
- **Mastery gate:** rolling-window evaluation over the attempt log; the five-strand "village comes ready" → Chapter 3 finale.
- **Decorate zone:** drag/place + a modest paper-palette of decor (doors, windows, lanterns, paths). Persistent world state.
- **Narration v1:** **on-screen text + system/offline TTS** (so it ships zero-network and solo-readable today). Warm human voice-over recorded for Chapters 1–3 only **if time allows**; practice-mode lines stay TTS.
- **Companion v1:** **Bramble as a simple animated sprite** (a handful of Framer-Motion/spritesheet states: idle, happy, "hmm?", celebrate). Enough warmth, low cost.
- **Persistence:** electron-store (profile/progress/world-state) + better-sqlite3 (append-only attempt-event log).
- **Parent dashboard:** minimal — math-gated route showing time-in-app, skills practiced, recent struggles. Read-only.
- **Packaging:** runs in dev (electron-vite) for the family; a `.dmg` is nice-to-have this week (can ship dev build first).

### DEFERRED (explicitly NOT in Week 1)
- **Rive companion** with full state machine → **deferred** (sprite v1 is enough; upgrade later).
- **Recorded human voice-over** for all practice lines → deferred (TTS covers it; record hero chapters only if spare time).
- **The phygital / real-cardboard quest** (print a template, cut real cardboard, photograph to verify) → **deferred to an optional bonus.** *If* there's spare time, add ONE optional "make a real paper door-plaque for cottage #407" printable as a delightful extra — but the slice is complete and fun without it. (The real-cardboard maker bridge becomes a first-class feature in later weeks.)
- **Adaptive difficulty engine** beyond the hand-tuned ramp → deferred (the log makes it free later).
- **Audio polish** (full Howler sprite, ambient soundscape) → deferred; ship with minimal gentle SFX + narration.
- **Animated weather/season transitions, lighthouse/lantern-tower builds, multi-day persistence beyond Week 1** → deferred to Weeks 2–7.
- **PIN-gated dashboard charts/trends** → deferred; v1 is a simple readout.
- **PixiJS GameCanvas** → not needed in Week 1 at all.

---

## 10. Build Order for the Dev (one-week sequence)

1. **Scaffold** (electron-vite + React-TS + Tailwind), scene router, electron-store + better-sqlite3 with the typed preload bridge, attempt-event log schema (`skill, prompt, response, correct?, timestamp`).
2. **The three manipulatives** as standalone, reusable components with the live-notation side-by-side pattern (this is the riskiest/highest-value tech — do it first, demo it in isolation).
3. **The core loop on "Number the Cottages"** (S1→S2→S4→S9→S10) — get one beautiful cottage built, placed, lit, end-to-end. This is the proof of life; it should feel *good* before anything else is added.
4. **Wrap the other four practice modes** as story-skins on the same components (S5–S8) — fast once #2 exists.
5. **Story content** for Ch.1–3 + vocab glosses + TTS wiring + Bramble sprite states.
6. **Mastery gate logic** (rolling-window over the log) → Chapter 3 finale (S11).
7. **Decorate palette polish + world persistence + reward juice** (Framer Motion).
8. **Minimal parent dashboard** (S13) + optional Invitation overlay (S12).
9. **Aesthetic pass** (collage textures, palette from real construction paper, hand-lettered headings) — the highest charm-per-effort lever; reserve real time for it.
10. *(If time)* the optional printable cardboard plaque + recorded chapter VO + `.dmg`.

---

## 11. Tone & Anti-Pattern Checklist (pin this above the dev's desk)

- ✅ Math is the **verb** — the number she builds **is** the cottage number; a missing zero **is** a wrong door. ❌ No quiz bolted in front of a reward.
- ✅ Mistakes = **brain growth + debuggable in-world consequence** (confused traveler, lopsided count). ❌ No red X, buzzer, timer, streak, speed score, leaderboard, or "game over."
- ✅ Praise **strategy/persistence** ("you found the missing zero"). ❌ Never "you're so smart / a math natural."
- ✅ **Two representations side-by-side** on every math screen (manipulative + notation). ❌ Never open on bare symbols.
- ✅ Comprehension beats are about **meaning** (motivation, cause/effect, inference). ❌ No "what color was the door?" recall.
- ✅ Faith **enacted** (welcome, honest counting, stewardship; the Maker's stars off-stage). ❌ No narrator moral, no sermon, no prayer-as-cheat-code, no cardboard saints.
- ✅ **Independent-first**, retry-friendly, never blocked on an adult; Invitations are warm & optional. ❌ Parent is admiring audience, never hovering corrector.
- ✅ **Lots of reps**, spaced & spiraled, within grade-4 ceilings (≤ 1,000,000). ✅ The decorate zone is **100% free and never graded.**
- ✅ Cozy daily dose with a **natural stop** that makes tomorrow feel like a gift. ❌ Not bingeable.
```
