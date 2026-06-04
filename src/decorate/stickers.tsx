import type { CSSProperties, ReactElement } from 'react'

/**
 * The decorate kit: scene themes, a rich color palette, a tray of placeable
 * stickers (recolorable paper-collage art + lively emoji), and a fully
 * customizable cottage. This is the "materials" for Alana's sacred free zone —
 * deliberately generous, because the decorating IS the reward.
 */

// ---- Scene themes (sky + grass) ----
export interface Theme {
  label: string
  emoji: string
  sky: string
  grass: string
  grassDark: string
  orb: 'sun' | 'moon'
  stars: boolean
}
export const THEMES: Record<string, Theme> = {
  day: {
    label: 'Day',
    emoji: '☀️',
    sky: 'linear-gradient(#aee0f5 0%, #cfeef8 55%, #eaf7e2 100%)',
    grass: '#74c25c',
    grassDark: '#5fae4c',
    orb: 'sun',
    stars: false,
  },
  dusk: {
    label: 'Dusk',
    emoji: '🌆',
    sky: 'linear-gradient(#2b2f5e 0%, #5b6aa8 58%, #c98fb0 100%)',
    grass: '#5f9e5a',
    grassDark: '#4d8c4a',
    orb: 'sun',
    stars: true,
  },
  night: {
    label: 'Night',
    emoji: '🌙',
    sky: 'linear-gradient(#141831 0%, #222a55 58%, #3c4a86 100%)',
    grass: '#3f7a47',
    grassDark: '#33663b',
    orb: 'moon',
    stars: true,
  },
}

// ---- A generous construction-paper palette ----
export const PALETTE: string[] = [
  '#d64550', '#e8806b', '#f2a6a0', '#c23b6b',
  '#e0892f', '#f0b429', '#f5d76e', '#fff3c4',
  '#4d8c4a', '#6fbf5a', '#a7d98a', '#2f7d5b',
  '#3a7ca5', '#5aa6c4', '#9bd3e0', '#2c4a86',
  '#7e5a86', '#9b6fb0', '#c98fb0', '#e7b3d2',
  '#7d5a3a', '#c4a06d', '#fbf3e2', '#ffffff',
  '#4a3b2a', '#3a3a3a',
]

const glued: CSSProperties = { filter: 'drop-shadow(1px 2px 0 rgba(0,0,0,.18))' }
const box = (s: number): CSSProperties => ({ position: 'relative', width: s, height: s, ...glued })

// ---- Sticker registry ----
export interface StickerDef {
  kind: string
  label: string
  recolorable: boolean
  defaultColor?: string
  base: number // base width in px at scale 1
  render: (color: string, size: number) => ReactElement
}

function emojiSticker(kind: string, label: string, emoji: string, base = 40): StickerDef {
  return {
    kind,
    label,
    recolorable: false,
    base,
    render: (_c, s) => (
      <span style={{ fontSize: s, lineHeight: 1, ...glued }} role="img" aria-label={label}>
        {emoji}
      </span>
    ),
  }
}

const CSS_STICKERS: StickerDef[] = [
  {
    kind: 'tree', label: 'Tree', recolorable: true, defaultColor: '#4d8c4a', base: 52,
    render: (c, s) => (
      <div style={box(s)}>
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: s * 0.16, height: s * 0.42, background: '#7d5a3a', borderRadius: 2 }} />
        <div style={{ position: 'absolute', bottom: s * 0.32, left: '50%', transform: 'translateX(-50%)', width: s * 0.78, height: s * 0.78, background: c, borderRadius: '50%' }} />
      </div>
    ),
  },
  {
    kind: 'pine', label: 'Pine', recolorable: true, defaultColor: '#2f7d5b', base: 50,
    render: (c, s) => (
      <div style={box(s)}>
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: s * 0.14, height: s * 0.2, background: '#7d5a3a' }} />
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: 'absolute', bottom: s * (0.16 + i * 0.22), left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: `${s * (0.42 - i * 0.1)}px solid transparent`, borderRight: `${s * (0.42 - i * 0.1)}px solid transparent`, borderBottom: `${s * 0.3}px solid ${c}` }} />
        ))}
      </div>
    ),
  },
  {
    kind: 'bush', label: 'Bush', recolorable: true, defaultColor: '#5f9e5a', base: 46,
    render: (c, s) => (
      <div style={box(s)}>
        {[[0.0, 0.42], [0.28, 0.5], [0.56, 0.42]].map(([l, d], i) => (
          <div key={i} style={{ position: 'absolute', bottom: 0, left: `${l * 100}%`, width: s * d, height: s * d, background: c, borderRadius: '50%' }} />
        ))}
      </div>
    ),
  },
  {
    kind: 'flower', label: 'Flower', recolorable: true, defaultColor: '#d64550', base: 34,
    render: (c, s) => (
      <div style={box(s)}>
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: s * 0.08, height: s * 0.55, background: '#4d8c4a' }} />
        {[0, 72, 144, 216, 288].map((a) => (
          <div key={a} style={{ position: 'absolute', bottom: s * 0.5, left: '50%', width: s * 0.3, height: s * 0.3, background: c, borderRadius: '50%', transform: `translate(-50%,0) rotate(${a}deg) translateY(-${s * 0.2}px)` }} />
        ))}
        <div style={{ position: 'absolute', bottom: s * 0.61, left: '50%', transform: 'translate(-50%,50%)', width: s * 0.22, height: s * 0.22, background: '#f5d76e', borderRadius: '50%' }} />
      </div>
    ),
  },
  {
    kind: 'tulip', label: 'Tulip', recolorable: true, defaultColor: '#c23b6b', base: 34,
    render: (c, s) => (
      <div style={box(s)}>
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: s * 0.08, height: s * 0.6, background: '#4d8c4a' }} />
        <div style={{ position: 'absolute', bottom: s * 0.5, left: '50%', transform: 'translateX(-50%)', width: s * 0.42, height: s * 0.46, background: c, borderRadius: '40% 40% 50% 50% / 60% 60% 40% 40%' }} />
      </div>
    ),
  },
  {
    kind: 'lantern', label: 'Lantern', recolorable: true, defaultColor: '#ffd66e', base: 30,
    render: (c, s) => (
      <div style={box(s)}>
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: s * 0.12, height: s * 0.5, background: '#7d5a3a' }} />
        <div style={{ position: 'absolute', bottom: s * 0.42, left: '50%', transform: 'translateX(-50%)', width: s * 0.55, height: s * 0.55, background: c, borderRadius: '40% 40% 45% 45%', border: '2px solid #e3a93f', boxShadow: `0 0 ${s * 0.5}px ${s * 0.18}px ${c}88` }} />
      </div>
    ),
  },
  {
    kind: 'fence', label: 'Fence', recolorable: true, defaultColor: '#c4a06d', base: 54,
    render: (c, s) => (
      <div style={box(s)}>
        {[0.1, 0.4, 0.7].map((l) => (
          <div key={l} style={{ position: 'absolute', bottom: 0, left: `${l * 100}%`, width: s * 0.12, height: s * 0.5, background: c, borderRadius: '3px 3px 0 0' }} />
        ))}
        <div style={{ position: 'absolute', bottom: s * 0.3, left: s * 0.08, width: s * 0.78, height: s * 0.1, background: c }} />
      </div>
    ),
  },
  {
    kind: 'stone', label: 'Path stone', recolorable: true, defaultColor: '#c4a06d', base: 36,
    render: (c, s) => <div style={box(s * 0.6)}><div style={{ position: 'absolute', bottom: 0, width: s * 0.6, height: s * 0.32, background: c, borderRadius: '50%' }} /></div>,
  },
  {
    kind: 'pond', label: 'Pond', recolorable: true, defaultColor: '#5aa6c4', base: 64,
    render: (c, s) => (
      <div style={box(s * 0.5)}>
        <div style={{ position: 'absolute', bottom: 0, width: s, height: s * 0.42, background: c, borderRadius: '50%', opacity: 0.92 }} />
        <div style={{ position: 'absolute', bottom: s * 0.16, left: s * 0.18, width: s * 0.4, height: s * 0.07, background: '#ffffff', opacity: 0.5, borderRadius: '50%' }} />
      </div>
    ),
  },
  {
    kind: 'star', label: 'Star', recolorable: true, defaultColor: '#f5d76e', base: 30,
    render: (c, s) => (
      <div style={box(s)}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: s, height: s, background: c, clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }} />
      </div>
    ),
  },
  {
    kind: 'cloud', label: 'Cloud', recolorable: true, defaultColor: '#ffffff', base: 56,
    render: (c, s) => (
      <div style={box(s * 0.6)}>
        {[[0, 0.34, 0.34], [0.22, 0.18, 0.46], [0.5, 0.3, 0.34]].map(([l, b, d], i) => (
          <div key={i} style={{ position: 'absolute', bottom: (b as number) * s, left: (l as number) * s, width: (d as number) * s, height: (d as number) * s, background: c, borderRadius: '50%' }} />
        ))}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: s * 0.8, height: s * 0.2, background: c, borderRadius: 20 }} />
      </div>
    ),
  },
  {
    kind: 'mushroom', label: 'Mushroom', recolorable: true, defaultColor: '#d64550', base: 30,
    render: (c, s) => (
      <div style={box(s)}>
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: s * 0.3, height: s * 0.45, background: '#fff3c4', borderRadius: '0 0 40% 40%' }} />
        <div style={{ position: 'absolute', bottom: s * 0.38, left: '50%', transform: 'translateX(-50%)', width: s * 0.7, height: s * 0.4, background: c, borderRadius: '50% 50% 40% 40% / 90% 90% 10% 10%' }} />
        <div style={{ position: 'absolute', bottom: s * 0.55, left: s * 0.3, width: s * 0.12, height: s * 0.12, background: '#fff', borderRadius: '50%' }} />
      </div>
    ),
  },
  {
    kind: 'heart', label: 'Heart', recolorable: true, defaultColor: '#d64550', base: 30,
    render: (c, s) => (
      <div style={box(s)}>
        <div style={{ position: 'absolute', top: '46%', left: '50%', transform: 'translate(-50%,-50%) rotate(0deg)', width: s * 0.8, height: s * 0.8, background: c, clipPath: "path('M12,21 C12,21 2,13.5 2,7.5 C2,4 5,2 7.5,3.5 C9,4.4 12,7 12,7 C12,7 15,4.4 16.5,3.5 C19,2 22,4 22,7.5 C22,13.5 12,21 12,21 Z')", WebkitClipPath: "path('M12,21 C12,21 2,13.5 2,7.5 C2,4 5,2 7.5,3.5 C9,4.4 12,7 12,7 C12,7 15,4.4 16.5,3.5 C19,2 22,4 22,7.5 C22,13.5 12,21 12,21 Z')", transformOrigin: 'center', scale: String(s / 24) }} />
      </div>
    ),
  },
  {
    kind: 'flag', label: 'Banner', recolorable: true, defaultColor: '#b9543f', base: 40,
    render: (c, s) => (
      <div style={box(s)}>
        <div style={{ position: 'absolute', bottom: 0, left: s * 0.2, width: s * 0.08, height: s * 0.9, background: '#7d5a3a' }} />
        <div style={{ position: 'absolute', top: s * 0.06, left: s * 0.28, width: 0, height: 0, borderTop: `${s * 0.18}px solid transparent`, borderBottom: `${s * 0.18}px solid transparent`, borderLeft: `${s * 0.5}px solid ${c}` }} />
      </div>
    ),
  },
]

const EMOJI_STICKERS: StickerDef[] = [
  emojiSticker('cat', 'Cat', '🐈'),
  emojiSticker('dog', 'Dog', '🐕'),
  emojiSticker('sheep', 'Sheep', '🐑'),
  emojiSticker('rabbit', 'Rabbit', '🐰'),
  emojiSticker('bird', 'Bird', '🐦', 34),
  emojiSticker('butterfly', 'Butterfly', '🦋', 34),
  emojiSticker('bee', 'Bee', '🐝', 30),
  emojiSticker('ladybug', 'Ladybug', '🐞', 28),
  emojiSticker('snail', 'Snail', '🐌', 32),
  emojiSticker('hedgehog', 'Hedgehog', '🦔', 34),
  emojiSticker('duck', 'Duck', '🦆', 34),
  emojiSticker('turtle', 'Turtle', '🐢', 34),
  emojiSticker('fox', 'Fox', '🦊', 34),
  emojiSticker('rainbow', 'Rainbow', '🌈', 48),
  emojiSticker('fountain', 'Fountain', '⛲', 46),
  emojiSticker('potplant', 'Potted plant', '🪴', 38),
  emojiSticker('sunflower', 'Sunflower', '🌻', 36),
  emojiSticker('blossom', 'Blossom', '🌸', 32),
]

export const STICKERS: StickerDef[] = [...CSS_STICKERS, ...EMOJI_STICKERS]
export const STICKER_BY_KIND: Record<string, StickerDef> = Object.fromEntries(STICKERS.map((s) => [s.kind, s]))

/** Render a sticker by kind at a pixel size + color. */
export function Sticker({ kind, color, size }: { kind: string; color?: string; size: number }) {
  const def = STICKER_BY_KIND[kind]
  if (!def) return null
  return def.render(color ?? def.defaultColor ?? '#5f9e5a', size)
}

// ---- The cottage (fully customizable: door, roof, walls) ----
export interface CottageColors {
  door: string
  roof: string
  wall: string
}
export const COTTAGE_BASE = 58

export function CottageArt({
  colors,
  number,
  size = COTTAGE_BASE,
  lit = true,
}: {
  colors: CottageColors
  number?: number | string
  size?: number
  lit?: boolean
}) {
  const w = size
  const h = size * 0.66
  return (
    <div style={{ position: 'relative', width: w, height: h, background: colors.wall, borderRadius: 3, ...glued }}>
      {/* roof */}
      <div
        style={{
          position: 'absolute', top: -h * 0.48, left: -w * 0.08, width: 0, height: 0,
          borderLeft: `${w * 0.58}px solid transparent`, borderRight: `${w * 0.58}px solid transparent`,
          borderBottom: `${h * 0.52}px solid ${colors.roof}`,
        }}
      />
      {/* door + number */}
      <div
        className="flex items-start justify-center"
        style={{ position: 'absolute', bottom: 0, left: '34%', width: w * 0.3, height: h * 0.55, background: colors.door, borderRadius: '2px 2px 0 0', color: '#ffe', fontSize: Math.max(7, w * 0.12), paddingTop: 1 }}
      >
        {number}
      </div>
      {/* window */}
      {lit && (
        <div style={{ position: 'absolute', top: h * 0.2, right: w * 0.14, width: w * 0.2, height: w * 0.18, background: '#ffd66e', boxShadow: '0 0 12px 4px rgba(255,214,110,.7)' }} />
      )}
    </div>
  )
}
