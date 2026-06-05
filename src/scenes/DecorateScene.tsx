import { useEffect, useRef, useState } from 'react'
import { useScene } from '@/state/sceneStore'
import { useWorld } from '@/state/worldStore'
import { useWisp } from '@/state/wispStore'
import { track } from '@/storage/eventLog'
import { WorldView } from '@/decorate/WorldView'
import { STICKERS, STICKER_BY_KIND, Sticker, PALETTE, THEMES } from '@/decorate/stickers'
import { OUTDOOR_CATEGORIES, type OutdoorCategory } from '@/decorate/outdoorKit'
import { isUnlocked } from '@/rewards/rewards'

/**
 * DecorateScene — the SACRED free zone (spec §2/§7/§8): zero math, never graded.
 * A real little world-builder. She places stickers anywhere on a big continuous
 * hill, recolors from a generous palette, resizes/rotates/moves/deletes, picks a
 * sky theme, and fully customizes each cottage (door, roof, walls). Everything
 * persists. Reached after a build (to set down the new cottage) OR any time from
 * the map to just decorate.
 */

type Selected = { id: string; type: 'cottage' | 'item' } | null

const DEFAULT_COTTAGE = { door: '#b9543f', roof: '#7a9bb5', wall: '#d9b88a' }

export function DecorateScene() {
  const go = useScene((s) => s.go)
  const params = useScene((s) => s.params)
  const sessionId = useScene((s) => s.sessionId)
  const say = useWisp((s) => s.say)

  const placements = useWorld((s) => s.placements)
  const items = useWorld((s) => s.items)
  const theme = useWorld((s) => s.theme)
  const placeCottage = useWorld((s) => s.placeCottage)
  const updateCottage = useWorld((s) => s.updateCottage)
  const removeCottage = useWorld((s) => s.removeCottage)
  const addItem = useWorld((s) => s.addItem)
  const updateItem = useWorld((s) => s.updateItem)
  const removeItem = useWorld((s) => s.removeItem)
  const setTheme = useWorld((s) => s.setTheme)

  const newCottage: number | undefined = params?.newCottage ?? params?.cottageNumber

  const canvasRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<Selected>(null)
  const movedRef = useRef(false)

  const [brush, setBrush] = useState<string | null>(null) // active sticker kind, or null = move/select
  const [brushColor, setBrushColor] = useState<string>('#5f9e5a')
  const [selected, setSelected] = useState<Selected>(null)
  const [cottagePart, setCottagePart] = useState<'door' | 'roof' | 'wall'>('door')
  const [cat, setCat] = useState<OutdoorCategory>('animals')

  // Place the freshly-built cottage once on entry, then let her arrange it.
  const addedRef = useRef(false)
  useEffect(() => {
    if (addedRef.current) return
    addedRef.current = true
    if (newCottage != null) {
      const id = `c-${Date.now()}`
      placeCottage({ cottageId: id, x: 50, y: 74, number: newCottage, doorColor: DEFAULT_COTTAGE.door, roofColor: DEFAULT_COTTAGE.roof, wallColor: DEFAULT_COTTAGE.wall, scale: 1 })
      setSelected({ id, type: 'cottage' })
      track({ sessionId, scene: 'decorate', weekId: 'week1', kind: 'placement', attemptNo: 1, hintUsed: false, usedManip: false, response: `cottage-${newCottage}` })
      say('Here is your new cottage! Drag it anywhere, paint its door, roof, and walls — make it yours.', 'celebrate')
    } else {
      say('Your hill is all yours — pick a sticker and decorate. No math, no right answer.', 'celebrate')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Window-level drag so moving a thing feels smooth even past the canvas edge.
  useEffect(() => {
    function onMove(e: PointerEvent) {
      const d = dragRef.current
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!d || !rect) return
      movedRef.current = true
      const x = clampPct(((e.clientX - rect.left) / rect.width) * 100)
      const y = clampPct(((e.clientY - rect.top) / rect.height) * 100)
      if (d.type === 'cottage') updateCottage(d.id, { x, y })
      else updateItem(d.id, { x, y })
    }
    function onUp() {
      dragRef.current = null
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [updateCottage, updateItem])

  function canvasPct(e: React.PointerEvent): { x: number; y: number } {
    const rect = canvasRef.current!.getBoundingClientRect()
    return {
      x: clampPct(((e.clientX - rect.left) / rect.width) * 100),
      y: clampPct(((e.clientY - rect.top) / rect.height) * 100),
    }
  }

  function onCanvasPointerDown(e: React.PointerEvent) {
    if (brush) {
      const def = STICKER_BY_KIND[brush]
      const { x, y } = canvasPct(e)
      addItem({ id: `it-${Date.now()}-${Math.floor((e.clientX + e.clientY) % 9973)}`, kind: brush, x, y, color: def.recolorable ? brushColor : undefined, scale: 1, rot: 0 })
    } else {
      setSelected(null) // tapped empty space
    }
  }

  function onElementPointerDown(id: string, type: 'cottage' | 'item', e: React.PointerEvent) {
    if (brush) return // brush mode: let the canvas stamp a new one
    e.stopPropagation()
    setSelected({ id, type })
    if (type === 'cottage') setCottagePart('door')
    dragRef.current = { id, type }
    movedRef.current = false
  }

  // ----- the selected thing + its editors -----
  const selCottage = selected?.type === 'cottage' ? placements.find((p) => p.cottageId === selected.id) : undefined
  const selItem = selected?.type === 'item' ? items.find((it) => it.id === selected.id) : undefined
  const selDef = selItem ? STICKER_BY_KIND[selItem.kind] : undefined

  function applyColor(hex: string) {
    if (selCottage) updateCottage(selCottage.cottageId, { [`${cottagePart}Color`]: hex })
    else if (selItem && selDef?.recolorable) updateItem(selItem.id, { color: hex })
    else setBrushColor(hex) // no selection: this is the brush color for new stamps
  }
  function resize(delta: number) {
    if (selCottage) updateCottage(selCottage.cottageId, { scale: clampScale((selCottage.scale ?? 1) + delta) })
    else if (selItem) updateItem(selItem.id, { scale: clampScale((selItem.scale ?? 1) + delta) })
  }
  function rotate() {
    if (selItem) updateItem(selItem.id, { rot: ((selItem.rot ?? 0) + 15) % 360 })
  }
  function removeSelected() {
    if (selCottage) removeCottage(selCottage.cottageId)
    else if (selItem) removeItem(selItem.id)
    setSelected(null)
  }

  function done() {
    if (newCottage != null) {
      go('reward', { line: 'You set your cottage on the hill and made the place your own. Lanternhaven is a little more yours.', next: 'map' })
    } else {
      go('map')
    }
  }

  /** Add a brand-new little house to the hill anytime — no story required. She can
   * drag it, paint its door/roof/walls, and step inside to decorate its rooms. New
   * houses fan out a little so they don't stack on what's already there. */
  function addHouse() {
    const id = `c-${Date.now()}`
    const count = placements.length
    const x = clampPct(26 + ((count * 13) % 48))
    const y = clampPct(64 + ((count % 3) * 7))
    placeCottage({
      cottageId: id, x, y, number: count + 1,
      doorColor: DEFAULT_COTTAGE.door, roofColor: DEFAULT_COTTAGE.roof, wallColor: DEFAULT_COTTAGE.wall, scale: 1,
    })
    setBrush(null)
    setSelected({ id, type: 'cottage' })
    setCottagePart('door')
    say('A new little house for your hill — drag it, paint it, and step inside to decorate.', 'celebrate')
  }

  const paletteActiveColor = selCottage
    ? (cottagePart === 'door' ? selCottage.doorColor : cottagePart === 'roof' ? selCottage.roofColor : selCottage.wallColor)
    : selItem?.color ?? brushColor

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-hand text-3xl text-[#3a2e1f]">Your Hill — decorate freely</h2>
          <p className="font-serif text-inksoft">
            The free zone: <b>zero math, never graded.</b> Pick a sticker, tap the hill to place it. Tap a
            thing to move, recolor, or resize it. <b>Add a house</b> anytime, then tap it to step inside and
            decorate its rooms.
          </p>
        </div>
        {/* actions: add a house (earned in Week 1) + theme switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {isUnlocked('house') ? (
            <button
              type="button"
              onClick={addHouse}
              className="cursor-pointer rounded-full border-none bg-good px-4 py-1.5 font-serif text-sm font-semibold text-white shadow-[0_3px_0_#2c6a44] transition active:translate-y-0.5"
            >
              + Add a house
            </button>
          ) : (
            <span
              className="rounded-full border-2 border-kraftd/50 bg-paper2/60 px-4 py-1.5 font-serif text-sm text-inksoft"
              title="Finish Lantern Square (Week 1) to unlock building your own houses"
            >
              Finish Week 1 to build houses
            </span>
          )}
          <div className="flex items-center gap-1">
            {Object.entries(THEMES).map(([key, t]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTheme(key)}
                title={t.label}
                className={[
                  'rounded-full border-2 px-3 py-1 font-serif text-sm transition',
                  theme === key ? 'border-berry bg-glow/40 text-ink' : 'border-kraftd/50 bg-paper2/70 text-inksoft hover:bg-glow/20',
                ].join(' ')}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2">
        <WorldView
          placements={placements}
          items={items}
          theme={theme}
          height={440}
          interactive
          selectedId={selected?.id ?? null}
          canvasRef={canvasRef}
          onCanvasPointerDown={onCanvasPointerDown}
          onElementPointerDown={onElementPointerDown}
          showAirplane={isUnlocked('airplane')}
          showGorilla={isUnlocked('gorilla')}
        />
      </div>

      {/* tools: move/edit + the categorized sticker tray */}
      <div className="mt-3">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setBrush(null)}
            className={['rounded-xl border-2 px-3 py-2 font-serif text-sm transition', brush === null ? 'border-berry bg-glow/40' : 'border-kraftd/50 bg-paper2/70 hover:bg-glow/20'].join(' ')}
            title="Move & edit things you placed"
          >
            Move &amp; edit
          </button>
          {OUTDOOR_CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCat(c.key)}
              className={['rounded-lg border-2 px-2.5 py-1.5 font-serif text-sm transition', cat === c.key ? 'border-berry bg-glow/40 text-ink' : 'border-kraftd/40 bg-paper text-inksoft hover:bg-glow/20'].join(' ')}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {STICKERS.filter((s) => s.category === cat).map((s) => (
            <button
              key={s.kind}
              type="button"
              onClick={() => {
                setBrush(s.kind)
                setSelected(null)
              }}
              title={s.label}
              className={['flex h-12 w-12 items-end justify-center rounded-xl border-2 pb-0.5 transition', brush === s.kind ? 'border-berry bg-glow/40' : 'border-kraftd/40 bg-paper hover:bg-glow/20'].join(' ')}
            >
              <Sticker kind={s.kind} color={s.recolorable ? brushColor : undefined} size={30} />
            </button>
          ))}
        </div>
      </div>

      {/* contextual editor */}
      <div className="mt-3 rounded-xl border-2 border-kraftd/40 bg-paper2/50 p-3">
        {/* what we're editing */}
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {selCottage ? (
            <>
              <span className="font-serif text-sm text-inksoft">Cottage {selCottage.number} — painting the</span>
              {(['door', 'roof', 'wall'] as const).map((part) => (
                <button
                  key={part}
                  type="button"
                  onClick={() => setCottagePart(part)}
                  className={['rounded-full px-3 py-0.5 font-serif text-sm capitalize transition', cottagePart === part ? 'bg-berry text-white' : 'bg-paper text-ink hover:bg-glow/30 border border-kraftd/40'].join(' ')}
                >
                  {part === 'wall' ? 'walls' : part}
                </button>
              ))}
            </>
          ) : selItem ? (
            <span className="font-serif text-sm text-inksoft">
              {selDef?.label}
              {selDef && !selDef.recolorable && ' — tap-to-resize, rotate, or remove'}
            </span>
          ) : brush ? (
            <span className="font-serif text-sm text-inksoft">New {STICKER_BY_KIND[brush]?.label} color (then tap the hill):</span>
          ) : (
            <span className="font-serif text-sm text-inksoft">Tap a thing on the hill to recolor / resize / move it, or pick a sticker above.</span>
          )}
        </div>

        {/* palette — shown unless a non-recolorable item is selected */}
        {!(selItem && !selDef?.recolorable) && (
          <div className="flex flex-wrap gap-1.5">
            {PALETTE.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => applyColor(hex)}
                title={hex}
                className="h-7 w-7 rounded-full border-2 transition hover:scale-110"
                style={{ background: hex, borderColor: paletteActiveColor === hex ? '#b9543f' : 'rgba(0,0,0,.15)', boxShadow: paletteActiveColor === hex ? '0 0 0 2px #b9543f' : undefined }}
              />
            ))}
          </div>
        )}

        {/* size / rotate / delete for the selected thing */}
        {(selCottage || selItem) && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="font-serif text-sm text-inksoft">Size</span>
            <button type="button" onClick={() => resize(-0.2)} className="glued h-8 w-8 rounded-lg border-2 border-kraftd bg-paper font-hand text-lg">−</button>
            <button type="button" onClick={() => resize(0.2)} className="glued h-8 w-8 rounded-lg border-2 border-kraftd bg-paper font-hand text-lg">+</button>
            {selItem && (
              <button type="button" onClick={rotate} className="glued h-8 rounded-lg border-2 border-kraftd bg-paper px-3 font-serif text-sm">↻ turn</button>
            )}
            {selCottage && (
              <button
                type="button"
                onClick={() => go('interior', { cottageId: selCottage.cottageId, number: selCottage.number })}
                className="glued h-8 rounded-lg border-2 border-good bg-good/15 px-3 font-serif text-sm font-semibold text-good"
              >
                Step inside →
              </button>
            )}
            <button type="button" onClick={removeSelected} className="glued ml-auto h-8 rounded-lg border-2 border-berry/60 bg-paper px-3 font-serif text-sm text-berry">Remove</button>
          </div>
        )}
      </div>

      <div className="mt-5 text-center">
        <button
          type="button"
          onClick={done}
          className="font-serif cursor-pointer rounded-3xl border-none bg-good px-7 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#2c6a44]"
        >
          {newCottage != null ? 'Continue →' : 'Done decorating →'}
        </button>
      </div>
    </div>
  )
}

function clampPct(v: number): number {
  return Math.max(2, Math.min(98, v))
}
function clampScale(v: number): number {
  return Math.max(0.5, Math.min(2.6, Math.round(v * 10) / 10))
}
