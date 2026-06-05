import React from 'react'
import type { DecorItem, Placement } from '@/storage/store'
import { THEMES, Sticker, CottageArt, STICKER_BY_KIND, COTTAGE_BASE } from '@/decorate/stickers'
import { Airplane } from '@/decorate/Airplane'
import { Gorilla } from '@/decorate/Gorilla'

/** Keep a placed thing comfortably inside the canvas (also tames legacy coords). */
function clampPct(v: number): number {
  return Math.max(2, Math.min(98, v))
}

const SEL_RING: React.CSSProperties = {
  outline: '2.5px dashed #b9543f',
  outlineOffset: 4,
  borderRadius: 8,
}

// A small, fixed star scatter for night/dusk skies (stable across renders).
const STARS = Array.from({ length: 34 }, (_, i) => {
  const r = (n: number) => ((i * 9301 + n * 49297) % 233280) / 233280
  return { left: `${r(1) * 100}%`, top: `${r(2) * 55}%`, size: r(3) * 2 + 1, op: r(4) * 0.6 + 0.4 }
})

/**
 * WorldView — renders Alana's world: a themed sky, a continuous rolling ground
 * (no dead gaps), her placed cottages, and her decorations. Used read-only on the
 * village map, and interactively in the decorate scene (pass the interaction props).
 */
export function WorldView({
  placements,
  items,
  theme,
  height = 440,
  interactive = false,
  selectedId,
  canvasRef,
  onCanvasPointerDown,
  onElementPointerDown,
  showAirplane = false,
  showGorilla = false,
}: {
  placements: Placement[]
  items: DecorItem[]
  theme: string
  height?: number
  interactive?: boolean
  selectedId?: string | null
  canvasRef?: React.RefObject<HTMLDivElement>
  onCanvasPointerDown?: (e: React.PointerEvent) => void
  onElementPointerDown?: (id: string, type: 'cottage' | 'item', e: React.PointerEvent) => void
  /** Earned reward critters (Weeks 2 & 3) — drawn over the world when unlocked. */
  showAirplane?: boolean
  showGorilla?: boolean
}) {
  const t = THEMES[theme] ?? THEMES.dusk

  return (
    <div
      ref={canvasRef}
      onPointerDown={onCanvasPointerDown}
      className="relative overflow-hidden rounded-xl"
      style={{ height, background: t.sky, boxShadow: 'inset 0 0 50px rgba(0,0,0,.22)', touchAction: 'none', cursor: interactive ? 'crosshair' : 'default' }}
    >
      {/* stars */}
      {t.stars &&
        STARS.map((s, i) => (
          <span key={i} className="absolute rounded-full" style={{ left: s.left, top: s.top, width: s.size, height: s.size, opacity: s.op, background: '#ffe7a3', boxShadow: '0 0 6px #ffe7a3' }} />
        ))}

      {/* sun / moon */}
      <div
        className="absolute"
        style={{
          top: 22, right: 44, width: 52, height: 52, borderRadius: '50%',
          background: t.orb === 'moon' ? '#f3f0d8' : '#ffd66e',
          boxShadow: t.orb === 'moon' ? '0 0 26px 8px rgba(243,240,216,.4)' : '0 0 30px 10px rgba(255,214,110,.5)',
        }}
      />

      {/* continuous rolling ground (no gaps) */}
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full" style={{ height: '46%' }} aria-hidden>
        <path d="M0,12 C15,4 28,15 45,9 C62,3 78,14 100,7 L100,30 L0,30 Z" fill={t.grass} />
        <path d="M0,19 C20,13 40,22 60,16 C80,10 96,19 100,16 L100,30 L0,30 Z" fill={t.grassDark} opacity={0.65} />
      </svg>

      {/* decorations (placed earlier sit behind, later in front) */}
      {items.map((it) => {
        const def = STICKER_BY_KIND[it.kind]
        const size = (def?.base ?? 40) * (it.scale ?? 1)
        return (
          <div
            key={it.id}
            onPointerDown={interactive ? (e) => onElementPointerDown?.(it.id, 'item', e) : undefined}
            style={{ position: 'absolute', left: `${clampPct(it.x)}%`, top: `${clampPct(it.y)}%`, transform: `translate(-50%,-100%) rotate(${it.rot ?? 0}deg)`, cursor: interactive ? 'grab' : 'default', touchAction: 'none' }}
          >
            <div style={selectedId === it.id ? SEL_RING : undefined}>
              <Sticker kind={it.kind} color={it.color} size={size} />
            </div>
          </div>
        )
      })}

      {/* cottages */}
      {placements.map((p) => (
        <div
          key={p.cottageId}
          onPointerDown={interactive ? (e) => onElementPointerDown?.(p.cottageId, 'cottage', e) : undefined}
          style={{ position: 'absolute', left: `${clampPct(p.x)}%`, top: `${clampPct(p.y)}%`, transform: 'translate(-50%,-100%)', cursor: interactive ? 'grab' : 'default', touchAction: 'none' }}
        >
          <div style={selectedId === p.cottageId ? SEL_RING : undefined}>
            <CottageArt
              colors={{ door: p.doorColor, roof: p.roofColor ?? '#7a9bb5', wall: p.wallColor ?? '#d9b88a' }}
              number={p.number}
              size={COTTAGE_BASE * (p.scale ?? 1)}
            />
          </div>
        </div>
      ))}

      {/* earned reward critters */}
      {showAirplane && <Airplane />}
      {showGorilla && <Gorilla />}
    </div>
  )
}
