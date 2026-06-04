import { useEffect, useRef, useState } from 'react'
import { useScene } from '@/state/sceneStore'
import { useWorld } from '@/state/worldStore'
import { useWisp } from '@/state/wispStore'
import { RoomView } from '@/decorate/RoomView'
import { ROOM_STICKERS, STICKER_BY_KIND, WALLPAPERS, FLOORS } from '@/decorate/roomArt'
import { CATEGORIES, ROOM_PALETTE, type RoomCategory } from '@/decorate/roomKit'

const ROOM_H = 190

function clampPct(v: number): number {
  return Math.max(2, Math.min(98, v))
}
function clampScale(v: number): number {
  return Math.max(0.4, Math.min(3, Math.round(v * 20) / 20))
}

/**
 * InteriorScene — "step inside & decorate." An open-front dollhouse: the house's
 * stacked rooms, each paintable (wallpaper + floor) and fillable with recolorable
 * SVG furniture she drags around. No score, no fail — her dollhouse.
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

  // room container refs (for percent math during drag)
  const roomRefs = useRef<Map<string, HTMLDivElement | null>>(new Map())
  const dragRef = useRef<{ id: string; roomId: string } | null>(null)
  const dragPosRef = useRef<{ x: number; y: number } | null>(null)
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null)

  // commit-on-release drag: move updates a local override (cheap), pointer-up persists once.
  useEffect(() => {
    function move(e: PointerEvent) {
      const d = dragRef.current
      if (!d) return
      const roomEl = roomRefs.current.get(d.roomId)
      if (!roomEl) return
      const r = roomEl.getBoundingClientRect()
      const x = clampPct(((e.clientX - r.left) / r.width) * 100)
      const y = clampPct(((e.clientY - r.top) / r.height) * 100)
      dragPosRef.current = { x, y }
      setDrag({ id: d.id, x, y })
    }
    function up() {
      const d = dragRef.current
      const p = dragPosRef.current
      if (d && p) updateRoomItem(cottageId, d.roomId, d.id, { x: p.x, y: p.y })
      dragRef.current = null
      dragPosRef.current = null
      setDrag(null)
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
    dragRef.current = { id: itemId, roomId }
    dragPosRef.current = null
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

      {/* room tabs */}
      <div className="mt-2 flex flex-wrap gap-2">
        {rooms.map((r) => (
          <button
            key={r.id}
            onClick={() => {
              setActiveRoomId(r.id)
              setSelectedId(null)
            }}
            className={[
              'rounded-full border-2 px-3 py-1 font-serif text-sm transition',
              r.id === activeRoom?.id ? 'border-berry bg-glow/40 text-ink' : 'border-kraftd/50 bg-paper2/70 text-inksoft hover:bg-glow/20',
            ].join(' ')}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-6 lg:grid-cols-[3fr_2fr]">
        {/* LEFT — the dollhouse */}
        <div>
          <div className="mx-auto w-full max-w-[760px] rounded-xl bg-[#cfe0f0] p-2 shadow-[0_12px_30px_rgba(0,0,0,.25)]">
            {/* roof — SVG so it scales to the dollhouse width */}
            <svg viewBox="0 0 100 13" preserveAspectRatio="none" className="block w-full" style={{ height: 48 }} aria-hidden>
              <polygon points="1,13 50,1 99,13" fill="#e8806b" />
            </svg>
            <div className="overflow-hidden rounded-md border-[5px] border-[#c98a5e]">
              {rooms.map((r) => (
                <RoomView
                  key={r.id}
                  room={r}
                  active={r.id === activeRoom?.id}
                  selectedId={selectedId}
                  height={ROOM_H}
                  dragOverride={drag}
                  containerRef={(el) => roomRefs.current.set(r.id, el)}
                  onSelectItem={(id, e) => selectItem(id, r.id, e)}
                  onRoomTap={() => {
                    setActiveRoomId(r.id)
                    setSelectedId(null)
                  }}
                />
              ))}
            </div>
          </div>
          <p className="mt-2 text-center font-serif text-xs text-inksoft">
            Tap a room to choose it, then add furniture. Drag any piece to move it.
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

          {/* selected-item editor */}
          {selItem && selDef && (
            <div className="mt-3 rounded-xl border-2 border-kraftd/40 bg-paper2/50 p-3">
              <div className="mb-2 font-serif text-sm text-inksoft">
                Editing <b className="text-ink">{selDef.label}</b>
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
                <span className="font-serif text-sm text-inksoft">Size</span>
                <button onClick={() => patchSel({ scale: clampScale((selItem.scale ?? 1) - 0.15) })} className={ctl()}>−</button>
                <button onClick={() => patchSel({ scale: clampScale((selItem.scale ?? 1) + 0.15) })} className={ctl()}>+</button>
                <button onClick={() => patchSel({ rot: ((selItem.rot ?? 0) + 15) % 360 })} className={ctl('px-3 w-auto')}>↻ turn</button>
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
