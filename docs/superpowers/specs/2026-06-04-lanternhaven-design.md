# Lanternhaven — Design Document

*A cozy, craft-driven, narrative desktop app that helps Alana relearn and master 4th-grade math over 7 summer weeks — so she walks into 5th grade confident.*

This is the project spec. It integrates eight specialist components (world & cast, the 7-week arc, the practice engine, the reading-comprehension system, the math manipulatives, the cardboard bridge & family invitations, the technical architecture, and the Week-1 vertical slice) into one implementable plan. It is grounded in two research briefs (`/Users/david/Repo/alana-math-toys/.research/math-brief.md`, `/Users/david/Repo/alana-math-toys/.research/story-brief.md`) and stays strictly within the locked design decisions.

---

## 0. Canonical Cast & Names (LOCKED 2026-06-04)

The Week-1 draft and the world bible diverged on a few names; **this table is now the single source of truth.** Earlier draft files (`.research/week1-vertical-slice-spec.md`, `.research/world-bible.md`) use some superseded placeholders — implementation follows THIS table.

| Canonical name | Role | Supersedes / note |
|---|---|---|
| **Alana** (a player-chosen world-name is allowed) | **The hero — the player's own avatar.** *Her* making and care are the plot-deciding strength; never a sidekick. | The avatar IS the player. (Replaces the draft's separate "Wren.") |
| **Tova** | The warm Lantern-Keeper / Lamplighter **mentor** who welcomes Alana and hands her the Register; front-loads vocabulary, rations wisdom, models then fades good-reader think-alouds. | (Replaces the Week-1 draft's "Mara Lantern.") |
| **Pip** | The brave, impulsive village **boy** whose cheerful miscounts are the classic place-value bugs — the recurring **Mistake Detective** culprit; grows in patience by notches, never "cured." | The boy co-protagonist (satisfies "boy + girl characters"). |
| **Wisp** | The **one** animated **companion**: a little **folded-kraft-paper lantern-sprite** who lives on the number line and models good-reader/good-maker habits, then fades. Warm, curious, never corrective. | (Replaces the Week-1 draft's "Bramble the hedgehog.") |
| **The Maker** | **Off-stage always.** "Lit the stars over Lanternhaven so no traveler walks in the dark." Fingerprints only — never an on-screen lesson-giver. | The quiet imago-Dei framing under the build loop. |

**Recurring townsfolk (introduced in later weeks), each tied to a math strand + value:** **Mara** (orchard-keeper's daughter — fair-sharing / generosity), **Old Bram** (the ledger-keeper — place value / stewardship), **Sela** (the weaver — fractions / honesty), **Granny Posy** (the gardener — patterns / wonder), **Mr. Finch** (the carpenter — multiplication / service), **Doral** (the miller — division / diligence). *Dropped placeholder alternates: Nan, Tomas, Old Mira.* All names are short and readable for a 9-10-year-old.

**Week-1 cast (tiny; all reused later):** Alana (hero) · **Tova** (mentor) · **Pip** (the muddle) · **Wisp** (companion) · the Maker (off-stage).

---

## 1. Vision & Goals

### Who it's for
**Alana, ~9-10.** Creative and artistic. An *amazing reader* but a *shaky comprehender* (the classic strong-decoder / poor-comprehender profile). She finds math hard and doesn't love it — she passed 4th grade but didn't master it. She loves building and decorating her own world and crafting tiny toys, dolls, and furniture from **cardboard**.

### The goal
Relearn and **master 4th-grade math** across 7 summer weeks → walk into 5th grade *confident*. This is **confidence at grade level, not acceleration.** A secondary woven thread grows **reading comprehension** (her hidden weakness) using reading (her strength) as the bridge.

### The one big idea
Alana's three superpowers — **reading, making, storytelling** — are not three systems bolted together; they are made into **literally the same action**:
- **Reading comprehension** = understanding what your world needs and why.
- **4th-grade math** = the physics of building and decorating that world (area = how big the rug; multiplication = how many tiles; fractions = mixing paint and sharing the harvest).
- **The cozy build/decorate loop** = the visible proof you understood and measured correctly.

The math and reading *matter* because the world won't come into being without them — never because a star or coin is dangled. This is **intrinsic integration** (Habgood & Ainsworth): the learning *is* the mechanic, never a toll-booth in front of the fun. The cautionary opposite is bolting cosmetic currency onto correct answers (the Prodigy trap); we build the inverse.

### What success looks like
- **For Alana:** She is the **Keeper of the Register** of her own glowing village, not a kid being tutored. She practices hundreds of math reps a week and never once feels quizzed. She rereads on her own when confused. By Week 7 she can convert units, multiply and divide multi-digit numbers with meaning, place fractions and decimals on a number line, and she *believes she can do math.*
- **For the math:** Every grade-4 mastery gate (the "win conditions" in §5) is met through demonstrated, retry-friendly mastery — with **fractions, long multiplication, and long division getting the most reps**, and a self-healing spiral so nothing fades.
- **For David:** A polished Week-1 vertical slice ships in ~a week; the app is fully **independent-first** (Alana never blocked waiting on a grown-up), **offline/local/private**, and seeds warm **invitation moments** that pull in family as admiring audience, never tutors.

### The non-negotiable research rules (govern everything below)
No timers, no speed scores, no red-X's, no buzzers, no streaks, no login bonuses, no leaderboards, no performance-contingent points/badges. Praise **strategy and persistence, never ability**. Mistakes = brain growth and a debuggable in-world consequence, never shame. **Number line is the hero tool** for fractions & decimals (½ and 0.5 land on the same point). The **unit fraction** is "identical craft pieces." Show **picture + equation side-by-side**. **Concrete → Representational → Abstract**, never algorithm-first. Fractions get ~2 of 7 weeks. Stay inside grade-4 ceilings. The **PLACE & DECORATE zone is sacred and never graded.**

---

## 2. The Core Loop (READ → COMPREHEND → MAKE → PLACE)

One repeating beat, on essentially one screen/flow, so "fun" and "math" never live on separate screens (the moment Alana can label one part "the homework," we've lost):

> **READ** — a chapter reveals a *need* + a *clue* + available *materials* (warm narration; she's never blocked by a hard word).
> **COMPREHEND** — a choice that requires *understanding* (motivation, cause/effect, inference) silently selects *which* thing to build. Reading sets the **WHY**.
> **MAKE** — 4th-grade math literally sizes / cuts / shares / mixes the materials; **the math's output IS the object.** Math is the **HOW**.
> **PLACE & DECORATE** — she drops the crafted thing into HER world and freely arranges and styles it. Building is the visible **PROOF**. This zone is **100% free and never evaluated.**
> → the world visibly grows, a diary entry is written ("that lighthouse? I built it the week I learned long division"), and the story advances.

No step is a gate in front of another — each *produces the input* for the next. **Reading gates the right OBJECT; math gates the right SIZE.** Two independent, honest gates: a misread builds the right-math wrong-thing (correct area, wrong height → warm reread); a math slip builds the right-thing wrong-size (visibly lopsided → warm redo). Neither is ever shameful.

**The acid test before building any activity:** *If I deleted the math, would the action still make sense?* If yes, it's chocolate-covered broccoli — start over. The cut IS the fraction; the array IS the product; the fair-share IS the division.

### A concrete example session — "The Bench for the Little Ones"
1. **READ:** Mara, the orchard-keeper's daughter, says the youngest children can't reach the old bench. *"I'd like a bench low enough for them, the color of the morning sky."* (Narration plays; the word "morning sky" is a pre-seeded Field-Guide word.)
2. **COMPREHEND (motivation + vocabulary-in-context):** The build choice appears *as part of the fiction* — which recipe (tall / short bench) and which paint (pale blue / deep red / forest green). To choose right Alana must infer Mara's motivation ("low enough for the youngest" → short bench) and the vocab ("morning sky" → pale blue). She is never *asked* "why does Mara want it low" — she just **acts on having understood it.** If she picks the tall bench, she builds it (math still runs honestly), then Mara reacts warmly in character: *"Oh — thank you! Though… the little ones still can't climb up."* The original line re-narrates with "low enough for them" spotlighted; she re-chooses. No red X.
3. **MAKE (area):** The bench seat is 5 ft × 2 ft → she computes 10 sq ft of board on the Area Model tool (the area model drawn *on the actual bench*). Get it right and the seat fits; get it wrong and the bench is visibly the wrong size (warm redo).
4. **PLACE & DECORATE:** She sets the bench under the apple tree, adds a cushion, angles it toward the sunrise — all free, never graded.
5. **FAITH (enacted, unstated):** She built something *for the smallest ones to belong* — service and care, shown not narrated, as the children gather. A small gratitude beat.

A daily session strings ~3–6 of these story builds around a much larger body of cozy practice (next section). The five-movement daily session shape:

```
1. SUNRISE (warm-up) ........... 2–4 min .. ~3–5 reps ... ungraded "How do you see it?"
2. MORNING CHAPTER (story) ..... 8–15 min . ~3–6 reps ... the READ→COMPREHEND→MAKE→PLACE loop, NEW learning
3. VILLAGE CHORES (practice) ... 8–15 min . ~15–40 reps . the rep engine (the volume)
4. WANDERING PATH (review) ..... 3–6 min .. ~6–12 reps .. spaced spiral re-surfacing
5. LAMPLIGHT (wind-down) ....... 2–4 min .. 0 reps ...... free decorate + cozy close, end on a visible win
```

Target **20–40 min, flexible**; always endable early at a natural beat; never timed, never a target she can fail to hit. A reluctant day still ends on a win (~15 reps); an into-it day runs 50+ reps and never feels quizzed. **No "play tomorrow or your streak breaks," ever.**

---

## 3. The Practice & Repetition Engine (David's priority)

**The reconciliation:** "high-volume, spaced, spiraling practice" and "cozy, no-worksheet-feel" sound contradictory only because worksheets get their volume from naked repetition. Three moves resolve it:

1. **The rep is a unit of *work-in-the-world*, not a unit of *quiz*.** Each problem produces a visible thing — a lit lantern, a tended plant, a sorted crate. The screen never says "Problem 7 of 40"; it says "8 lanterns still dark on the hill." **The number of math reps and the amount of village that comes to life are the same number** — so volume is the *reward*, never the cost. This is the master trick.
2. **Two cleanly separated surfaces.** **STORY-BUILD reps** (deep, slow, ~3–6/session) introduce new concepts via the full loop; the math's output is the object. **AMBIENT-CHORE reps** (shallow, fast, ~15–40/session) are named village chores that spawn many same-skill problems back-to-back — the workhorse volume. Spaced review lives almost entirely in the chores and the Wandering Path.
3. **The fiction *wants* repetition.** Cozy-sim genres (Stardew, Animal Crossing, Cozy Grove) are *built* on daily repeated chores — watering, harvesting, fishing — and players love them. A garden you water once isn't a garden. Repetition is the genre's beating heart; the math IS the tending.

### The named practice-activity catalog (the rep generators)
Each is a cozy chore that generates many problems of one skill family. Design contract for every one: the math is the verb; one chore = many reps; wrong = gentle debuggable in-world consequence (a lantern flickers and stays dark; a crate goes to the wrong stall and the shopkeeper warmly hands it back), never a red X; **picture + equation side-by-side always**; difficulty set per-rep by the adaptive layer, skill set by the scheduler.

| Activity | Mechanic (abbreviated) | Skill family |
|---|---|---|
| **Lighting the Lanterns** *(the universal chassis)* | Dark lanterns each carry one problem; solve → it flares to life; the hill fills with light. Wrong → flickers, retry. Lit count = rep count, never shown as x/y. | *Skill-agnostic* — fact fluency, place-value reads, rounding, any single-step. Default vehicle for fast spiral review. |
| **Tending the Practice Garden** | Beds of identical plant-cells (= unit fractions); water ¾ of an 8-cell bed; equivalence on the number-line **trellis** (½, 2/4, 0.5 reach the same node); compare 2/3 vs 3/4. Decimals reuse the same trellis. | Fractions & decimals (4.NF.1–7). |
| **Sorting the Market Crates** | Lay crates into a stall's area-model grid (23 rows × 14 → fill 20×10, 20×4, 3×10, 3×4); split into factor pairs; read a delivery onto the price board. | Long multiplication, place value, factors. **A primary long-mult mill.** |
| **Sharing the Harvest / Filling Baskets** | Share a pile equally via partial quotients; the **remainder is the real leftover pile** and the story asks what to do with it. | Long division, remainder interpretation. **The primary long-div mill.** |
| **Stocking the Pantry / Reading the Ledger** | Write big numbers on the ledger with base-ten chips; round to order shelves; standard-algorithm totals; money word problems. | Place value, rounding, +/−, money. **Week-1 workhorse, recurs forever.** |
| **Raising the Frames / Measuring the Build** | Fence/tile/size builds on app-generated graph paper; some are cardboard-template chapters. | Measurement, area/perimeter, conversion, missing side. |
| **Mirror Pond / Snowflake Workshop** | Complete the mirror image across a fold; measure angles with an on-screen protractor; sort shapes. | Symmetry, angles, classification. |
| **The Mistake Detective** | A neighbor (usually impulsive Pip) made a classic bug; Alana diagnoses, explains, fixes it. *Targeted by her own recent error log.* | *Any* — remediation + metacognition. |

### The spaced-repetition / spiral-review system (dev-implementable)
**Skill atoms.** Decompose the week map into ~40–60 fine-grained **skill nodes**, each with `id`, `domain`, `week_introduced`, `prereq_ids[]`, and `priority_weight` (default 1.0; **fractions / long-× / long-÷ nodes = 3.0**).

**Per-skill mastery record** (electron-store): `{ skillId, state: locked|introduced|practicing|mastered|needs_refresh, strength: 0–1, box: 1–5, dueDate, lastSeen, recentWindow:[bool×8], manipulativeLevel: 0–2 }`.

**Leitner spacing** — box 1→5 with intervals next-session, 2, 4, 8, 16 days. Clean correct (no hint/crutch) → box +1; a miss or a correct that needed a hint/manipulative → box −1, due next session. **Priority skills are capped at ~6–8 days even at box 5**, so fractions/long-×/long-÷ re-surface ~2–3× more often across 7 weeks.

**Strength** is an EWMA with daily forgetting decay (`strength ← 0.7·strength + 0.3·correct`; daily `·decay(box)`), so a skill nailed in Week 2 that's drifting by Week 6 slips to `needs_refresh` and **auto-reappears on the Wandering Path before it's lost** — the spiral is self-healing.

**The daily scheduler** builds a rep plan: ~40% current-focus (this week's new skill, introduced C→R→A in the Morning Chapter), ~40% review-queue (due or `needs_refresh`, sorted needs-refresh-first then priority then most-overdue), with interleaving (≥3 distinct skills/day; never >4 same-skill reps back-to-back in the slow story-build), a **priority floor** (every session after introduction includes ≥1 fraction, ≥1 long-mult, ≥1 long-div rep — injected into the Wandering Path if not otherwise due), and a soft volume target (~25–40 total) she can always stop short of. The scheduler emits ordered `(skillId, difficultyBand, manipulativeLevel)` tuples; **one scheduler feeds all activities**, so the same skill is a lantern today and a crate tomorrow (desirable variation).

### How fractions, long-× and long-÷ get the MOST reps
Five compounding mechanisms: **(1)** priority weight 3.0 → they jump the review queue; **(2)** capped interval → they recur far more often; **(3)** priority floor → guaranteed daily drip after introduction; **(4)** multiple dedicated high-volume activities each (Garden + Harvest + Detective for fractions; Crates + Frames + Ledger for ×; Harvest + remainder decisions + factor sorts for ÷); **(5)** they are the *verb* of the most frequent chores (the market = ×, the harvest = ÷, the garden = fractions are *daily* village rhythms). Illustrative 7-week tally (never shown to her): place value ~120, geometry ~70, **fractions ~600+, long-× ~400+, long-÷ ~400+.**

**The golden invariant the whole engine protects:** *the number of math reps Alana does and the amount of Lanternhaven that comes to life are the same number — so volume is the reward, never the cost.*

---

## 4. The World & Cast (Lanternhaven bible, condensed)

**Setting.** Lanternhaven is a cozy hillside village on an old traveler's road, under a sky of unusually beautiful stars. Its *purpose is to welcome the road*: a traveler arrives = a need = a chapter. The village has grown quiet and a little frayed, and a season of travelers is coming; the lantern-tower at its heart is dark, and relighting it lantern-by-lantern is the season-long throughline. Each week Alana earns one more light by building what the village needs, and a quarter of the hillside "wakes up" as she masters its math.

**Faith framing (off-stage, never preached).** A gentle **Maker** "lit the stars over Lanternhaven so no traveler walks in the dark." He is never an on-screen lesson-giver — characters pray to him, tell stories of him; his fingerprints are in the world's beauty and in how kindness and courage "feel right." The quiet theology under the build loop is **imago Dei**: "we make beautiful things because we're made in the image of the One who makes good things." The seven Christian values (hospitality, generosity, service, stewardship, courage, honesty, forgiveness) are **enacted through characters' choices and the build loop** — never sermonized. Tone contract: *"a warm kitchen on a cool evening"* — cozy but not toothless; trust kids with weighty things, handled gently. Anti-cheap-grace rules: prayers sometimes answered *differently* than asked; no cardboard saints; mentor wisdom rationed to moments a child *asks*; mistakes are safe; praise names strategy, not ability.

**The three leads.**
- **Alana (you)** — the player-hero. The avatar *is* the player (she may pick a world-name). The noticer/maker whose craft is repeatedly *plot-deciding*, never decorative — her creativity is the decisive strength that saves the day.
- **Pip** — brave, impulsive boy growing in patience *by notches, never "cured."* He's the recurring character who makes the classic 4th-grade math bug (the Mistake Detective's frequent culprit).
- **Mistress Tova** — warm Lamplighter mentor who *front-loads vocabulary* and *rations wisdom* (short, proverb-like, only when asked).

**Recurring townsfolk/travelers** (each brings a kind of need tied to a strand + value): **Mara** (orchard-keeper's daughter — fair-sharing/generosity), **Old Bram** (the ledger-keeper — place value/stewardship), **Sela** (the weaver — fractions/honesty), **Granny Posy** (the gardener — patterns/wonder), **Mr. Finch** (the carpenter — multiplication/service), **Doral** (the miller — division/diligence), **Wisp** (a small lantern-sprite companion — the think-aloud model). *(Names are deliberately short and readable for a 9-10-year-old; a writer can generate new chapters from the Season × Cast × Strand × Value grid and stay consistent.)*

**Recurring motifs.** The **Lantern-Tower** (relit lantern-by-lantern as the season throughline), the **Harvest Hall**, the **Star-Sky / Star-Meadow** (where the hero number-line lives as a literal starlit path so ½ and 0.5 land on the same star), the **Welcome Road**, the **Creek & Ford**, the **Orchard**, and **Alana's Corner** (the never-graded decoration diary). Small recurring touches: the measuring cord, lighting the lamp as the session-closer, the brightest star.

The companion in the app is one animated **lantern-sprite** (Wisp) who models good-reader and good-maker habits, reacts with warm curiosity to mistakes (never disappointment), and progressively fades.

---

## 5. The 7-Week Arc

The frame: Alana arrives at the start of summer; across seven weeks the seasons turn (late spring → high summer → harvest → first frost → deep autumn → starfall → the great festival) as she and her friends ready the village to welcome everyone.

| Wk | Region / Season | Math standards | MASTERY GATE (win condition) | Reading-comp focus | Value beat |
|---|---|---|---|---|---|
| **1** | **Lantern Square** / late spring — arrival | Place value to 1,000,000; round any place; std-algorithm +/− (4.NBT.1–4) | Reads/writes/compares to 1,000,000; rounds to any place; fluent std-algorithm add & subtract; places & *explains* a placeholder zero | Main idea + key details; metacognition ("does this make sense?") | **Hospitality** — make a stranger feel they belong |
| **2** | **The Workshops Row** / early summer | 2×2 & 4×1 via area model; multiplicative comparison; 2-step word problems (4.NBT.5, 4.OA.1–3) | Multiplies 2×2 and 4×1 **and explains it with area model + partial products**; tells "3 times as many" from "3 more"; solves a 2-step problem | Inference w/ evidence; character motivation | **Service / diligence** — build well for another's sake |
| **3** | **The Mill & Orchard Lane** / high summer | 4×1 long division (partial quotients); interpret remainder; factor pairs to 100, prime/composite; patterns (4.NBT.6, 4.OA.3–5) | Long-divides 4×1 **and interprets the remainder in context**; lists all factor pairs ≤100 & labels prime/composite; extends & describes a pattern | Cause & effect; sequencing & summarizing | **Generosity / fair-sharing** — no one left short |
| **4** | **The Weaving Hall** / harvest's end — *Fractions Pt 1* | Equivalent fractions; compare fractions w/ a model (4.NF.1–2) | Generates equivalent fractions (×n & ÷n); compares **any** two grade-4 fractions justified on a **number line or bar** | Vocabulary-in-context; compare & contrast | **Honesty / fairness** — equal shares means *truly* equal |
| **5** | **The Paint Sheds & Star-Mosaic** / first frost — *Fractions Pt 2 + Decimals* | Add/sub like-denom fractions & mixed #s; fraction × whole; decimals to hundredths; 0.7 = 7/10 (4.NF.3–7) | Adds/subtracts like-denom fractions & mixed numbers; multiplies fraction × whole; reads/writes/compares decimals to hundredths; shows **0.5 and ½ on the same point** | Theme / central message; inference (motivation) | **Forgiveness / reconciliation** — a mistake mended, a friend made whole |
| **6** | **The Lantern-Tower & Garden Maze** / deep autumn — the breather | Lines & angle types; classify shapes/triangles; measure angles w/ protractor; add/subtract angles (4.G.1–3, 4.MD.5–7) | Names & draws line/angle types; sorts triangles & quadrilaterals by properties; measures an angle; finds a missing angle; draws all lines of symmetry | Author's purpose & POV; visualize-then-build | **Wonder / stewardship** — beauty as worship; tend what you're given |
| **7** | **The Whole Village / Starfall Festival** / the welcome — capstone | Unit conversion; area & perimeter & missing side; line plot w/ fractional units (4.MD.1–4) — **revisits everything** | Converts units; finds area/perimeter & a missing side; makes a line plot in fractional units **using builds from all 6 weeks** | Author's purpose + full Fab-Four retell | **Courage + the gathered community** — the village welcomes the travelers together |

**Signature builds** anchor each week (a sampler): Wk1 — the **Welcome-Board** (read/write/compare traveler counts; wrong place value shows the wrong-sized crowd), Restocking the Pantry, the Milestone Stones (rounding). Wk2 — **Tile-a-Floor** (the reusable room-builder = area model), the Banner Order (multiplicative comparison), the 1:12 cardboard Workshop Stool. Wk3 — **Share the Harvest** (quotient = baskets on each doorstep; remainder = real leftover apples she decides about), Mill Gears (factors), the Drying-Rack pattern. Wk4 — the **Number-Line Ribbon Path** (cut a ribbon into unit-fraction pieces; equivalence = re-cutting; comparison = side-by-side), Fold-Your-Own Quilt Squares & Pizza, the Unit-Fraction Tile Set. Wk5 — **Mix the Paint** (fraction × whole + addition; an add-across error yields a muddy wrong shade), the **Star-Mosaic** 10×10 decimal grid, the Lantern-Oil number line. Wk6 — **Symmetry Doll-Wardrobe & Butterfly Garden** (paper-snowflake mechanic), the Lantern-Tower Beams (protractor angles), the Garden Maze Sort. Wk7 — the **Feast Tables** (area/perimeter + conversion + missing side), the **Star-Count Line Plot** (fractional data reusing fraction add/subtract), Relighting the Whole Tower (a multi-step problem touching every strand).

### Spiral review (engineered into the structure, not left to chance)
- **Each week sits on the last by content design.** Place value is the literal substrate of multiplication, long division, and decimal place value. Multiplication recurs inside division, factors, fraction × whole, and area. The hero **number line** introduced in Week 4 is reused *identically* for decimals (Wk5) and the line plot (Wk7). Nothing is finished and abandoned.
- **A daily ungraded warm-up** always pulls from a *prior* week's skill, lightly spacing old material before the new chapter.
- **The append-only attempt log drives re-serving** — weak or stale skills resurface in later weeks' side-builds and warm-ups, adaptive without ever feeling remedial.
- **The two lightest-new-content weeks double as review valves:** Week 6 (geometry) quietly re-drills ×/÷/fractions through tiling and fraction-of-a-turn; **Week 7 is the explicit cumulative capstone** that re-exercises all six prior strands, framed as decorating for a party rather than a test.
- **Fractions get the longest spiral on purpose** (Weeks 4–5, re-touched in the Wk-6 fraction-of-a-turn and the Wk-7 line plot) — three weeks of contact with the hardest, highest-stakes domain.
- **Gates unlock, they never lock-out:** every earlier region stays open and replayable, and the weekly parent "tour" turns review into proud show-and-tell rather than re-testing.

---

## 6. Reading-Comprehension System

**The governing rule.** Alana reads beautifully and *feels* like she understands — that smooth fluency is exactly what masks the gap (strong decoder, poor comprehender; the weakness is in Scarborough's upper strands: background knowledge, vocabulary, inference, monitoring). So this system **never rewards reading or fluency — only evidence of meaning** (a correct inference, a faithful retell, a scene built true to the text, the right object built for the right neighbor). Every check is about meaning — motivation, cause/effect, inference, theme, gist — **never surface recall** ("what color was the door"). **No reading-level / WPM / fluency is ever reported.** No red X; a misread loops back to a warm in-fiction reread. Reading is never a toll booth — each comprehension beat *produces the input* for the next step.

**The narration spine (so she's never blocked).** Warm pre-recorded human voice-over is the *default* presentation (human prosody front-loads the motivation/tone her comprehension is shaky on), with **read-along karaoke highlighting** (current sentence lifts, current word underlines — dual coding, no speed scoring derived from it). Three always-one-tap controls: **replay this sentence** (the reread affordance), **read-it-to-me / I'll-read-it** toggle (both first-class), **cozier pace** (comfort, not a speed score). **Every word is tappable** for a kid-friendly in-context gloss — the "never blocked by a hard word" guarantee, logged as a *good-reader clarify move*, never a deduction.

**The comprehension engine = reciprocal teaching's "Fab Four" wired as story gates** (not quizzes between her and the fun):
- **PREDICT** (before reading on): two or three plausible, in-character "hunches" — *there is no wrong prediction*; it's a thinking move. The pick is remembered and paid off later (the payoff is itself a tiny inference beat).
- **QUESTION / CLARIFY** (continuous): tap-a-word gloss, reread-this-part (celebrated — "good readers reread"), a "what's happening?" recap, a "who's who?" cast peek. All logged as *positive* monitoring signals.
- **SUMMARIZE / RETELL** (chapter end): a new traveler "missed everything — tell them the story so far." She drags 3–4 illustrated event cards into order; a wrong order makes the traveler *causally confused* ("the storm came *before* the bridge? then how did Pip get across?"), so cause/effect does the correcting, not a buzzer. Completing the retell **opens the path onward** — the world can't extend until the newest arrival is welcomed with understanding.
- **MONITORING** underneath it all: a persistent low-friction "Wait — did that make sense?" lantern she (or the companion, early on) can tap any time, offering reread / hear-again / one-line gist. Making confusion a normal, cheap move *is* the point.

**Comprehension-as-choice (the keystone).** A story decision that can only be made correctly by understanding a motivation or cause/effect chain — and her choice silently determines whether the build is the RIGHT thing. No "comprehension quiz" screen exists; the choice *is* the check, dressed as a story branch (see the bench example in §2). Design rules: the choice must require *understanding, not recall*; every option is plausible in-world (no throwaway distractors — each "wrong" choice is what a half-reader would genuinely pick, which makes the miss diagnostic); the consequence is always in-fiction and recoverable; math integrity is preserved (a misread builds right-math wrong-thing). Each choice is **tagged by the skill it exercises** and weak skills are re-served with heavier modeling.

**Vocabulary & background front-loading** (the #1 hidden cause of her gaps — you can't infer from knowledge you don't have). Background is delivered as *wonder, not instruction* (the mentor mentions how travelers used to "wade across at the shallow place — the ford"). Vocabulary is pre-seeded as collectible **Field Guide** entries (word + kid gloss + tiny picture + root/prefix), framed as "words the travelers brought" — chosen as **tier-2** story-carrying words (*span, ford, faithful, generous, brimming*) that also carry the chapter's values vocabulary invisibly.

**The think-aloud companion (models, then FADES).** Wisp voices a good reader's inner monologue (predicting, monitoring, clarifying, connecting, inferring motivation), then progressively hands the habits to Alana over the 7 weeks: **Wk1** full model → **Wk2-3** prompt-then-model ("Wait — does that make sense to you?") → **Wk4-5** cue-then-fade (a worried glance at a confusing line) → **Wk6-7** silent, on-call. The fade is **gated by her behavior, not the calendar** — if she stops self-monitoring, the companion re-thickens for that skill, then fades again. It admits its *own* confusion ("I get mixed up here too"), making confusion safe; never "smart," never corrective, never disappointed. A first hint is always a guiding question or modeled move — never the answer.

**Visualize-then-build check** (inside the *free* zone, never graded): after a descriptive passage, the PLACE zone is seeded with the scene she read; if she places something the text contradicts (the bench *away* from the children it was built to reach), the companion *gently observes* ("I thought Mara wanted it close to the little ones?") — a non-shaming check she can ignore; the path still opens.

**Tracking (drives re-serving, never scores her).** Ten skills logged per beat (main-idea/key-details · inference-with-evidence · vocabulary-in-context · sequencing & summarizing · cause-&-effect · character motivation/feelings/traits · theme · author's purpose & POV · compare/contrast · metacognition-monitoring), with outcome (first-try-right / recovered-after-reread — *there is no "fail" state*), support-used (all positive monitoring signals), and latency-to-clarify-when-confused (the real metric of growing independence). Used only to re-serve weak skills, tune the companion fade per-skill, respace vocabulary, and feed the parent dashboard as *evidence of understanding*. **Never logged or reported:** reading level, grade equivalent, WPM, fluency, time-to-read.

---

## 7. Math Manipulatives & the Number-Line Ribbon

Five reusable on-screen tools make the math visual, embodied, and inseparable from the build loop. Every one renders inside a standard **two-panel Workbench**: **LEFT = the Making panel** (draggable/foldable/cuttable cardboard object, where her hands work) and **RIGHT = the Story Ledger** (the standard 4th-grade equation building itself *live, in lockstep* with her hands — she never types an equation she didn't physically build first). A persistent **"Show me with my hands again" pill** lets her drop any harder number back to concrete with **zero penalty and zero "you failed" framing.** The CRA fade is a **per-skill dial** (`craLevel: concrete | representational | abstract`) driven by her mastery log, not a global mode. There is no global "incorrect" state — each tool defines a **physically truthful, debuggable consequence** of the specific wrong value, and any tool can enter **Detective mode** (Pip built it wrong with a named misconception; Alana diagnoses and fixes). Every tool ends by handing the correctly-sized object to the **never-graded PLACE & DECORATE zone.** All instructions have warm narration; every drag has a tap-to-place alternative.

### 1. The Ribbon — the Number-Line Hero Tool (the single most important component)
A lantern-ribbon strung between **Post 0** and **Post 1** (or 0→N) that Alana cuts into identical unit-fraction pieces and pins fractions *and decimals* onto their exact points. It directly implements the #1 finding (number line beats area models for magnitude) against the #1 struggle (whole-number bias). Interactions: **cut into b identical pieces** (the unit fraction = identical craft tile; Ledger writes `1 = 4 × 1/4`); **place a fraction** by counting unit pieces (`3/4 = 3 × 1/4`); **place a decimal on the SAME line, SAME points** via two-name tick tags (the `1/2` tick also reads `0.5`; `0.4` and `0.40` snap to the *same pin*, killing "longer is bigger"); **equivalence = re-cutting the same ribbon** (the pin never moves; its nickname updates `1/2 = 2/4 = 3/6 = 4/8`); **comparison = two ribbons stacked between the same posts** (the further-right pin is larger; defeats "1/4 > 1/2 because 4>2"). Wrong placement yields a physically wrong length (garland too long, plank overshoots the post) she nudges into truth. Ceilings: denominators ⊂ {2,3,4,5,6,8,10,12,100}. **Never a pie/circle for magnitude — the Ribbon owns size & ordering.**

### 2. The Area Model / Array Tool — multi-digit × and floor/rug area
Literally the floor/rug/garden-plot builder on graph paper. Drag the rectangle to width × length; **auto-snap decade gridlines** carve it into the four partial-product sub-rooms (20×10, 20×4, 3×10, 3×4), each stamped with its area *on the actual tiles*; the Ledger lists `200+80+30+12=322` then **"folds to the shortcut,"** animating the four boxes into the standard algorithm's place-value columns (so she sees *why* the "2" is really 200). Area = count tiles; perimeter = trace the border; missing-side = drag until the tile count matches. Wrong product = a floor that doesn't fit (bare gaps or tiles curling up the wall). Area model + partial products come **first**; the algorithm is connected to it, never taught cold. Ceilings: 2×2 and ≤4×1.

### 3. The Fair-Share Baskets — partial-quotients long division with a meaningful remainder
A pile of crafted objects shared into equal baskets. She deals **friendly chunks** ("give each basket 100 first"), with base-ten bundles she can **unbundle** when a place won't share evenly; the Ledger writes the partial-quotient ladder *beside* the standard algorithm. The **remainder is real leftover objects** the app does *not* auto-resolve — it asks, in-story, "3 apples left and 4 families — what do you want to do?" (smaller gift basket / save for tomorrow / need one MORE cart → rounding up). Wrong = remainder-still-shareable, unequal baskets, or a stranded basket with no cart (the "is this reasonable?" check made physical). Ceilings: 4×1. The remainder is **never** auto-handled.

### 4. The Base-Ten Place-Value Builder — the keystone (Week-1 tool, ship first)
A row of labeled shelves (ones → millions) filled with base-ten craft bundles. Signature move: **build the same digit in different slots** — a single "3" chip dropped from ones → tens → hundreds physically grows into 3 sticks then 3 flats (×10 each step; Ledger `3 → 30 → 300`), so she *feels* place = value. **Zero-as-placeholder made necessary:** to build `406` the tens shelf is a held "keep-this-seat-open" card; try to write `46` and the hundreds bundle slides down to the wrong magnitude. Rounding reuses the Ribbon (one hero tool, many jobs); comparison reads **left-most shelf first** (defeats "length = bigger"); shelves extend *right* into tenths/hundredths in Week 5, tying decimals to place value and back to the Ribbon. Four synchronized representations: bundles, numeral, expanded form, word form. Wrong = the village goes dark by exactly the missing place. Ceiling: ≤1,000,000.

### 5. Fraction Bars & Equal-Partitioning — the "equal parts" enforcer
The Ribbon owns magnitude/ordering on a line; the **Bars own part-whole, same-size pieces, and like-denominator addition.** She folds/cuts her *own* bar into identical unit-fraction tiles (`3/4 = 3 × 1/4`). Signature **"trick" unequal-partition check**: the bar sometimes arrives pre-cut into *unequal* chunks and the companion asks "Pip called each one one-fourth — is he right?"; she must reject it and re-fold equally (the exact research check for fake understanding). Like-denominator add = sliding same-size pieces together (denominator stays — "we're counting fourths"); fraction × whole = repeated copies of a tile; the **"add-across" demolition** puts a 1/2 piece beside a 1/3 piece (visibly different sizes — you physically can't just count them). Wrong = a lopsided dollhouse roof or a blanket that doesn't reach across the bed. The Bars **hand off to the Ribbon** the moment the question turns from "how many pieces" to "how big." Ceilings: denominators {2,3,4,5,6,8,10,12}; like-denominator +/− and × whole only.

**Shared DNA (so it's one toolkit, not five):** the unit fraction = the same identical tile in Ribbon and Bars; base-ten bundles shared by Place-Value Builder and Fair-Share Baskets; the number line reused by Ribbon (hero), Place-Value Builder (rounding), and decimals. Every tool: picture LEFT, live equation RIGHT, in-world wrong-shaped consequence, per-skill CRA fade, hands the finished object to the never-graded zone.

**Build order:** Place-Value Builder (Wk1, ship polished first) → Area Model (Wk2) → Fair-Share Baskets (Wk3) → Ribbon + Fraction Bars (Wks4–5, Ribbon as flagship, decimal mode in Wk5) → all five spiral through Wks6–7.

---

## 8. The Cardboard Bridge & Family Invitation Moments

**The two-speed loop.** Every day the *real* learning loop runs **fully on-screen, fully solo** — the math cuts virtual cardboard, the world grows, the story advances, zero atoms required. The physical cardboard build is **never on the critical path**: it's a parallel, optional, richer track she can pour into whenever she wants, and it's the natural home for family **Invitation Moments** (a real craft with scissors and glue is exactly what a family does together). Three iron rules: **(1) NON-BLOCKING** — no cardboard/print/photo/grown-up step is ever required to advance; **(2) NEVER-FAIL VERIFICATION** — a submitted build celebrates the *making and measuring conversation*; it cannot reject, red-X, or score; **(3) STARTABLE TODAY** — cereal boxes, tubes, bottle caps, a ruler, scissors, tape/glue; every quest has a trace-it-yourself fallback and a screen-free card.

**App-generated printable templates, sized to HER design.** Four families: **furniture nets @ 1:12** (division/fractions/measurement), **shape nets** (faces/edges/area), **fraction circles & bars** (pre-*creased* only — she folds, cuts, and labels her own, where the learning is), **symmetry folds** (fold-then-cut-through-both-layers). Print-light by default (one sheet, black-line; she adds color). Curate clean values first; ugly remainders are a Week-3+ feature. **No printer? Three fallbacks:** trace-the-screen, measurements-only card, or the screen-free Workshop Card.

**Submitting a real build on a Mac — non-blocking, never-fail, behind an always-optional door** that appears *after* the on-screen build is done and the story has already advanced. **(A) Type the measured result** (default, zero hardware): "Measure your bench seat — how wide?" → she types `5` (or `4 and 3/4`). The app *always* celebrates and turns it into a conversation, dropping her value and the target onto the **hero number line** for rounding/estimation talk; **there is no "wrong"** (a wild number gets curious "inches or centimeters? let's check"). **(B) Optional Mac-camera photo** (delight, not verification): composited into her Lanternhaven as a real prop/character and pinned to her Maker's Shelf with the chapter that made it ("the bench I built the week I learned area") — **local only, never analyzed, never scored.**

**Weekly cardboard projects (each a keepable doll toy):** W1 **Star-Counter's Lantern Tower** (tubes as place-value slots; an empty tube labeled "0 — the placeholder that holds the spot"); W2 **Mara's Tile Floor** (the area model *is* the floor); W3 **Harvest Baskets** (leftover apples = the real remainder, her in-story choice); W4 **Welcome-Feast Pie + Ribbon-Bridge strips** (1/2 = 4/8 by laying pieces over each other; the number line as hero); W5 decimal lantern-grid (0.5 = 5/10 = half the grid); W6 **Doll Wardrobe & Mirror-Garden** (fold-and-cut symmetry); W7 **Festival Stall** (area/perimeter + a fractional-unit line plot, reusing everything). Each carries that week's math, story beat, and *enacted* value.

**The Invitation-Moment system (warm, specific, ALWAYS optional).** A small **dismissible "lantern envelope"** surfaces at natural high points; opening it is her choice; ignoring it costs nothing and is never mentioned again (~2–3 live/week, never a streak). Each is one-sentence specific, and the grown-up gets a **one-line cue card that keeps them curious, not corrective** ("Just ask 'What are you making? How'd you figure that out?' — you don't need to know the math"). The catalog: **Give a Grown-Up a Tour** (proud show-and-tell; she does the explaining = retell), **Co-op Cardboard Build** (she measures, they hold and glue), **Read This Chapter Aloud** (leans on her #1 strength), **Ask a Builder** (positions brothers as fellow *makers*, not tutors), **Shared Snack / Kitchen Quest** (real measuring-cup fractions, screen-free), **Star-Gazing** (a feather-light wonder beat — "the same Maker who lit Lanternhaven's lit those"), **Photo for the Shelf**. Every row is opt-in, dismissible, has a solo equivalent already done, and keeps the grown-up as **audience/co-maker/listener — never the math authority** (a controlling/anxious parent makes a math-anxious kid worse).

**Weekly rhythm:** Mon–Sun she is fully independent on-screen; one "big build" / week is tagged as a great co-op invitation but is fully solo-doable and skippable; weekends offer an optional family "tour." If the family is busy all week, she loses nothing and notices nothing. **Screen-free Workshop Cards** (one per week, household-only, app-optional) are the final guarantee that she is never blocked and can start today.

---

## 9. Independence & Accessibility (solo-first, narration, never-blocked)

This is a hard constraint: **Alana uses the app fully solo, including reading/narration support, and is never blocked waiting on a grown-up.** How every layer guarantees it:

- **Reading is never the blocker.** Warm narration is *on by default* (not an accessibility afterthought); karaoke highlighting dual-codes; replay-this-sentence and tap-any-word-for-a-gloss are always one tap away. A single hard word or long sentence can never stall the thread of meaning.
- **The companion models then fades**, so she's never waiting on a grown-up to learn a habit — and misreads self-recover in-fiction (warm reread, no red X).
- **The math always has a dignified fallback.** The "Show me with my hands again" pill drops any skill back to concrete with zero penalty; the first hint is a guiding question, the third quietly restores the manipulative — never "here's the baby version."
- **Nothing requires atoms, a printer, or a camera** to advance (the cardboard track and all invitations are optional side doors).
- **Every drag has a tap-to-place alternative** and snaps to legal points; SFX are gentle (paper rustle, soft chime) — no buzzers, no harsh failure sounds.
- **No time pressure of any kind** — no timer, no speed score, no streak, no "play tomorrow or lose progress." She can stop at any natural beat and resume exactly where she left off.
- **Family is additive, never required.** Invitation Moments are warm gifts she can choose to hand out; every one has a solo equivalent she's already completed.

The dashboard and all family hooks position the grown-up as a **warm, curious audience**, never a tutor or corrector — which protects independence *and* the relationship.

---

## 10. Technical Architecture, Art Pipeline & Parent Dashboard

**Guiding principle: content is data, the engine is code.** Chapters, builds, problem generators, and dashboards are typed JSON/TS data files so 7 weeks of content can be authored (and AI-generated) without touching the React/Electron engine. The engine is small and stable; the content is large and grows weekly.

### Stack & scaffold
`Electron + electron-vite + React + TypeScript + Tailwind`, plus `better-sqlite3`, `electron-store`, `zustand`, `howler`, `@rive-app/react-canvas`, `framer-motion`, `zod`, `date-fns`. Bootstrap with `npm create @quick-start/electron@latest lanternhaven -- --template react-ts`. `better-sqlite3` is native — rebuild against Electron's ABI (`electron-rebuild`) and `asarUnpack` it. `zod` validates all content at load time so an authoring typo fails loudly.

**Folder split:** `/src` is the near-frozen engine (`main` — db, ipc, content loader; `preload` — typed `contextBridge` API; `renderer` — scenes, activities, manipulatives, story, companion, build, engine, state; `shared` — types only). `/content` is hot-swappable authored data (`weeks/weekNN-*/` with `week.json`, `chapters/`, `builds/`, `generators/`). `/assets` is paper-collage art, `companion.riv`, and narration audio. **New weeks = new JSON + new art, ideally zero engine edits.**

**Security posture:** `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, no `@electron/remote`, strict CSP `default-src 'self'` (which also enforces the offline posture at the browser level).

### Scene router & the loop's spine
A tiny zustand-driven **scene stack** (not react-router) with push/pop semantics: `Map → Chapter → Activity → Reward → Dashboard → Settings`. A persistent `<SceneFrame>` holds the companion, ambient starfield, and audio so they never unmount. The core loop is **one `ChapterScene` walking an internal step machine** (READ → COMPREHEND → MAKE → PLACE → RETELL → Reward), driven entirely from a `Chapter` data object — the same component renders every chapter of every week. Activities are **types** (engine) instantiated by **data** (`ProblemSpec`) via an `ACTIVITY_REGISTRY` (`place-value-chart`, `number-line` [the hero], `area-model`, `partial-quotients`, `fraction-bars`, `build-template`). Every activity conforms to one contract: `{ spec, onAttempt (logs EVERY attempt), onComplete (hands the sized object to PLACE), manipulativeFirst? }`, with two baked-in rules — **two representations side-by-side** (`<ManipulativePane>` + linked `<EquationPane>`) and **the math's output IS the object** (`onComplete` returns real dimensions; wrong math → visibly wrong object + a `MistakeSpark` "what did that teach us?" reframe).

### Data model & persistence (two tiers, local)
- **electron-store** — small mutable state: settings (narration on by default, speeds, reduce-motion, learner/world name), progress (`currentWeek`, `unlockedChapters`, `masteryByGate`, `lastSceneRef` for resume), and `world.placements` (the ungraded decoration zone).
- **better-sqlite3 — the append-only attempt-event log** (the analytics spine): every interaction INSERTs one row (`ts, session_id, scene, week_id, chapter_id, kind, skill, item_id, item_payload, correct, attempt_no, hint_used, used_manip, ms_on_item, response`). Mastery, spaced repetition, and the dashboard are all *derived* from this immutable log — correct by construction, and the algorithms can change later without losing data. `EventKind`s cover both threads: `math_attempt`, `reading_inference`, `reading_retell`, `reading_clarify`, `reading_predict`, `warmup_dot_image`, `build_complete`, `placement`. `ms_on_item` is *stored* (useful to the parent dashboard as a struggle signal) but **never surfaced to the child as a speed score** — the schema separates capture from presentation.

The spaced-repetition scheduler and mastery rules live in `renderer/engine` as **pure, unit-tested TS** over the event log (the §3 Leitner/strength logic). **Priority skills (fractions, long ×, long ÷) get a shorter base interval and a higher per-session quota.** Mastery gates = the week's research win conditions expressed as rules over recent events (e.g. ≥N correct across ≥2 sessions at the target band, with concrete-to-abstract fade achieved); meeting one flips `masteryByGate` and unlocks the next land. **Mistakes never destructively decrease mastery** — they delay the gate and re-serve practice. A gate Alana hasn't passed is *invisible* to her (no "mastery quiz" screen — the next chapter simply opens as a story beat when criteria are met).

### Art & audio pipeline (for a non-artist)
The **cardboard / construction-paper collage** aesthetic is the highest charm-per-effort lever — it hides AI-art inconsistency behind paper texture and torn edges and mirrors Alana's own hobby. A one-page style guide (real construction-paper palette, kraft texture, hand-torn edges, glued-on drop shadows, warm lantern glow, a sky of beautiful stars, hand-lettered headings, generous negative space) is referenced in every prompt. **Rule of thumb: AI generates *atmosphere* (backgrounds, props, characters); hand-authored SVG handles *anything the child measures, drags, or reads.*** Manipulatives, printable nets, and all numbers/equations are crisp SVG/DOM (so 1/2 and 0.5 land on the *exact* same point and text is accessible) — never rasterized. A single reusable kraft-paper texture + torn-edge mask applied via CSS/SVG filter unifies every asset (AI-made or hand-made). The companion is **one `companion.riv`** with a state machine (`idle / curious / celebrate / encourage / think`) — *encourage, never disappointment* on a wrong answer. Audio is **Howler.js**: warm human VO per chapter (`narrationKey → mp3`; AI TTS as a slice stand-in), a `<NarrationButton>` on every text block, gentle paper/chime SFX, **no buzzers**.

### Parent dashboard
A sibling `DashboardScene` behind a small "grown-ups" door, **PIN-gated by a small multiplication problem** (`7 × 8 = ?`, randomized; a tappable "are you a grown-up?" is trivially defeated by a 9-year-old). It reads only derived aggregates via IPC and is oriented toward **admiring co-play, not correction.** It shows: this week's land/chapters/mastery-gate proximity; skills practiced (both threads, confidence-colored chips, fractions/×/÷ pinned); a gentle **growth-framed** accuracy trend ("long division: 40% → 70%"); recent struggles *with the specific misconception* ("ordered 1/4 > 1/2 — whole-number bias"); **comprehension EVIDENCE, not reading level** ("inferred Mara wanted a short bench"; "retold the footbridge chapter in order"; "tapped 'span' to clarify — good monitoring"); a cozy rhythm line ("she played 4 of 7 days"); and **Invitation cue cards** ("Ask her to give you a tour"; "Ask: how did you figure out the tiles?"). **Hard exclusions:** no leaderboard, no streak, no WPM, no reading-level score, no red failure framing, no speed metric shown as performance.

### Where AI codegen helps most in a ~7-week build
Front-load AI on the **broad-but-shallow** surfaces (data layer & IPC boilerplate, bulk content authoring from the briefs, dashboard panels, art prompts & background generation, scaffold/packaging, unit tests for the pure-TS engine). **Guard with human judgment** on the **deep-but-narrow** pedagogical primitives (the manipulatives & number-line interactions — dimensionally exact, CRA-faithful; the mastery-gate & spaced-repetition logic with the priority weighting; misconception detection; and the faith/values voicing and comprehension-question wording — every check must probe *meaning* not recall, every value *enacted* not stated).

---

## 11. Privacy & Safety

The strongest privacy story is *no story at all*: a single-family, fully local app.

- **Zero network.** No analytics, ad, or telemetry SDK; no auto-update server; no remote fonts/CDN; no `net`/`fetch` in main. CSP `default-src 'self'` enforces it at the renderer. This sidesteps COPPA exposure entirely (relevant given the tightened 2025 FTC amendments).
- **All data local, on the child's machine.** electron-store JSON + the SQLite file live under `app.getPath('userData')` and are never transmitted. The optional Mac-camera photo stays local and is never analyzed.
- **No accounts, no PII** — only a first name / world name she chooses; no email, no login.
- **Narration & art ship bundled** in the `.dmg`; nothing streams.
- **Backup is a file copy** (document the userData path for the parent). Because everything derives from the immutable event log, a copy is a complete, replayable history — and new mastery/spaced-repetition logic can be re-run over historical play without migration risk.
- **No shame, ever** is a safety property too: no red X, no "game over," no streak guilt, no speed pressure — the documented dark patterns regulators have fined for are absent by design.

---

## 12. Build Plan & Scope: the Week-1 Vertical Slice + week-by-week expansion

### Ship first: Week-1 (Place Value, 4.NBT.1–4) — "Alana Arrives in Lanternhaven"
**The central metaphor that does all the work:** *"every digit has a home, every thing has its place."* That single idea **is** place value and is also hospitality/welcome/order — so the values are *enacted* (welcome the stranger, count honestly, steward what the village has), never preached. Alana is named **"Keeper of the Register"** — chosen, not tutored.

**What the slice contains (real from day one, buildable in ~a week):**
- **Opening story (Ch.1–3):** a wonder-led welcome (the Maker "lit the stars"), the tiny reusable cast (Mara / Pip / Old Bram + off-stage Maker), and the first NEED — the muddled **Cottage Roll**, where Pip wrote `47` for four-hundred-seven (forgot the placeholder zero), making zero-as-placeholder a *story* problem.
- **One full READ→COMPREHEND→MAKE→PLACE loop** ("Number the Cottages"): the comprehension beat maps spoken/word-form deeds to standard form (a misread = travelers knock on the wrong door → warm reread, no red X); the math's output literally **is** the painted door number, built on the **Place-Value Plaque Builder**.
- **Five in-world practice modes** (all skins on the same 3 components, ~120–180 reps/week, no new UI per mode): build/write, read-back, compare-at-the-gate, round-up on the number line, stock-the-harvest add/subtract, plus a **Mistake Detective** error-analysis beat.
- **The manipulatives:** the Place-Value Chart / Plaque Builder (digit-tiles + base-ten bundles + live notation), the **Number Line introduced as the hero tool in Week 1** (for rounding — deliberately the same component reused for fractions/decimals later), and Base-Ten Bundles for regrouping.
- **The reading-comp minimum:** narration + karaoke + tap-a-word gloss; one PREDICT + one COMPREHENSION-AS-CHOICE per chapter with warm misread→reread recovery; a 3-card RETELL gate; the companion in full-model mode; a small Field Guide seeded with the week's tier-2 words; event logging of the four core beat types.
- **Mastery gate:** a retry-friendly, rolling-window, five-strand "village comes ready" → the Chapter-3 finale **"The First Travelers Arrive."** No timers/streaks; praise strategy.
- **Independence + optional Invitation Moments** (a tour; the optional cardboard **Star-Counter's Lantern Tower**).

**Strict MVP scope cuts for the slice:** narration = text + offline TTS (human VO deferred); companion = simple sprite (full Rive deferred); the real-cardboard quest = optional bonus only; the full adaptive engine, audio polish, and `.dmg` signing deferred — the slice is complete and delightful on the on-screen track alone.

**Dev build order (the ~1-week slice proves the whole loop + data spine end-to-end):** scaffold + security + IPC bridge → SQLite log + electron-store → `ChapterScene` step machine → `PlaceValueChart` activity + one number-line warm-up → one full Week-1 chapter wired to the lantern/plaque build → Reward + WorldDiary → companion + narration → PIN'd dashboard reading real logged events → package to `.dmg`.

### Week-by-week expansion (engine frozen; almost-pure content + art thereafter)
- **Week 2 — Multiplication:** build the **Area Model** tool; the reusable room-builder; multiplicative-comparison reading beats; the 1:12 cardboard stool. Companion enters prompt-then-model fade.
- **Week 3 — Division + Factors:** build the **Fair-Share Baskets** (partial quotients + interpret-the-remainder); cause/effect + sequencing reading; Harvest Baskets cardboard.
- **Weeks 4–5 — Fractions (the core, given full room):** build the **Ribbon** (flagship) + **Fraction Bars**; Ribbon's decimal mode + the Star-Mosaic 10×10 grid land in Week 5; the number-line trellis carries the most reps; vocabulary-in-context + theme reading. Companion in cue-then-fade.
- **Week 6 — Geometry/Symmetry (breather + review valve):** Mirror Pond / Snowflake Workshop; author's-purpose + visualize-then-build reading; quietly re-drills ×/÷/fractions. Companion silent, on-call.
- **Week 7 — Measurement/Area & Data (capstone):** Feast Tables + the fractional-unit line plot; the full Fab-Four retell; **re-exercises every prior strand** as decorating for the Starfall Festival; full parent-dashboard narrative comes fully online.

Throughout, the spaced-repetition scheduler, priority weighting, misconception detection, and human VO + audio polish layer in as the engine stabilizes.

---

## 13. Open Questions / Decisions for David

> **Resolved:** the companion name (**Wisp**) and the canonical cast names are now locked in **§0** — items 3 and 4 below are settled. A clean, recommended-default version of the remaining calls is in the morning summary to David.

1. **Week-1 cardboard plaque: in-scope or deferred?** The Week-1 spec lists *one optional printable cardboard plaque* as a spare-time bonus. Given Alana's cardboard hobby is a *core* motivator, decide deliberately whether to promote it to IN-scope for the Week-1 slice (more startable-today delight, a little more build cost) or hold it firmly to later weeks. The slice ships fine either way.
2. **Narration for the slice: TTS now or hold for human VO?** The MVP uses offline TTS as a stand-in. Human VO is a major warmth/comprehension lever (prosody front-loads the motivation her comprehension is shaky on). Decide whether to record even a few Week-1 chapters in a warm human voice before Alana starts, or ship TTS and backfill.
3. **Companion identity & name.** The bible names the lantern-sprite **Wisp**; the practice-engine component floated "Ember" / "Pip the cat." Lock one companion name and identity before art is generated (one well-animated friend > a dozen sprites). Recommendation: **Wisp the lantern-sprite.**
4. **Voice of the cast — final names.** The bible uses Wren/Pip/Tova/Mara/Bram/Sela(Nan)/Posy/Finch(Tomas)/Doral; the arc occasionally uses the role-names (Tomas the carpenter, Nan the weaver, Old Mira the lantern-keeper). Pick one canonical name per character to keep generated chapters consistent.
5. **`.dmg` signing.** Without an Apple Developer account ($99/yr) the app ships unsigned and needs the one-time right-click → Open step (document it in `INSTALL.txt`). Decide whether to buy the account for a friction-free double-click launch (worth it if this goes beyond the immediate family).
6. **Daily session length default.** The target is a flexible 20–40 min with no enforced cap. Confirm there should be *no* soft "that's a good place to stop" nudge at all, or a gentle optional one at a natural beat (never a hard stop, never a streak).
7. **Photo feature in the slice.** The optional local Mac-camera "Photo for the Shelf" is delightful but adds a small surface. Confirm it's deferred past the Week-1 slice (recommended) vs. included.

---

*Grounded in `/Users/david/Repo/alana-math-toys/.research/math-brief.md` and `/Users/david/Repo/alana-math-toys/.research/story-brief.md`, and in the eight specialist components (world-bible, 7-week arc, practice engine, reading-comprehension system, manipulatives, cardboard/invitations, tech architecture, Week-1 vertical slice). This document is the project spec.*
