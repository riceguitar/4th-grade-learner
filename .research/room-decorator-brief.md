This is a synthesis task — I have four research findings and need to produce one decisive recommendation brief. No new research needed; the findings are comprehensive and current. Let me synthesize directly.

# Room Decorator — Recommendation

## 1. The Pitch (what "step inside & decorate" should feel like)

Alana taps a cottage she built on the hillside, a door swings open, and she's **inside her own little room** — a back wall and a floor, empty and waiting. First she paints: tap a wallpaper swatch (floral, stripes, stars) and the wall changes instantly; tap a floor (wood, carpet, checker) and it's done. The room already reads as "hers" before a single piece of furniture lands.

Then she decorates from a tray with tabs — **Wallpaper · Floor · Furniture · Plants · Pets · Wall Art · Stickers**. She drags a bed onto the floor; it lands with a little squash-and-paper-rustle. She taps it and gets handles: drag to move, pinch/corner to resize, a rotate nub, a **flip** button (left-facing cat → right-facing cat), recolor swatches, and front/back. A poster snaps flat to the wall; a rug snaps to the floor. A cat blinks in the corner.

No score, no timer, no currency, no way to lose — Sago-Mini-style pure sandbox. The reward *is* the room. A "✨ Start me off" preset drops a cute starter room in one tap so she never faces a blank box, then she remixes it. It auto-saves, and the inside visually rhymes with the hand-cut-construction-paper outside — same world, now with a polished "real decorating app" feel.

## 2. Recommended Tech — **Keep DOM/CSS. Add `react-moveable`. Do NOT go to canvas.**

This is the load-bearing call, and all four research threads converge on it.

- **Keep your existing DOM/CSS sticker layer.** Your charm *is* the CSS-drawn `CottageArt`, `glued` drop-shadows, Tailwind selection rings, and emoji stickers. Moving to canvas (Konva) means **rewriting all of that** onto `<canvas>` to solve a problem you don't have (thousands of shapes, WebGL particles). Konva's own docs say it: *"If your UI can be built with HTML/CSS, don't use Canvas."* Yours can.
- **Add `react-moveable`** (`daybrush/moveable`, MIT, React 18, actively maintained, ~190k weekly downloads). It is the **DOM-native equivalent of Konva's Transformer**: wrap any existing sticker `div` and get draggable + resizable + **rotatable** + pinchable + **snappable** handles with alignment guides and multi-touch. This is the single biggest "up our level" win — it makes the interior feel like a real decor app — **without abandoning the paper-collage art**. Replace the hand-rolled window-pointer drag in `DecorateScene` with it so gestures have one source of truth.
- **Version pin:** react-moveable is React-18-safe. (If you'd considered react-konva, note it's locked to React major — 18.x for React 18 — another reason it's friction you don't need.)
- **Lighter fallback** if you want zero new visual deps: `@use-gesture/react` (drag + pinch-rotate) — but moveable's on-element handles read as more "decor game" to a 10yo. Worth the dep.

**Rejected, with reasons:** Konva/Fabric/Pixi/Phaser = canvas/engine rewrite for performance you don't need. **tldraw = AVOID** (SDK 4.0 is $6k/yr commercial; free tier forces a watermark). Excalidraw = wrong UX (whiteboard). dnd-kit/interact.js = no rotate.

## 3. Recommended Free Art (best license-clean packs + where AI fills gaps)

Two-tier strategy: **keep CSS-drawn hero pieces** (a `BedArt`/`RugArt`/`PosterFrame` in your existing style so inside rhymes with outside) and use downloaded art mainly as **texture fills** (wallpapers/floors) and supplementary stickers.

**Pick 1 — OpenMoji (best tonal fit + cleanest free SVG).** https://openmoji.org · repo https://github.com/hfg-gmuend/openmoji
- 4,000+ flat, soft, rounded emoji — furniture (🛋🛏🪑🪴🖼🧸), **lots of pets/animals**, plants, wall-art, decorations. SVG (recolor/resize/rotate freely via your existing controls) + PNG.
- License: **CC BY-SA 4.0** — free, commercial OK, needs a one-line footer credit (*"Emoji designed by OpenMoji — CC BY-SA 4.0"*). The SA clause covers the emoji graphics, not your app code.
- **Use:** drop-in SVG stickers for pets/plants/wall-art and "free decoration" filler; matches the paper-collage aesthetic far better than pixel art.

**Pick 2 — Kenney Furniture Kit + Generic Items (zero-strings CC0 base).** https://kenney.nl/assets/furniture-kit · https://kenney.nl/assets/generic-items
- 140 + 160 assets; ship **2D isometric/top-down PNG renders** alongside the 3D models — the PNGs are drop-in furniture sprites.
- License: **CC0** — public domain, no attribution, no fee, the safest license on the list.
- **Use:** base furniture layer (the pre-rendered PNGs only). Style is "clean game," so sit it *under* OpenMoji decoration and your CSS hero pieces.

**Pick 3 (optional, $3.99) — shubibubi "Cozy Interior" (richest content match).** https://shubibubi.itch.io/cozy-interior
- Exactly the feature list in one coherent pack: 40-60+ wallpapers, 18 floors, full furniture by room incl. **kids' furniture**, posters/framed art, houseplants, **animated pets** (cat, dog, budgie, hamster, aquarium), animated doors/windows/fireplaces. Pixel art, 16×16, PNG + GIF.
- License: **free tier = non-commercial only** ("credit appreciated") — fine for a private family app; the **$3.99 paid tier** unlocks everything and grants commercial use; neither may be redistributed. **If David ever distributes this publicly, pay the $4** to be clean (and it's the cheapest way to get animated pets + wallpaper + floor + posters in one consistent set).

**Avoid:** LimeZu free (~1%, non-commercial), Flaticon/Vecteezy/Freepik free tiers (per-icon attribution + redistribution restrictions). 3D-only packs (Quaternius, Aline) unless you pre-render to PNG. game-icons.net (CC BY 3.0) is good only for **UI/toolbar category icons**, not decorated objects.

**Where AI fills gaps** (to unify the mixed sources into one look): generate on transparent background, auto-trim to drop-in PNGs for — (a) **seamless wallpaper/floor tiles** in your exact kraft palette, (b) **bespoke posters** of Alana's interests (the big personalization win), (c) **niche stickers** no pack has (her specific pet breed, favorite toy), (d) **cut-paper texture overlays** to make Kenney/pixel/SVG assets read as one collage.

## 4. The Mechanic / Feature Set (v1 vs later)

**v1 — ship this (no-fail sandbox, everything unlocked):**
- One house interior, **3 room tabs** (Bedroom / Living / Kitchen).
- **Wall + floor swatch pickers** (8–12 each, CSS-pattern-drawn or tiled PNG) — tap-to-apply, not draggable. This is the biggest instant-decorated visual leap.
- ~25–35 placeable items across Furniture/Plants/Pets/Wall-Art/Stickers, **mostly recolorable** (one couch → every couch; multiplies the catalog for free).
- Per-item controls via react-moveable + your existing toolbar: **move, resize, rotate, flip (`scaleX(-1)`, new — kids use it constantly), recolor (your PALETTE), front/back (z-order), delete (drag-to-trash)**.
- **Wall vs floor surfaces**: a `surface: 'wall' | 'floor'` flag; wall = top ~60%, floor = bottom ~40%; posters snap to wall, furniture/rugs snap to floor.
- **3–4 "Style presets" per room** (one-tap "instant cute" → then customize) to kill blank-canvas freeze.
- **Peel-and-place feel**: tray item lifts with scale+shadow on grab, squash + paper-rustle SFX on release (reuse your `framer-motion` + `howler`).
- Auto-save per `cottageId + roomId` to existing local + PHP/MySQL.

**v2 — the "up our level" charm layer:**
- **Accent wall** (one wall a different paper — cheap, high-impact, straight from ACNH Happy Home Paradise).
- Wall-mounted **shelves that hold small items**; a "gift box" that drops a new item to collect (collecting, no currency).
- **Polish/flair**: day/night room-light toggle (reuse your THEME glow), 3–4 gentle idle animations (plant sway, pet blink/wag, lantern flicker), optional ambient sound.
- Multiple house interiors; **snapshot-to-image "show off"** (render room to PNG) instead of any social feed.
- Optional **shubibubi pixel-room theme** for the more-produced 2026 look.

## 5. Integration Plan (extends the world blob — zero server work)

The interior research read your actual code; three facts make this cheap:
1. **`cottageId` already exists** (`c-${Date.now()}`, set in `DecorateScene`) — your natural per-room key.
2. **The PHP server is opaque** (`players.data` LONGTEXT, 4 MB cap, `json_encode`s whatever you POST). **No `api.php`/`schema.sql`/`blob.ts` changes** — interiors ride inside the existing `world` blob.
3. Everything is **percent coords + persist-on-change + DOM stickers**; your `DecorItem` (`id/kind/x/y/color/scale/rot`) is 90% of a room item — you add `surface`, `z`, `flip`.

**Data model** (extend `storage/store.ts`):
```ts
export interface RoomItem {
  id: string; kind: string
  surface: 'wall' | 'floor'        // drives layering + snap
  x: number; y: number             // PERCENT of that surface (your 0–100 convention)
  z: number                        // explicit paint order within surface
  scale?: number; rot?: number; color?: string; flip?: boolean
}
export interface Interior { wallpaperId: string; floorId: string; items: RoomItem[] }
// add to World:
interiors?: Record<string, Interior>  // keyed by cottageId
```
**Map keyed by `cottageId`, not a flat array** — O(1) lookup on enter, sparse (only decorated rooms cost bytes), prunes cleanly in `removeCottage`. `interiors?` is optional → purely additive migration, old saves load fine. *(Worth locking with the adr-on-rails skill before committing: map-keyed vs flat-array-with-cottageId. Map wins unless you ever need one cross-room query like "show every pet.")*

**Rendering** (mirror `WorldView`): one positioned container; back-wall `div` (top ~60%, wallpaper background) + floor `div` (bottom ~40%); items are absolutely-positioned `translate(-50%,-100%)` DOM nodes — your existing sticker idiom. **Deterministic paint order:** `surface` (wall behind floor) → `z` → `y` (lower = nearer = on top); selecting bumps `z` to `max+1`.

**Persistence:** add `interiors` to the `getWorld()` defaulting block (`?? {}`) and to `worldStore` state with actions `setInterior` / `addRoomItem` / `updateRoomItem` / `removeRoomItem`, each calling `persist({ interiors })` like your existing actions. Prune `interiors[id]` in `removeCottage`. **`blob.ts` / `sync.ts` / `api.php` / `schema.sql` unchanged.**

**Performance — the one real trap and its fix:** your current `DecorateScene` calls `updateItem → set → persist → re-render + localStorage write` on **every pointermove**. DON'T carry that into the room. **Commit-on-release**: during drag, let react-moveable mutate the node's `style.transform` directly; write to the store **once on pointer-up**. This also stops hammering localStorage 60×/sec and stops mid-drag autosync POSTs. Memoize the static wall/floor surfaces; `will-change: transform` only on the actively-dragged node. Size math: ~80–120 bytes/item × 8 rooms × ~60 items ≈ <100 KB — trivially inside the 4 MB cap (the real growth vector, `events`, is already capped at 4000 in `blob.ts`). DOM handles low-hundreds of items fine once the per-move re-render is gone. *(The commit-on-release refactor touches the sacred save path — run rollback-story first; it's a pure local refactor and `interiors?` is additive/droppable, so the rollback is clean.)*

**New files / changes:**
- New scene `'interior'` in `sceneStore`'s `SceneName` union; `App.tsx` renders `InteriorScene`. Enter via a "🚪 Go inside" tap on a placed cottage.
- `InteriorScene.tsx` (sibling of `DecorateScene`): `RoomView` + tray (Wallpaper/Floor/Furniture/Plants/Pets/Wall-Art/Stickers tabs) + reuse the existing palette/size/rotate/delete editor verbatim.
- `RoomView.tsx`: wall div + floor div + react-moveable + commit-on-release.
- `stickers.tsx`: add `ROOM_STICKERS` registry (CSS-drawn hero pieces + imported PNGs) and `WALLPAPERS` / `FLOORS` registries (id → CSS pattern or texture URL); reuse `PALETTE`.

## 6. Concept Directions (look / effort / pros-cons)

| | **A. Flat-elevation** | **B. Simple 2.5D perspective** | **C. Side-cutaway dollhouse** |
|---|---|---|---|
| **Look** | Back wall + flat floor band, head-on, no perspective | Same, but floor tipped back via `perspective` + floor `rotateX(55deg)`, items lower-on-screen = bigger | 2–4 stacked rooms in one open-front cross-section — the literal dollhouse |
| **Effort** | Lowest; nearly identical to `WorldView` | ~20 lines of CSS over A; **same data model** | High; multiplies art + needs a per-room grid in the data model |
| **Pros** | Ship fastest; least risk; reads clearly for a kid | Reads as a *real little room*; the genuine "up our level" feel for almost free | Biggest "wow"; most dollhouse-authentic |
| **Cons** | Reads a touch flat/basic | Slight depth-math for item scaling | Most art, most layout complexity; overkill for v1 |

The `RoomView`/store/tray work is **identical across A and B** — the look is pure CSS, so you don't have to choose up front.

## 7. My Recommendation (the one I'd build + rough scope)

**Build the DOM/CSS room with `react-moveable`, persisted inside the existing world blob keyed by `cottageId`, shipping Concept A (flat) first and graduating to Concept B (2.5D perspective) as a pure-CSS upgrade once one room feels great.** Defer Concept C (dollhouse cutaway) to a later "wow" pass.

Concretely:
1. **Data + persistence:** add `Interior`/`RoomItem` + `interiors` map to `store.ts`/`worldStore`; default `?? {}`; prune in `removeCottage`. Server untouched. *(ADR the map-vs-array choice; rollback-story the commit-on-release save-path change — both quick.)*
2. **Entry + scene:** `'interior'` scene, "🚪 Go inside" on a cottage, `InteriorScene` + `RoomView` cloned from `DecorateScene`/`WorldView`.
3. **Surfaces:** wall div + floor div; **wallpaper + floor swatch pickers** (8–12 each, CSS patterns) — this alone makes it feel decorated.
4. **Items:** ~30 pieces from **CSS-drawn hero pieces + Kenney CC0 PNGs + OpenMoji SVGs**, mostly recolorable, with `surface` + snap.
5. **Controls:** react-moveable handles (move/resize/rotate) + your existing toolbar (flip/recolor/front-back/delete), **commit-on-release**.
6. **Delight:** 3–4 style presets per room, peel-and-place SFX (existing framer-motion + howler), no-fail sandbox.

**Why this one:** it reuses your tray, editor, percent-coord model, and offline-safe multi-device sync **wholesale**; needs **zero server/schema work**; keeps the paper-collage charm intact while react-moveable + swatch-painting + snapping deliver the "real 2026 decor app" feel David wants; and every asset is **CC0 or CC-BY** (only OpenMoji needs a one-line credit, optional $3.99 shubibubi if he wants animated pets). The whole v1 is a focused additive feature — a new scene plus four registries — not a rewrite.

**Rough scope:** ~1–1.5 weeks for a confident v1 (scene + RoomView + swatches + ~30 items + moveable + commit-on-release + presets), then incremental v2 charm (accent wall, idle animations, day/night, snapshot, multi-house).

**Relevant files:** `/Users/david/Repo/alana-math-toys/src/state/worldStore.ts`, `/Users/david/Repo/alana-math-toys/src/storage/store.ts`, `/Users/david/Repo/alana-math-toys/src/decorate/WorldView.tsx`, `/Users/david/Repo/alana-math-toys/src/decorate/stickers.tsx`, `/Users/david/Repo/alana-math-toys/src/scenes/DecorateScene.tsx`, `/Users/david/Repo/alana-math-toys/src/state/sceneStore.ts`, `/Users/david/Repo/alana-math-toys/src/sync/blob.ts`, `/Users/david/Repo/alana-math-toys/src/sync/sync.ts`, `/Users/david/Repo/alana-math-toys/server/api.php`, `/Users/david/Repo/alana-math-toys/server/schema.sql` (all unchanged except `store.ts` + `worldStore.ts`).