import { useEffect, useRef, useState } from 'react'
import { useScene } from '@/state/sceneStore'
import { useWorld } from '@/state/worldStore'
import { useWisp } from '@/state/wispStore'
import { HouseView } from '@/decorate/HouseView'
import type { ItemLive } from '@/decorate/RoomView'
import { rotFromPointer, scaleFromPointer } from '@/decorate/handleMath'
import { ROOM_STICKERS, STICKER_BY_KIND, WALLPAPERS, FLOORS } from '@/decorate/roomArt'
import { CATEGORIES, ROOM_PALETTE, type RoomCategory } from '@/decorate/roomKit'

function clampPct(v: number): number {
  return Math.max(2, Math.min(98, v))
}

/** A pointer gesture in flight on one piece. Move re-maps room-relative percent;
 * rotate/resize use the piece's on-screen centre captured at gesture start. */
type Gesture =
  | { kind: 'move'; id: string; roomId: string }
  | { kind: 'rotate'; id: string; roomId: string; cx: number; cy: number }
  | { kind: 'resize'; id: string; roomId: string; cx: number; cy: number; startDist: number; baseScale: number }

/**
 * InteriorScene — "step inside & decorate." An open-front dollhouse rendered as a
 * real house (HouseView): paint each room's wallpaper + floor, fill it with
 * recolorable SVG furniture, then move / resize / spin each piece with handles
 * right on the piece. No score, no fail — her dollhouse.
 */
export function InteriorScene() {
  const go = useScene((s) => s.go)
  const params = useScene((s) => s.params)
  const cottageId: string = params?.cottageId ?? 'home'
  const houseNumber = params?.number as number | undefined

  const interiors = useWorld((s) => s.interiors)
  const ensureInterior = useWorld((s) => s.ensureInterior)
  const setRoomSurface = useWorld((s) => s.setRoomSurface)
  const addRoomItem = useWorld((s) => s.addRoomItem)
  const updateRoomItem = useWorld((s) => s.updateRoomItem)
  const removeRoomItem = useWorld((s) => s.removeRoomItem)
  const say = useWisp((s) => s.say)

  useEffect(() => {
    ensureInterior(cottageId)
  }, [cottageId, ensureInterior])
  useEffect(() => {
    say('Welcome inside! Paint the walls, lay a floor, then fill it with anything you like.', 'celebrate')
  }, [say])

  const interior = interiors[cottageId]
  const rooms = interior?.rooms ?? []

  const [activeRoomId, setActiveRoomId] = useState<string>('')
  useEffect(() => {
    if (rooms.length && !rooms.some((r) => r.id === activeRoomId)) setActiveRoomId(rooms[0].id)
  }, [rooms, activeRoomId])
  const activeRoom = rooms.find((r) => r.id === activeRoomId) ?? rooms[0]

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [cat, setCat] = useState<RoomCategory>('beds')
  const [tab, setTab] = useState<'add' | 'paint'>('add')

  // room container refs (for percent math during a move) + the gesture machine
  const roomRefs = useRef<Map<string, HTMLDivElement | null>>(new Map())
  const gestureRef = useRef<Gesture | null>(null)
  const liveRef = useRef<ItemLive | null>(null)
  const [live, setLiveState] = useState<ItemLive | null>(null)
  function setLive(v: ItemLive | null) {
    liveRef.current = v
    setLiveState(v)
  }

  // commit-on-release: a gesture updates a cheap local override; pointer-up
  // persists the changed fields once.
  useEffect(() => {
    function move(e: PointerEvent) {
      const g = gestureRef.current
      if (!g) return
      if (g.kind === 'move') {
        const roomEl = roomRefs.current.get(g.roomId)
        if (!roomEl) return
        const r = roomEl.getBoundingClientRect()
        const x = clampPct(((e.clientX - r.left) / r.width) * 100)
        const y = clampPct(((e.clientY - r.top) / r.height) * 100)
        setLive({ id: g.id, x, y })
      } else if (g.kind === 'rotate') {
        setLive({ id: g.id, rot: rotFromPointer(g.cx, g.cy, e.clientX, e.clientY) })
      } else {
        setLive({ id: g.id, scale: scaleFromPointer(g.cx, g.cy, e.clientX, e.clientY, g.startDist, g.baseScale) })
      }
    }
    function up() {
      const g = gestureRef.current
      const p = liveRef.current
      if (g && p) {
        const patch: Record<string, number> = {}
        if (p.x != null) patch.x = p.x
        if (p.y != null) patch.y = p.y
        if (p.scale != null) patch.scale = p.scale
        if (p.rot != null) patch.rot = p.rot
        if (Object.keys(patch).length) updateRoomItem(cottageId, g.roomId, g.id, patch)
      }
      gestureRef.current = null
      setLive(null)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [cottageId, updateRoomItem])

  function selectItem(itemId: string, roomId: string, e: React.PointerEvent) {
    e.stopPropagation()
    setSelectedId(itemId)
    setActiveRoomId(roomId)
    gestureRef.current = { kind: 'move', id: itemId, roomId }
    liveRef.current = null
  }

  /** Centre of a piece on screen, read from its [data-item] wrapper at gesture start. */
  function pieceCenter(e: React.PointerEvent): { cx: number; cy: number } | null {
    const el = (e.target as HTMLElement).closest('[data-item]') as HTMLElement | null
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 }
  }

  function startRotate(itemId: string, roomId: string, e: React.PointerEvent) {
    const c = pieceCenter(e)
    if (!c) return
    setSelectedId(itemId)
    setActiveRoomId(roomId)
    gestureRef.current = { kind: 'rotate', id: itemId, roomId, cx: c.cx, cy: c.cy }
  }

  function startResize(itemId: string, roomId: string, e: React.PointerEvent) {
    const c = pieceCenter(e)
    if (!c) return
    const item = rooms.find((r) => r.id === roomId)?.items.find((i) => i.id === itemId)
    setSelectedId(itemId)
    setActiveRoomId(roomId)
    gestureRef.current = {
      kind: 'resize',
      id: itemId,
      roomId,
      cx: c.cx,
      cy: c.cy,
      startDist: Math.max(8, Math.hypot(e.clientX - c.cx, e.clientY - c.cy)),
      baseScale: item?.scale ?? 1,
    }
  }

  function addSticker(kind: string) {
    const def = STICKER_BY_KIND[kind]
    if (!def || !activeRoom) return
    const id = `ri-${Date.now()}-${Math.floor(Math.random() * 100000)}`
    const maxZ = activeRoom.items.reduce((m, i) => Math.max(m, i.z ?? 0), 0)
    addRoomItem(cottageId, activeRoom.id, {
      id,
      kind,
      surface: def.surface,
      x: 50,
      y: def.surface === 'wall' ? 40 : 90,
      z: maxZ + 1,
      scale: 1,
      rot: 0,
      color: def.recolorable ? def.defaultColor : undefined,
      flip: false,
    })
    setSelectedId(id)
  }

  const selItem = activeRoom?.items.find((i) => i.id === selectedId)
  const selDef = selItem ? STICKER_BY_KIND[selItem.kind] : undefined

  function patchSel(patch: Partial<NonNullable<typeof selItem>>) {
    if (!selItem || !activeRoom) return
    updateRoomItem(cottageId, activeRoom.id, selItem.id, patch)
  }
  function bringFront() {
    if (!selItem || !activeRoom) return
    const maxZ = activeRoom.items.reduce((m, i) => Math.max(m, i.z ?? 0), 0)
    patchSel({ z: maxZ + 1 })
  }
  function removeSel() {
    if (!selItem || !activeRoom) return
    removeRoomItem(cottageId, activeRoom.id, selItem.id)
    setSelectedId(null)
  }

  const trayItems = ROOM_STICKERS.filter((s) => s.category === cat)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-hand text-3xl text-[#3a2e1f]">
            Inside {houseNumber != null ? `cottage ${houseNumber}` : 'your house'}
          </h2>
          <p className="font-serif text-sm text-inksoft">Your dollhouse — paint, fill, and arrange it however you like.</p>
        </div>
        <button
          onClick={() => go('decorate')}
          className="font-serif cursor-pointer rounded-3xl border-2 border-kraftd/60 bg-paper2 px-4 py-2 text-sm text-ink shadow-[0_3px_0_#cdb98c] transition active:translate-y-0.5"
        >
          ← Back to the hill
        </button>
      </div>

      <div className="mt-3 grid gap-6 lg:grid-cols-[3fr_2fr]">
        {/* LEFT — the dollhouse */}
        <div>
          <HouseView
            rooms={rooms}
            activeRoomId={activeRoom?.id ?? ''}
            selectedId={selectedId}
            live={live}
            registerRoomRef={(id, el) => roomRefs.current.set(id, el)}
            onSelectItem={selectItem}
            onRoomTap={(roomId) => {
              setActiveRoomId(roomId)
              setSelectedId(null)
            }}
            onRotateStart={startRotate}
            onResizeStart={startResize}
          />
          <p className="mt-2 text-center font-serif text-xs text-inksoft">
            Tap a piece to pick it up. Drag to move it, pull the corner ⤢ to resize, and spin it with the ↻ knob on top.
          </p>
        </div>

        {/* RIGHT — the controls */}
        <div>
          {/* add / paint toggle */}
          <div className="mb-2 flex gap-2">
            <button onClick={() => setTab('add')} className={pill(tab === 'add')}>Add furniture</button>
            <button onClick={() => setTab('paint')} className={pill(tab === 'paint')}>Walls &amp; floor</button>
          </div>

          {tab === 'add' ? (
            <>
              {/* category tabs */}
              <div className="mb-2 flex flex-wrap gap-1">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => setCat(c.key)}
                    className={[
                      'rounded-lg border-2 px-2.5 py-1 font-serif text-xs transition',
                      cat === c.key ? 'border-berry bg-glow/40 text-ink' : 'border-kraftd/40 bg-paper text-inksoft hover:bg-glow/20',
                    ].join(' ')}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              {/* the sticker grid */}
              <div className="grid max-h-[560px] grid-cols-4 gap-2 overflow-y-auto rounded-xl border-2 border-kraftd/40 bg-paper2/40 p-2 sm:grid-cols-5 xl:grid-cols-6">
                {trayItems.map((def) => {
                  const previewH = Math.round(46 * (def.h / def.w))
                  return (
                    <button
                      key={def.kind}
                      onClick={() => addSticker(def.kind)}
                      title={def.label}
                      className="flex h-[74px] flex-col items-center justify-end rounded-lg border-2 border-kraftd/40 bg-white p-1 transition hover:border-berry hover:bg-glow/20"
                    >
                      {def.render({ color: def.defaultColor, w: 46, h: previewH })}
                    </button>
                  )
                })}
                {trayItems.length === 0 && (
                  <p className="col-span-full py-4 text-center text-sm italic text-inksoft">Loading the art…</p>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="mb-1 font-serif text-sm text-inksoft">Wallpaper for the {activeRoom?.name}</div>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {WALLPAPERS.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => activeRoom && setRoomSurface(cottageId, activeRoom.id, { wallpaperId: w.id })}
                    title={w.label}
                    className={[
                      'h-9 w-9 rounded-md border-2',
                      activeRoom?.wallpaperId === w.id ? 'border-berry' : 'border-white/70',
                    ].join(' ')}
                    style={{ background: w.css }}
                  />
                ))}
              </div>
              <div className="mb-1 font-serif text-sm text-inksoft">Floor for the {activeRoom?.name}</div>
              <div className="flex flex-wrap gap-1.5">
                {FLOORS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => activeRoom && setRoomSurface(cottageId, activeRoom.id, { floorId: f.id })}
                    title={f.label}
                    className={[
                      'h-9 w-9 rounded-md border-2',
                      activeRoom?.floorId === f.id ? 'border-berry' : 'border-white/70',
                    ].join(' ')}
                    style={{ background: f.css }}
                  />
                ))}
              </div>
            </>
          )}

          {/* selected-item editor — size + spin now live on the piece as handles;
              this panel keeps the non-gesture actions */}
          {selItem && selDef && (
            <div className="mt-3 rounded-xl border-2 border-kraftd/40 bg-paper2/50 p-3">
              <div className="mb-2 font-serif text-sm text-inksoft">
                Editing <b className="text-ink">{selDef.label}</b> — drag it to move, pull the corner to resize, spin with the top knob.
              </div>
              {selDef.recolorable && (
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {ROOM_PALETTE.map((hex) => (
                    <button
                      key={hex}
                      onClick={() => patchSel({ color: hex })}
                      className="h-7 w-7 rounded-full border-2 transition hover:scale-110"
                      style={{ background: hex, borderColor: selItem.color === hex ? '#b9543f' : 'rgba(0,0,0,.15)' }}
                    />
                  ))}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2">
                <button onClick={() => patchSel({ flip: !selItem.flip })} className={ctl('px-3 w-auto')}>⇄ flip</button>
                <button onClick={bringFront} className={ctl('px-3 w-auto')}>⤒ front</button>
                <button onClick={removeSel} className="glued ml-auto h-8 rounded-lg border-2 border-berry/60 bg-paper px-3 font-serif text-sm text-berry">🗑 remove</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function pill(active: boolean): string {
  return [
    'flex-1 rounded-xl border-2 px-3 py-2 font-serif text-sm transition',
    active ? 'border-berry bg-glow/40 text-ink' : 'border-kraftd/50 bg-paper2/70 text-inksoft hover:bg-glow/20',
  ].join(' ')
}
function ctl(extra = ''): string {
  return `glued h-8 w-8 rounded-lg border-2 border-kraftd bg-paper font-hand text-lg ${extra}`
}
