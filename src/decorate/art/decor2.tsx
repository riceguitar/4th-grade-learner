import type { RoomStickerDef, RoomStickerProps } from '@/decorate/roomKit'

/**
 * DECOR2 — a SECOND, extra-cozy set of Bluey-inspired flat-vector decor for a
 * snug, fairy-tale 10-year-old's dollhouse: a pile of pillows, a knit pouf, a
 * leaning floor mirror, a record player, a globe, a terrarium jar, a candle
 * trio, a woven wall hanging, a paper garland, a tassel pillow, a treasure box,
 * a dream-catcher, a fairy-lights jar and stacked hat boxes — plus a couple of
 * sweet extras. Pastel, rounded, friendly.
 *
 * House conventions (shared with decor.tsx):
 *  - ONE flat fill per shape (p.color for the recolorable hero body); a darker
 *    shade for depth and a ~2-3px darker-shade outline for gentle definition.
 *  - Fixed warm accents (wood, brass, foliage, glass) in cheerful fixed hues.
 *  - Generous corner radii everywhere; bottom-anchored so floor pieces "sit".
 *  - Every `kind` ends in '-b' so it never clashes with the first decor set.
 */

/** Darken a hex color toward black by `amt` (0..1) — used for outlines/shading. */
function shade(hex: string, amt: number): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h.split('').map((c) => c + c).join('')
      : h.padEnd(6, '0').slice(0, 6)
  const r = Math.round(parseInt(n.slice(0, 2), 16) * (1 - amt))
  const g = Math.round(parseInt(n.slice(2, 4), 16) * (1 - amt))
  const b = Math.round(parseInt(n.slice(4, 6), 16) * (1 - amt))
  const to = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}
/** Lighten a hex color toward white by `amt` (0..1) — used for soft highlights. */
function tint(hex: string, amt: number): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h.split('').map((c) => c + c).join('')
      : h.padEnd(6, '0').slice(0, 6)
  const ch = (i: number) => parseInt(n.slice(i, i + 2), 16)
  const r = Math.round(ch(0) + (255 - ch(0)) * amt)
  const g = Math.round(ch(2) + (255 - ch(2)) * amt)
  const b = Math.round(ch(4) + (255 - ch(4)) * amt)
  const to = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

// Fixed warm accents shared across the set so the family feels cohesive.
const WOOD = '#c98a5e'
const WOOD_DK = '#9a6843'
const BRASS = '#f0b429'
const BRASS_DK = '#cf941a'
const GLASS = '#cfeaf2'
const GLASS_DK = '#9cc8d6'
const LEAF = '#86c06a'
const LEAF_DK = '#5e9148'
const FLAME = '#ffc24a'
const FLAME_DK = '#f0892a'
const ROSE = '#e7a6c4'
const ROSE_DK = '#c97fa6'
const CREAM = '#fff3e0'

export const DECOR2: RoomStickerDef[] = [
  // ── 1. Pile of pillows (three squishy stacked cushions) ──
  {
    kind: 'decor-pillow-pile-b',
    label: 'Pillow Pile',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 104,
    h: 84,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = tint(p.color, 0.22)
      const c2 = ROSE
      const c2o = ROSE_DK
      const c3 = '#f5d76e'
      const c3o = shade(c3, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 84">
          {/* squish shadow */}
          <ellipse cx="52" cy="76" rx="46" ry="7" fill={o} opacity="0.18" />
          {/* bottom pillow (gold) lying flat */}
          <path d="M8 56 Q6 44 22 42 Q52 38 82 42 Q98 44 96 56 Q98 70 82 73 Q52 77 22 73 Q6 70 8 56 Z" fill={c3} stroke={c3o} strokeWidth="2.6" />
          <path d="M20 48 Q52 44 84 48" fill="none" stroke={c3o} strokeWidth="1.6" strokeDasharray="3 4" opacity="0.6" />
          {/* middle pillow (rose) */}
          <path d="M16 40 Q14 28 30 26 Q52 22 74 26 Q90 28 88 40 Q90 52 74 55 Q52 59 30 55 Q14 52 16 40 Z" fill={c2} stroke={c2o} strokeWidth="2.6" />
          <ellipse cx="36" cy="34" rx="9" ry="4" fill={tint(c2, 0.25)} opacity="0.6" />
          {/* top pillow (hero) — tilted */}
          <g transform="rotate(-7 52 22)">
            <path d="M26 22 Q24 12 38 10 Q52 7 66 10 Q80 12 78 22 Q80 32 66 35 Q52 38 38 35 Q24 32 26 22 Z" fill={p.color} stroke={o} strokeWidth="2.6" />
            <circle cx="52" cy="22" r="3" fill={hi} stroke={o} strokeWidth="1.4" />
          </g>
        </svg>
      )
    },
  },

  // ── 2. Knit pouf (chunky cable-knit round floor pouf) ──
  {
    kind: 'decor-knit-pouf-b',
    label: 'Knit Pouf',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 96,
    h: 76,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, 0.12)
      const hi = tint(p.color, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 76">
          <ellipse cx="48" cy="66" rx="40" ry="7" fill={o} opacity="0.2" />
          {/* squat round body */}
          <path d="M12 42 Q8 22 48 20 Q88 22 84 42 Q88 64 48 68 Q8 64 12 42 Z" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* darker lower belt for depth */}
          <path d="M12 42 Q8 64 48 68 Q88 64 84 42 Q66 56 48 56 Q30 56 12 42 Z" fill={mid} opacity="0.55" />
          {/* chunky vertical knit ribs */}
          {[20, 32, 44, 56, 68, 76].map((x, i) => (
            <path key={i} d={`M${x} ${24 + Math.abs(i - 2.5) * 1.5} Q${x + 2} 44 ${x} ${62 - Math.abs(i - 2.5) * 1.2}`} fill="none" stroke={o} strokeWidth="2" opacity="0.4" />
          ))}
          {/* top knit dimple with a cable braid */}
          <ellipse cx="48" cy="26" rx="22" ry="7" fill={hi} opacity="0.6" />
          <path d="M40 26 Q48 21 56 26 Q48 31 40 26 Z" fill="none" stroke={o} strokeWidth="1.8" opacity="0.55" />
        </svg>
      )
    },
  },

  // ── 3. Floor mirror (tall leaning oval mirror in a wood frame) ──
  {
    kind: 'decor-floor-mirror-b',
    label: 'Floor Mirror',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 72,
    h: 132,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = tint(p.color, 0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 132">
          {/* lean shadow */}
          <ellipse cx="40" cy="124" rx="28" ry="6" fill="#000" opacity="0.12" />
          {/* tilted frame */}
          <g transform="rotate(4 36 66)">
            {/* outer frame (hero) */}
            <rect x="8" y="6" width="56" height="116" rx="28" fill={p.color} stroke={o} strokeWidth="3" />
            {/* glass */}
            <rect x="16" y="14" width="40" height="100" rx="20" fill={GLASS} stroke={GLASS_DK} strokeWidth="2" />
            {/* soft reflection streaks */}
            <path d="M24 26 L20 70" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
            <path d="M34 30 L30 60" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
            {/* little carved top notch */}
            <circle cx="36" cy="10" r="3" fill={hi} stroke={o} strokeWidth="1.4" />
          </g>
        </svg>
      )
    },
  },

  // ── 4. Record player (vinyl turntable with horn and a spinning disc) ──
  {
    kind: 'decor-record-player-b',
    label: 'Record Player',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 104,
    h: 88,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 88">
          <ellipse cx="52" cy="80" rx="44" ry="6" fill="#000" opacity="0.12" />
          {/* wooden base box (hero) */}
          <rect x="8" y="42" width="88" height="38" rx="9" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* top plate */}
          <rect x="8" y="40" width="88" height="10" rx="5" fill={mid} stroke={o} strokeWidth="2.4" />
          {/* spinning record */}
          <circle cx="42" cy="40" r="22" fill="#2f2a30" stroke="#1c181d" strokeWidth="2.4" />
          <circle cx="42" cy="40" r="15" fill="none" stroke="#54505a" strokeWidth="1" opacity="0.7" />
          <circle cx="42" cy="40" r="9" fill={ROSE} stroke={ROSE_DK} strokeWidth="1.6" />
          <circle cx="42" cy="40" r="2" fill="#fff" />
          {/* tonearm */}
          <line x1="78" y1="18" x2="50" y2="34" stroke={WOOD_DK} strokeWidth="3" strokeLinecap="round" />
          <circle cx="80" cy="16" r="4" fill={BRASS} stroke={BRASS_DK} strokeWidth="1.6" />
          <circle cx="49" cy="35" r="2.5" fill="#3a2f28" />
          {/* brass horn speaker */}
          <path d="M74 76 L94 60 Q102 64 96 80 Z" fill={BRASS} stroke={BRASS_DK} strokeWidth="2.2" />
          {/* two little knobs */}
          <circle cx="76" cy="64" r="3.5" fill={CREAM} stroke={o} strokeWidth="1.6" />
          <circle cx="86" cy="68" r="3.5" fill={CREAM} stroke={o} strokeWidth="1.6" />
        </svg>
      )
    },
  },

  // ── 5. Globe (spinning world globe on a wooden stand) ──
  {
    kind: 'decor-globe-b',
    label: 'Globe',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 74,
    h: 100,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const land = LEAF
      const land_o = LEAF_DK
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 74 100">
          <ellipse cx="37" cy="92" rx="26" ry="6" fill="#000" opacity="0.12" />
          {/* wooden base */}
          <path d="M22 86 h30 l-3 8 a3 3 0 0 1 -3 2 h-18 a3 3 0 0 1 -3 -2 Z" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.4" />
          {/* stem */}
          <rect x="34" y="70" width="6" height="18" rx="3" fill={WOOD} stroke={WOOD_DK} strokeWidth="2" />
          {/* brass meridian ring */}
          <path d="M37 8 A30 30 0 1 1 37 68" fill="none" stroke={BRASS_DK} strokeWidth="3" />
          <circle cx="37" cy="38" r="30" fill="none" stroke={BRASS} strokeWidth="2" opacity="0.5" />
          {/* ocean sphere (hero) */}
          <circle cx="37" cy="38" r="27" fill={p.color} stroke={o} strokeWidth="2.6" />
          {/* continents */}
          <path d="M22 28 q8 -6 14 -1 q4 5 -1 9 q-9 2 -13 -3 Z" fill={land} stroke={land_o} strokeWidth="1.4" />
          <path d="M40 44 q9 -3 14 4 q-1 8 -10 9 q-7 -5 -4 -13 Z" fill={land} stroke={land_o} strokeWidth="1.4" />
          <path d="M30 52 q5 -2 6 3 q-3 4 -7 2 Z" fill={land} stroke={land_o} strokeWidth="1.2" />
          {/* shine */}
          <ellipse cx="27" cy="26" rx="6" ry="9" fill="#fff" opacity="0.35" />
          {/* brass cap */}
          <circle cx="37" cy="8" r="3" fill={BRASS} stroke={BRASS_DK} strokeWidth="1.4" />
        </svg>
      )
    },
  },

  // ── 6. Terrarium jar (glass dome with mossy plants and pebbles) ──
  {
    kind: 'decor-terrarium-b',
    label: 'Terrarium',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 72,
    h: 92,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = tint(p.color, 0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 92">
          <ellipse cx="36" cy="84" rx="26" ry="6" fill="#000" opacity="0.12" />
          {/* glass dome jar */}
          <path d="M14 40 Q14 18 36 18 Q58 18 58 40 V72 a6 6 0 0 1 -6 6 H20 a6 6 0 0 1 -6 -6 Z" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.6" opacity="0.7" />
          {/* soil + pebbles */}
          <path d="M16 60 H56 V72 a6 6 0 0 1 -6 6 H22 a6 6 0 0 1 -6 -6 Z" fill="#7a5a40" stroke="#5e4530" strokeWidth="1.6" />
          {[22, 30, 40, 50].map((x, i) => (
            <circle key={i} cx={x} cy={66 + (i % 2) * 3} r="2.4" fill="#a98a6c" />
          ))}
          {/* mossy plants (hero) */}
          <circle cx="28" cy="52" r="9" fill={p.color} stroke={o} strokeWidth="1.8" />
          <circle cx="42" cy="50" r="7" fill={hi} stroke={o} strokeWidth="1.6" />
          <circle cx="35" cy="58" r="6" fill={shade(p.color, 0.14)} stroke={o} strokeWidth="1.4" />
          {/* a tiny succulent rosette */}
          <path d="M48 46 l3 -8 l3 8 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.2" />
          {/* cork lid + knob */}
          <rect x="22" y="12" width="28" height="9" rx="4" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.2" />
          <circle cx="36" cy="9" r="4" fill={WOOD} stroke={WOOD_DK} strokeWidth="1.8" />
          {/* glass shine */}
          <path d="M20 30 Q22 22 30 22" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </svg>
      )
    },
  },

  // ── 7. Candle trio (three pastel pillar candles of different heights) ──
  {
    kind: 'decor-candle-trio-b',
    label: 'Candle Trio',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 92,
    h: 96,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.2)
      const Candle = ({ x, top, fill }: { x: number; top: number; fill: string }) => {
        const co = shade(fill, 0.22)
        return (
          <g>
            {/* glow */}
            <circle cx={x} cy={top - 10} r="9" fill={FLAME} opacity="0.22" />
            {/* flame */}
            <path d={`M${x} ${top - 18} C ${x + 5} ${top - 12} ${x + 5} ${top - 5} ${x} ${top - 2} C ${x - 5} ${top - 5} ${x - 5} ${top - 12} ${x} ${top - 18} Z`} fill={FLAME} stroke={FLAME_DK} strokeWidth="1.4" />
            <path d={`M${x} ${top - 12} C ${x + 2.5} ${top - 8} ${x + 2.5} ${top - 4} ${x} ${top - 2} C ${x - 2.5} ${top - 4} ${x - 2.5} ${top - 8} ${x} ${top - 12} Z`} fill="#fff4cf" />
            {/* wick */}
            <line x1={x} y1={top - 2} x2={x} y2={top + 2} stroke="#5a4636" strokeWidth="1.8" strokeLinecap="round" />
            {/* body */}
            <rect x={x - 10} y={top + 2} width="20" height={84 - top} rx="6" fill={fill} stroke={co} strokeWidth="2.4" />
            <ellipse cx={x} cy={top + 3} rx="10" ry="3" fill={shade(fill, -0.04)} stroke={co} strokeWidth="1.6" />
          </g>
        )
      }
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 96">
          <ellipse cx="46" cy="88" rx="40" ry="6" fill="#000" opacity="0.1" />
          {/* tray */}
          <rect x="6" y="82" width="80" height="8" rx="4" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.2" />
          {/* short left (rose), tall middle (hero), medium right (sky) */}
          <Candle x={20} top={48} fill={ROSE} />
          <Candle x={70} top={40} fill="#a7d3e0" />
          <Candle x={45} top={24} fill={p.color} />
        </svg>
      )
    },
  },

  // ── 8. Woven wall hanging (macrame fiber-art panel on a dowel) — WALL ──
  {
    kind: 'decor-wall-weave-b',
    label: 'Wall Hanging',
    category: 'decor',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 84,
    h: 96,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = tint(p.color, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 96">
          {/* hanging cord */}
          <path d="M16 8 Q42 0 68 8" fill="none" stroke="#9a8a78" strokeWidth="2" />
          {/* wooden dowel */}
          <rect x="10" y="8" width="64" height="7" rx="3.5" fill={WOOD} stroke={WOOD_DK} strokeWidth="2" />
          {/* upper woven panel (hero) */}
          <path d="M16 16 H68 L60 54 H24 Z" fill={p.color} stroke={o} strokeWidth="2.4" />
          {/* woven rows */}
          {[24, 32, 40, 48].map((y) => (
            <line key={y} x1={20} y1={y} x2={64} y2={y} stroke={o} strokeWidth="1.4" opacity="0.4" />
          ))}
          {/* a cream diamond motif */}
          <path d="M42 24 L52 36 L42 48 L32 36 Z" fill={mid} stroke={o} strokeWidth="1.6" opacity="0.85" />
          {/* fringe tassels */}
          {[24, 30, 36, 42, 48, 54, 60].map((x, i) => (
            <line key={i} x1={x} y1="54" x2={x} y2={70 + (i % 3) * 8} stroke={tint(p.color, 0.1)} strokeWidth="3" strokeLinecap="round" />
          ))}
          {/* a couple of wooden beads on the fringe */}
          <circle cx="36" cy="62" r="3" fill={WOOD} stroke={WOOD_DK} strokeWidth="1.2" />
          <circle cx="48" cy="62" r="3" fill={WOOD} stroke={WOOD_DK} strokeWidth="1.2" />
        </svg>
      )
    },
  },

  // ── 9. Garland (a string of paper flowers/hearts draped on the WALL) ──
  {
    kind: 'decor-garland-b',
    label: 'Garland',
    category: 'decor',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 128,
    h: 60,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const alt = '#f5d76e'
      const alt2 = '#a7d3e0'
      // Sag the charms along a drape curve.
      const charms: { x: number; y: number; kind: 'flower' | 'heart' | 'leaf'; fill: string }[] = [
        { x: 16, y: 18, kind: 'leaf', fill: LEAF },
        { x: 34, y: 26, kind: 'flower', fill: p.color },
        { x: 52, y: 31, kind: 'heart', fill: alt },
        { x: 70, y: 32, kind: 'flower', fill: alt2 },
        { x: 88, y: 28, kind: 'heart', fill: p.color },
        { x: 106, y: 20, kind: 'flower', fill: alt },
      ]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 128 60">
          {/* draped string */}
          <path d="M6 10 Q64 44 122 10" fill="none" stroke="#9a8a78" strokeWidth="2" />
          <circle cx="6" cy="10" r="3" fill={WOOD_DK} />
          <circle cx="122" cy="10" r="3" fill={WOOD_DK} />
          {charms.map((c, i) => {
            const so = shade(c.fill, 0.3)
            if (c.kind === 'flower') {
              return (
                <g key={i}>
                  {[0, 72, 144, 216, 288].map((a) => {
                    const rad = (a * Math.PI) / 180
                    return <circle key={a} cx={c.x + Math.cos(rad) * 6} cy={c.y + Math.sin(rad) * 6} r="4.5" fill={c.fill} stroke={so} strokeWidth="1.2" />
                  })}
                  <circle cx={c.x} cy={c.y} r="3.5" fill={CREAM} stroke={so} strokeWidth="1.2" />
                </g>
              )
            }
            if (c.kind === 'heart') {
              return (
                <path key={i} d={`M${c.x} ${c.y + 7} C ${c.x - 9} ${c.y - 2} ${c.x - 3} ${c.y - 8} ${c.x} ${c.y - 3} C ${c.x + 3} ${c.y - 8} ${c.x + 9} ${c.y - 2} ${c.x} ${c.y + 7} Z`} fill={c.fill} stroke={so} strokeWidth="1.6" />
              )
            }
            return <path key={i} d={`M${c.x} ${c.y - 7} q7 4 0 13 q-7 -9 0 -13 Z`} fill={c.fill} stroke={shade(c.fill, 0.3)} strokeWidth="1.4" />
          })}
        </svg>
      )
    },
  },

  // ── 10. Tassel pillow (round bolster cushion with corner tassels + button) ──
  {
    kind: 'decor-tassel-pillow-b',
    label: 'Tassel Pillow',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 92,
    h: 72,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = tint(p.color, 0.2)
      const tcol = ROSE
      const tco = ROSE_DK
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 72">
          <ellipse cx="46" cy="64" rx="38" ry="6" fill="#000" opacity="0.12" />
          {/* corner tassels (drawn behind the body) */}
          {[
            [12, 18],
            [80, 18],
            [12, 52],
            [80, 52],
          ].map(([x, y], i) => (
            <g key={i}>
              <line x1={x} y1={y} x2={x} y2={y + 10} stroke={tco} strokeWidth="2" />
              <path d={`M${x - 5} ${y + 8} h10 l-2 8 h-6 Z`} fill={tcol} stroke={tco} strokeWidth="1.4" />
            </g>
          ))}
          {/* plump round pillow body */}
          <path d="M16 36 Q14 16 46 14 Q78 16 76 36 Q78 56 46 58 Q14 56 16 36 Z" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* concentric seam */}
          <path d="M24 36 Q22 22 46 21 Q70 22 68 36 Q70 50 46 51 Q22 50 24 36 Z" fill="none" stroke={o} strokeWidth="1.6" strokeDasharray="3 4" opacity="0.6" />
          {/* center button */}
          <circle cx="46" cy="36" r="5" fill={hi} stroke={o} strokeWidth="2" />
          <line x1="43" y1="36" x2="49" y2="36" stroke={o} strokeWidth="1.2" />
          <line x1="46" y1="33" x2="46" y2="39" stroke={o} strokeWidth="1.2" />
        </svg>
      )
    },
  },

  // ── 11. Treasure box (little jewelry chest with a heart latch + gems) ──
  {
    kind: 'decor-treasure-box-b',
    label: 'Treasure Box',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 86,
    h: 76,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, 0.14)
      const hi = tint(p.color, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 76">
          <ellipse cx="43" cy="70" rx="36" ry="6" fill="#000" opacity="0.12" />
          {/* box body (hero) */}
          <rect x="12" y="40" width="62" height="28" rx="7" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* brass bands */}
          <rect x="22" y="40" width="6" height="28" fill={BRASS} opacity="0.85" />
          <rect x="58" y="40" width="6" height="28" fill={BRASS} opacity="0.85" />
          {/* domed lid (open a touch) */}
          <path d="M10 40 Q10 18 43 18 Q76 18 76 40 Z" fill={hi} stroke={o} strokeWidth="2.8" />
          <path d="M18 40 Q18 26 43 26 Q68 26 68 40 Z" fill={mid} opacity="0.6" />
          {/* sparkly gems peeking out */}
          <circle cx="34" cy="36" r="3.5" fill="#7ad0e0" stroke="#4fb0a5" strokeWidth="1.2" />
          <circle cx="46" cy="34" r="3.5" fill={ROSE} stroke={ROSE_DK} strokeWidth="1.2" />
          <circle cx="56" cy="37" r="3" fill="#f5d76e" stroke={BRASS_DK} strokeWidth="1.2" />
          {/* heart latch */}
          <path d="M43 50 C 39 45 35 47 35 51 C 35 55 43 59 43 59 C 43 59 51 55 51 51 C 51 47 47 45 43 50 Z" fill={BRASS} stroke={BRASS_DK} strokeWidth="1.6" />
          {/* keyhole */}
          <circle cx="43" cy="52" r="1.6" fill={o} />
        </svg>
      )
    },
  },

  // ── 12. Dream-catcher (feathered hoop with web + beads) — WALL ──
  {
    kind: 'decor-dreamcatcher-b',
    label: 'Dream Catcher',
    category: 'decor',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 70,
    h: 116,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const cx = 35
      const cy = 36
      const r = 26
      // Web spokes
      const spokes = [30, 90, 150, 210, 270, 330]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 116">
          {/* hang loop */}
          <path d="M35 4 Q31 9 35 13" fill="none" stroke="#9a8a78" strokeWidth="2" />
          {/* hoop (hero) */}
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={p.color} strokeWidth="6" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={o} strokeWidth="6" strokeDasharray="3 7" opacity="0.4" />
          {/* inner web */}
          {spokes.map((a) => {
            const rad = (a * Math.PI) / 180
            return <line key={a} x1={cx} y1={cy} x2={cx + Math.cos(rad) * (r - 4)} y2={cy + Math.sin(rad) * (r - 4)} stroke={tint(p.color, 0.2)} strokeWidth="1" opacity="0.8" />
          })}
          <circle cx={cx} cy={cy} r="14" fill="none" stroke={tint(p.color, 0.2)} strokeWidth="1" opacity="0.7" />
          <circle cx={cx} cy={cy} r="7" fill="none" stroke={tint(p.color, 0.2)} strokeWidth="1" opacity="0.7" />
          <circle cx={cx} cy={cy} r="3" fill={ROSE} stroke={ROSE_DK} strokeWidth="1.2" />
          {/* dangling strings with beads + feathers */}
          {[18, 35, 52].map((x, i) => {
            const len = 96 - Math.abs(i - 1) * 14
            return (
              <g key={x}>
                <line x1={x} y1={cy + r - 2} x2={x} y2={len} stroke="#c9bda9" strokeWidth="1.4" />
                <circle cx={x} cy={cy + r + 8} r="2.6" fill={BRASS} stroke={BRASS_DK} strokeWidth="0.8" />
                {/* feather */}
                <ellipse cx={x} cy={len + 6} rx="4" ry="9" fill={tint(p.color, 0.1)} stroke={o} strokeWidth="1.2" />
                <line x1={x} y1={len} x2={x} y2={len + 14} stroke={o} strokeWidth="1" opacity="0.6" />
              </g>
            )
          })}
        </svg>
      )
    },
  },

  // ── 13. Fairy-lights jar (open jar overflowing with glowing string lights) ──
  {
    kind: 'decor-fairy-lights-jar-b',
    label: 'Fairy Lights Jar',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 64,
    h: 96,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const lights: [number, number][] = [
        [22, 50],
        [38, 46],
        [30, 58],
        [44, 60],
        [20, 64],
        [34, 70],
        [46, 50],
        [28, 44],
      ]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 96">
          {/* warm glow halo (hero tint) */}
          <ellipse cx="32" cy="58" rx="28" ry="32" fill={p.color} opacity="0.22" />
          {/* jar body */}
          <path d="M14 36 h36 v4 a10 10 0 0 1 4 8 v28 a8 8 0 0 1 -8 8 H18 a8 8 0 0 1 -8 -8 V48 a10 10 0 0 1 4 -8 Z" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.6" opacity="0.75" />
          {/* lights spilling out the top + inside */}
          <path d="M30 22 Q22 30 34 34 Q46 30 36 26" fill="none" stroke={tint(p.color, 0.1)} strokeWidth="1.4" opacity="0.7" />
          {[[26, 24], [40, 26], [32, 18]].map(([x, y], i) => (
            <g key={`top-${i}`}>
              <circle cx={x} cy={y} r="4" fill={p.color} opacity="0.5" />
              <circle cx={x} cy={y} r="2" fill={tint(p.color, 0.35)} stroke={o} strokeWidth="0.7" />
            </g>
          ))}
          {lights.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="5" fill={p.color} opacity="0.45" />
              <circle cx={x} cy={y} r="2.4" fill={tint(p.color, 0.35)} stroke={o} strokeWidth="0.8" />
            </g>
          ))}
          {/* rim ring */}
          <rect x="11" y="32" width="42" height="8" rx="4" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.4" />
          {/* twine bow on the neck */}
          <path d="M24 36 l-5 -3 l1 6 Z" fill={WOOD} stroke={WOOD_DK} strokeWidth="1.2" />
          <path d="M40 36 l5 -3 l-1 6 Z" fill={WOOD} stroke={WOOD_DK} strokeWidth="1.2" />
          {/* shine */}
          <line x1="18" y1="48" x2="18" y2="72" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        </svg>
      )
    },
  },

  // ── 14. Stacked hat boxes (three nesting round boxes with ribbon) ──
  {
    kind: 'decor-hat-boxes-b',
    label: 'Hat Boxes',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 96,
    h: 100,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const c2 = ROSE
      const c2o = ROSE_DK
      const c3 = '#f5d76e'
      const c3o = shade(c3, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 100">
          <ellipse cx="48" cy="92" rx="44" ry="6" fill="#000" opacity="0.12" />
          {/* bottom box (hero) — widest */}
          <rect x="8" y="64" width="80" height="28" rx="13" fill={p.color} stroke={o} strokeWidth="2.8" />
          <ellipse cx="48" cy="64" rx="40" ry="9" fill={tint(p.color, 0.16)} stroke={o} strokeWidth="2.4" />
          {/* ribbon */}
          <rect x="44" y="56" width="8" height="36" fill={shade(p.color, 0.18)} opacity="0.6" />
          {/* middle box (gold) */}
          <rect x="18" y="40" width="60" height="24" rx="11" fill={c3} stroke={c3o} strokeWidth="2.6" />
          <ellipse cx="48" cy="40" rx="30" ry="7" fill={tint(c3, 0.18)} stroke={c3o} strokeWidth="2.2" />
          {/* top box (rose) — smallest */}
          <rect x="28" y="20" width="40" height="20" rx="9" fill={c2} stroke={c2o} strokeWidth="2.6" />
          <ellipse cx="48" cy="20" rx="20" ry="6" fill={tint(c2, 0.18)} stroke={c2o} strokeWidth="2.2" />
          {/* a little bow on top */}
          <path d="M40 14 l8 5 l8 -5 l-2 9 l-6 -3 l-6 3 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.6" />
          <circle cx="48" cy="17" r="2.4" fill={CREAM} stroke={LEAF_DK} strokeWidth="1.2" />
        </svg>
      )
    },
  },

  // ── 15. Heart cushion (sweet plush heart pillow with stitched seam) ──
  {
    kind: 'decor-heart-cushion-b',
    label: 'Heart Cushion',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 84,
    h: 78,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = tint(p.color, 0.22)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 78">
          <ellipse cx="42" cy="70" rx="34" ry="5" fill="#000" opacity="0.12" />
          {/* plump heart */}
          <path d="M42 70 C 6 44 10 16 28 14 C 37 13 42 22 42 26 C 42 22 47 13 56 14 C 74 16 78 44 42 70 Z" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* stitched seam */}
          <path d="M42 62 C 16 42 18 22 30 21 C 38 20 42 28 42 31 C 42 28 46 20 54 21 C 66 22 68 42 42 62 Z" fill="none" stroke={o} strokeWidth="1.6" strokeDasharray="3 4" opacity="0.55" />
          {/* soft shine */}
          <ellipse cx="30" cy="30" rx="9" ry="6" fill={hi} opacity="0.6" transform="rotate(-20 30 30)" />
        </svg>
      )
    },
  },

  // ── 16. Music box (wind-up box with a twirling ballerina) ──
  {
    kind: 'decor-music-box-b',
    label: 'Music Box',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 70,
    h: 84,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, 0.14)
      const hi = tint(p.color, 0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 84">
          <ellipse cx="35" cy="78" rx="28" ry="5" fill="#000" opacity="0.12" />
          {/* box body (hero) */}
          <rect x="12" y="46" width="46" height="30" rx="8" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* open lid tilted up */}
          <g transform="rotate(-14 14 46)">
            <rect x="12" y="34" width="46" height="12" rx="6" fill={hi} stroke={o} strokeWidth="2.6" />
          </g>
          {/* gold trim */}
          <rect x="12" y="58" width="46" height="4" fill={BRASS} opacity="0.8" />
          {/* tiny ballerina on a spindle */}
          <line x1="35" y1="46" x2="35" y2="34" stroke="#cdbf9a" strokeWidth="1.4" />
          <circle cx="35" cy="28" r="4" fill={CREAM} stroke={WOOD_DK} strokeWidth="1.2" />
          {/* tutu */}
          <path d="M28 38 Q35 30 42 38 Q35 42 28 38 Z" fill={ROSE} stroke={ROSE_DK} strokeWidth="1.4" />
          <line x1="35" y1="32" x2="35" y2="38" stroke={ROSE_DK} strokeWidth="2" />
          {/* arms up */}
          <path d="M35 33 q-6 -3 -8 -8" fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round" />
          <path d="M35 33 q6 -3 8 -8" fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round" />
          {/* wind-up key */}
          <circle cx="60" cy="66" r="5" fill={BRASS} stroke={BRASS_DK} strokeWidth="1.8" />
          <line x1="58" y1="66" x2="62" y2="66" stroke={BRASS_DK} strokeWidth="1.4" />
          {/* musical sparkle dots */}
          <circle cx="22" cy="24" r="1.6" fill={mid} />
          <circle cx="48" cy="20" r="1.6" fill={mid} />
        </svg>
      )
    },
  },
]
