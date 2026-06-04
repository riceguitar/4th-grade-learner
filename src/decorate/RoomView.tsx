import React from 'react'
import type { Room, RoomItem } from '@/storage/store'
import { STICKER_BY_KIND, wallpaperCss, floorCss } from '@/decorate/roomArt'

/** A live, in-progress edit of one piece (move / resize / rotate), shown before
 * it's committed on pointer-up. Any field may be absent (only the moving field
 * is set). */
export type ItemLive = { id: string; x?: number; y?: number; scale?: number; rot?: number }

/** Paint order: wall items behind floor items, then by z, then top-to-bottom. */
function paintOrder(items: RoomItem[]): RoomItem[] {
  return [...items].sort((a, b) => {
    if (a.surface !== b.surface) return a.surface === 'wall' ? -1 : 1
    if ((a.z ?? 0) !== (b.z ?? 0)) return (a.z ?? 0) - (b.z ?? 0)
    return a.y - b.y
  })
}

/**
 * RoomView — one room of the open-front dollhouse: a wallpapered back wall (top
 * ~62%) over a floor band (bottom ~38%), dressed with a window or two (and maybe
 * a door), then filled with placed SVG furniture positioned by PERCENT (x,y = the
 * piece's bottom-centre, so it "sits" where you drop it). The selected piece wears
 * on-body handles — a corner to resize and a top knob to spin. The InteriorScene
 * owns the actual drag/resize/rotate gestures; this just paints and reports the
 * pointer-downs that start them.
 */
export function RoomView({
  room,
  active,
  selectedId,
  height,
  live,
  windows,
  door,
  containerRef,
  onSelectItem,
  onRoomTap,
  onRotateStart,
  onResizeStart,
}: {
  room: Room
  active: boolean
  selectedId: string | null
  height: number
  live: ItemLive | null
  /** x-percent positions for decorative windows on the back wall. */
  windows?: number[]
  /** x-percent position for a decorative door on the floor, or null for none. */
  door?: number | null
  containerRef: (el: HTMLDivElement | null) => void
  onSelectItem: (itemId: string, e: React.PointerEvent) => void
  onRoomTap: () => void
  onRotateStart: (itemId: string, e: React.PointerEvent) => void
  onResizeStart: (itemId: string, e: React.PointerEvent) => void
}) {
  return (
    <div
      ref={containerRef}
      onPointerDown={onRoomTap}
      className="relative w-full touch-none overflow-hidden transition"
      style={{ height, boxShadow: active ? 'inset 0 0 0 3px rgba(185,84,63,.55)' : undefined }}
    >
      {/* wall + floor */}
      <div className="absolute inset-x-0 top-0" style={{ height: '62%', background: wallpaperCss(room.wallpaperId) }} />
      <div className="absolute inset-x-0 bottom-0" style={{ height: '38%', background: floorCss(room.floorId) }} />
      <div className="absolute inset-x-0" style={{ top: '62%', height: 6, background: 'linear-gradient(rgba(0,0,0,.12), transparent)' }} />

      {/* decorative windows + door (never intercept furniture pointers) */}
      {(windows ?? []).map((wx, i) => (
        <Window key={`w${i}`} xPct={wx} />
      ))}
      {door != null && <Door xPct={door} />}

      {/* room name */}
      <span className="pointer-events-none absolute left-2 top-1.5 z-10 rounded-full bg-white/70 px-2 py-0.5 font-sans text-[10px] uppercase tracking-wide text-inksoft">
        {room.name}
      </span>

      {/* items (bottom-centre anchored) */}
      {paintOrder(room.items).map((it) => {
        const def = STICKER_BY_KIND[it.kind]
        if (!def) return null
        const lv = live && live.id === it.id ? live : null
        const scale = lv?.scale ?? it.scale ?? 1
        const rot = lv?.rot ?? it.rot ?? 0
        const w = def.w * scale
        const h = def.h * scale
        const selected = selectedId === it.id
        const x = lv?.x ?? it.x
        const y = lv?.y ?? it.y
        return (
          <div
            key={it.id}
            data-item={it.id}
            onPointerDown={(e) => onSelectItem(it.id, e)}
            className="absolute cursor-grab touch-none"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: w,
              height: h,
              transform: `translate(-50%, -100%) rotate(${rot}deg) scaleX(${it.flip ? -1 : 1})`,
              transformOrigin: 'center',
              zIndex: selected ? 999 : undefined,
            }}
          >
            {/* selection ring (doesn't eat clicks) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ outline: selected ? '2.5px dashed #b9543f' : undefined, outlineOffset: 3 }}
            />
            {def.render({ color: it.color ?? def.defaultColor, w, h })}

            {selected && (
              <>
                {/* stalk + rotate knob, above the piece */}
                <span
                  className="pointer-events-none absolute left-1/2"
                  style={{ top: -13, width: 2, height: 13, background: '#b9543f', transform: 'translateX(-50%)' }}
                />
                <button
                  type="button"
                  aria-label="Spin"
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    onRotateStart(it.id, e)
                  }}
                  className="absolute left-1/2 grid h-[22px] w-[22px] place-items-center rounded-full border-2 border-berry bg-white font-sans text-[13px] leading-none text-berry shadow-[0_2px_4px_rgba(0,0,0,.25)]"
                  style={{ top: -32, transform: 'translateX(-50%)', cursor: 'grab', touchAction: 'none' }}
                >
                  ↻
                </button>
                {/* corner resize handle */}
                <button
                  type="button"
                  aria-label="Resize"
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    onResizeStart(it.id, e)
                  }}
                  className="absolute grid h-[20px] w-[20px] place-items-center rounded-md border-2 border-berry bg-white font-sans text-[12px] leading-none text-berry shadow-[0_2px_4px_rgba(0,0,0,.25)]"
                  style={{ right: -11, bottom: -11, cursor: 'nwse-resize', touchAction: 'none' }}
                >
                  ⤢
                </button>
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** A framed back-wall window — white frame, daylight pane, muntin cross, valance.
 * Decorative only (pointer-events: none) so furniture can sit in front of it. */
function Window({ xPct }: { xPct: number }) {
  return (
    <div
      className="pointer-events-none absolute"
      style={{ left: `${xPct}%`, top: '13%', width: '22%', height: '30%', transform: 'translateX(-50%)' }}
    >
      <div className="absolute inset-0 rounded-sm bg-white shadow-[0_1px_3px_rgba(0,0,0,.2)]" />
      <div className="absolute" style={{ inset: 4, background: 'linear-gradient(#cfe9ff, #9cc8f5)' }} />
      {/* muntins */}
      <div className="absolute" style={{ left: '50%', top: 4, bottom: 4, width: 3, background: '#fff', transform: 'translateX(-50%)' }} />
      <div className="absolute" style={{ top: '50%', left: 4, right: 4, height: 3, background: '#fff', transform: 'translateY(-50%)' }} />
      {/* valance */}
      <div className="absolute -top-1.5 -left-1 -right-1 h-2 rounded-sm" style={{ background: '#e8806b' }} />
    </div>
  )
}

/** A simple wooden door standing on the floor — decorative only. */
function Door({ xPct }: { xPct: number }) {
  return (
    <div
      className="pointer-events-none absolute bottom-0"
      style={{ left: `${xPct}%`, width: '15%', height: '40%', transform: 'translateX(-50%)' }}
    >
      <div className="absolute inset-0 rounded-t-lg" style={{ background: '#caa06a', boxShadow: 'inset 0 0 0 3px rgba(0,0,0,.12)' }} />
      <div className="absolute rounded-full" style={{ width: 6, height: 6, background: '#5a4632', right: '20%', top: '48%' }} />
    </div>
  )
}
