import React, { useEffect, useState } from 'react'
import type { Room } from '@/storage/store'
import { RoomView, type ItemLive } from '@/decorate/RoomView'

/** Each room cell is this tall on a roomy screen; shorter on a narrow (portrait
 * phone) one so the whole 2×2 house fits with less scrolling. */
function useRoomHeight(): number {
  const [narrow, setNarrow] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(max-width: 640px)').matches : false,
  )
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(max-width: 640px)')
    const on = () => setNarrow(mq.matches)
    on()
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return narrow ? 158 : 224
}

/** Decorative window placements per room slot (x-percent on the back wall),
 * alternated left/right so they don't hide behind centred furniture. */
function windowsFor(slot: number): number[] {
  return slot % 2 === 0 ? [72] : [28]
}
/** A single front door on the ground-floor-left room (slot 2 in a 2×2). */
function doorFor(slot: number): number | null {
  return slot === 2 ? 22 : null
}

/**
 * HouseView — the open-front dollhouse, drawn like a real house instead of a
 * stack of boxes: a pitched red roof with a round attic window, the four rooms
 * arranged as a 2×2 grid framed by interior walls (the brown grid gaps) and a
 * timber border, then a white picket fence on a strip of grass. The rooms render
 * exactly as before — same wallpaper, floors, and SVG furniture — just seated
 * inside a house silhouette. All gesture wiring is owned by InteriorScene and
 * passed straight through.
 */
export function HouseView({
  rooms,
  activeRoomId,
  selectedId,
  live,
  registerRoomRef,
  onSelectItem,
  onRoomTap,
  onRotateStart,
  onResizeStart,
}: {
  rooms: Room[]
  activeRoomId: string
  selectedId: string | null
  live: ItemLive | null
  registerRoomRef: (roomId: string, el: HTMLDivElement | null) => void
  onSelectItem: (itemId: string, roomId: string, e: React.PointerEvent) => void
  onRoomTap: (roomId: string) => void
  onRotateStart: (itemId: string, roomId: string, e: React.PointerEvent) => void
  onResizeStart: (itemId: string, roomId: string, e: React.PointerEvent) => void
}) {
  const roomH = useRoomHeight()
  return (
    <div className="mx-auto w-full max-w-[920px]">
      {/* sky backdrop the house sits against */}
      <div className="relative rounded-2xl px-3 pt-2 shadow-[0_14px_34px_rgba(0,0,0,.28)]" style={{ background: 'linear-gradient(#bfe3ff, #dcefff)' }}>
        {/* roof */}
        <div className="relative">
          <svg viewBox="0 0 100 16" preserveAspectRatio="none" className="block w-full" style={{ height: 88 }} aria-hidden>
            <polygon points="0,16 50,0 100,16" fill="#d9603f" />
            <polygon points="0,16 50,0 50,2.2 7,16" fill="#000" opacity="0.08" />
            <polyline points="0,16 50,0 100,16" fill="none" stroke="#b34a2c" strokeWidth="0.7" />
            <rect x="0" y="15" width="100" height="2.4" fill="#c9542f" />
          </svg>
          {/* round attic window, kept circular with HTML overlay */}
          <div
            className="absolute left-1/2 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border-4 border-white shadow-[0_2px_4px_rgba(0,0,0,.25)]"
            style={{ top: 36, background: 'linear-gradient(#cfe9ff, #9cc8f5)' }}
          >
            <div className="absolute left-1/2 top-1 bottom-1 w-[2px] -translate-x-1/2 bg-white/85" />
            <div className="absolute top-1/2 left-1 right-1 h-[2px] -translate-y-1/2 bg-white/85" />
          </div>
        </div>

        {/* house body — the brown background shows through the grid gaps as the
            interior walls + the floor beam between the two stories */}
        <div className="overflow-hidden rounded-md border-[6px] border-[#b07a4e]">
          <div className="grid grid-cols-2 gap-[5px] bg-[#b07a4e]">
            {rooms.map((r, slot) => (
              <RoomView
                key={r.id}
                room={r}
                active={r.id === activeRoomId}
                selectedId={selectedId}
                height={roomH}
                live={live}
                windows={windowsFor(slot)}
                door={doorFor(slot)}
                containerRef={(el) => registerRoomRef(r.id, el)}
                onSelectItem={(id, e) => onSelectItem(id, r.id, e)}
                onRoomTap={() => onRoomTap(r.id)}
                onRotateStart={(id, e) => onRotateStart(id, r.id, e)}
                onResizeStart={(id, e) => onResizeStart(id, r.id, e)}
              />
            ))}
          </div>
        </div>

        {/* grass + picket fence */}
        <div className="relative h-12 overflow-hidden rounded-b-md" style={{ background: 'linear-gradient(#8fce72, #6fb85a)' }}>
          <Fence />
        </div>
      </div>
    </div>
  )
}

/** A row of white pickets on two rails along the grass strip. */
function Fence() {
  const pickets = Array.from({ length: 28 }, (_, i) => i)
  return (
    <div className="pointer-events-none absolute inset-x-1 top-1">
      <div className="flex justify-between">
        {pickets.map((i) => (
          <div key={i} className="w-[7px] rounded-t-sm bg-white/95 shadow-[0_1px_1px_rgba(0,0,0,.12)]" style={{ height: 26 }} />
        ))}
      </div>
      <div className="absolute left-0 right-0 top-2 h-1.5 bg-white/90" />
      <div className="absolute left-0 right-0 top-5 h-1.5 bg-white/90" />
    </div>
  )
}
