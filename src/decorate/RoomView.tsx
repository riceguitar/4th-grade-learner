import React from 'react'
import type { Room, RoomItem } from '@/storage/store'
import { STICKER_BY_KIND, wallpaperCss, floorCss } from '@/decorate/roomArt'

/** Paint order: wall items behind floor items, then by z, then top-to-bottom. */
function paintOrder(items: RoomItem[]): RoomItem[] {
  return [...items].sort((a, b) => {
    if (a.surface !== b.surface) return a.surface === 'wall' ? -1 : 1
    if ((a.z ?? 0) !== (b.z ?? 0)) return (a.z ?? 0) - (b.z ?? 0)
    return a.y - b.y
  })
}

/**
 * RoomView — one dollhouse room: a wallpapered back wall (top ~62%) over a floor
 * band (bottom ~38%), with placed SVG furniture positioned by PERCENT (x,y = the
 * piece's bottom-center, so it "sits" where you drop it). The InteriorScene owns
 * selection + the commit-on-release drag; this just paints.
 */
export function RoomView({
  room,
  active,
  selectedId,
  height,
  dragOverride,
  containerRef,
  onSelectItem,
  onRoomTap,
}: {
  room: Room
  active: boolean
  selectedId: string | null
  height: number
  dragOverride: { id: string; x: number; y: number } | null
  containerRef: (el: HTMLDivElement | null) => void
  onSelectItem: (itemId: string, e: React.PointerEvent) => void
  onRoomTap: () => void
}) {
  return (
    <div
      ref={containerRef}
      onPointerDown={onRoomTap}
      className={['relative w-full touch-none overflow-hidden transition', active ? '' : 'brightness-95'].join(' ')}
      style={{ height, boxShadow: active ? 'inset 0 0 0 3px rgba(185,84,63,.45)' : undefined }}
    >
      {/* wall + floor */}
      <div className="absolute inset-x-0 top-0" style={{ height: '62%', background: wallpaperCss(room.wallpaperId) }} />
      <div className="absolute inset-x-0 bottom-0" style={{ height: '38%', background: floorCss(room.floorId) }} />
      <div className="absolute inset-x-0" style={{ top: '62%', height: 6, background: 'linear-gradient(rgba(0,0,0,.12), transparent)' }} />

      {/* room name */}
      <span className="pointer-events-none absolute left-2 top-1.5 rounded-full bg-white/70 px-2 py-0.5 font-sans text-[10px] uppercase tracking-wide text-inksoft">
        {room.name}
      </span>

      {/* items (bottom-center anchored) */}
      {paintOrder(room.items).map((it) => {
        const def = STICKER_BY_KIND[it.kind]
        if (!def) return null
        const scale = it.scale ?? 1
        const w = def.w * scale
        const h = def.h * scale
        const selected = selectedId === it.id
        const x = dragOverride && dragOverride.id === it.id ? dragOverride.x : it.x
        const y = dragOverride && dragOverride.id === it.id ? dragOverride.y : it.y
        return (
          <div
            key={it.id}
            onPointerDown={(e) => onSelectItem(it.id, e)}
            className="absolute cursor-grab touch-none"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: w,
              height: h,
              transform: `translate(-50%, -100%) rotate(${it.rot ?? 0}deg) scaleX(${it.flip ? -1 : 1})`,
              transformOrigin: 'center',
              outline: selected ? '2.5px dashed #b9543f' : undefined,
              outlineOffset: 3,
              zIndex: selected ? 999 : undefined,
            }}
          >
            {def.render({ color: it.color ?? def.defaultColor, w, h })}
          </div>
        )
      })}
    </div>
  )
}
