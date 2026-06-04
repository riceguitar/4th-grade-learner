import type { RoomStickerDef, RoomStickerProps } from '@/decorate/roomKit'

/**
 * decor — the cozy little extras that make a dollhouse room feel lived-in.
 * Cushions, candles, books, baskets, a snow globe, a clock, balloons and more.
 * Bluey-ish flat vector: one flat fill per shape (+ a subtle deeper shade for
 * depth), bold rounded silhouettes, a thin darker outline for gentle definition,
 * and tiny charming details (stitching, a flame, a little leaf, a knob).
 *
 * The MAIN body uses props.color (recolorable hero); secondary accents are fixed.
 * Drawn bottom-anchored so floor pieces "sit" on the floor; wall pieces hang.
 */

/** Darken (amt > 0) or lighten (amt < 0) a hex toward black/white — outlines & shading. */
function shade(hex: string, amt: number): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h
  const mix = (v: number) => (amt >= 0 ? v * (1 - amt) : v + (255 - v) * -amt)
  const r = Math.round(mix(parseInt(n.slice(0, 2), 16)))
  const g = Math.round(mix(parseInt(n.slice(2, 4), 16)))
  const b = Math.round(mix(parseInt(n.slice(4, 6), 16)))
  const to = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

// Fixed accents shared across the set so the family feels cohesive.
const WOOD = '#c98a5e'
const WOOD_DK = '#9a6843'
const FLAME = '#ffc24a'
const FLAME_DK = '#f0892a'
const GLASS = '#cfeaf2'
const GLASS_DK = '#9cc8d6'
const GOLD = '#f0b429'
const GOLD_DK = '#cf941a'
const LEAF = '#74c25c'
const LEAF_DK = '#4a8c3d'

export const DECOR: RoomStickerDef[] = [
  // ── 1. Throw cushion (plump square pillow with stitched seam + tassels) ──
  {
    kind: 'decor-cushion',
    label: 'Throw Cushion',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 76,
    h: 70,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 76 70">
          {/* corner tassels */}
          {[
            [10, 22],
            [66, 22],
            [10, 60],
            [66, 60],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill={hi} stroke={o} strokeWidth="2" />
          ))}
          {/* plump pillow body — corners bulge outward */}
          <path
            d="M14 24 Q38 14 62 24 Q72 41 62 58 Q38 68 14 58 Q4 41 14 24 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="2.6"
          />
          {/* inner stitched seam */}
          <path
            d="M20 28 Q38 21 56 28 Q63 41 56 54 Q38 61 20 54 Q13 41 20 28 Z"
            fill="none"
            stroke={o}
            strokeWidth="1.8"
            strokeDasharray="3 4"
            opacity="0.7"
          />
          {/* soft highlight */}
          <ellipse cx="32" cy="33" rx="11" ry="6" fill={hi} opacity="0.55" />
        </svg>
      )
    },
  },

  // ── 2. Folded blanket (neatly stacked folds with a knit edge) ──
  {
    kind: 'decor-blanket',
    label: 'Folded Blanket',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 92,
    h: 60,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, 0.12)
      const hi = shade(p.color, -0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 60">
          {/* bottom fold */}
          <rect x="10" y="38" width="72" height="16" rx="6" fill={mid} stroke={o} strokeWidth="2.5" />
          {/* middle fold */}
          <rect x="13" y="26" width="66" height="16" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* top rolled fold */}
          <rect x="16" y="13" width="60" height="17" rx="8" fill={hi} stroke={o} strokeWidth="2.5" />
          {/* knit ribs on top fold */}
          {[26, 34, 42, 50, 58, 66].map((x) => (
            <line key={x} x1={x} y1="16" x2={x} y2="27" stroke={o} strokeWidth="1.6" opacity="0.6" />
          ))}
          {/* little stripe accent on middle */}
          <line x1="13" y1="34" x2="79" y2="34" stroke={o} strokeWidth="2" opacity="0.5" />
        </svg>
      )
    },
  },

  // ── 3. Stack of books (three leaning hardcovers + a bookmark ribbon) ──
  {
    kind: 'decor-books',
    label: 'Stack of Books',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 80,
    h: 76,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.32)
      const b2 = '#e8806b'
      const b2o = shade(b2, 0.3)
      const b3 = GOLD
      const b3o = GOLD_DK
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 76">
          {/* bottom book (the hero color) */}
          <rect x="9" y="54" width="62" height="16" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="13" y="58" width="6" height="8" rx="2" fill="#fff" opacity="0.8" />
          <line x1="9" y1="62" x2="71" y2="62" stroke={o} strokeWidth="1.5" opacity="0.5" />
          {/* middle book (coral) */}
          <rect x="14" y="38" width="54" height="15" rx="4" fill={b2} stroke={b2o} strokeWidth="2.5" />
          <rect x="18" y="42" width="6" height="7" rx="2" fill="#fff" opacity="0.85" />
          {/* top book (gold) slightly turned */}
          <g transform="rotate(-5 41 30)">
            <rect x="16" y="22" width="50" height="15" rx="4" fill={b3} stroke={b3o} strokeWidth="2.5" />
            <rect x="20" y="26" width="6" height="7" rx="2" fill="#fff" opacity="0.85" />
            {/* bookmark ribbon */}
            <path d="M58 22 v14 l-3 -3 l-3 3 v-14 Z" fill="#d6604d" stroke={shade('#d6604d', 0.3)} strokeWidth="1.5" />
          </g>
        </svg>
      )
    },
  },

  // ── 4. Candle (pillar candle on a saucer with a glowing flame) ──
  {
    kind: 'decor-candle',
    label: 'Candle',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 54,
    h: 88,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.22)
      const drip = shade(p.color, -0.04)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 54 88">
          {/* glow */}
          <circle cx="27" cy="26" r="13" fill={FLAME} opacity="0.25" />
          {/* flame */}
          <path d="M27 12 C 33 19 33 27 27 31 C 21 27 21 19 27 12 Z" fill={FLAME} stroke={FLAME_DK} strokeWidth="1.6" />
          <path d="M27 19 C 30 23 30 28 27 31 C 24 28 24 23 27 19 Z" fill="#fff4cf" />
          {/* wick */}
          <line x1="27" y1="31" x2="27" y2="36" stroke="#5a4636" strokeWidth="2" strokeLinecap="round" />
          {/* candle body */}
          <rect x="13" y="34" width="28" height="40" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* melted top rim */}
          <ellipse cx="27" cy="36" rx="14" ry="4.5" fill={drip} stroke={o} strokeWidth="2" />
          {/* wax drip */}
          <path d="M16 40 q-2 8 1 12 q3 -4 2 -12 Z" fill={drip} opacity="0.7" />
          {/* saucer */}
          <ellipse cx="27" cy="76" rx="22" ry="7" fill="#d8c7b0" stroke="#b59c7e" strokeWidth="2.5" />
          <ellipse cx="27" cy="73" rx="16" ry="4" fill="#e7d8c2" />
        </svg>
      )
    },
  },

  // ── 5. Vase (curvy ceramic vase with a single tulip) ──
  {
    kind: 'decor-vase',
    label: 'Vase',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 64,
    h: 100,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 100">
          {/* stems */}
          <path d="M30 50 C 24 36 22 26 24 16" fill="none" stroke="#5a8f4a" strokeWidth="3" strokeLinecap="round" />
          <path d="M34 50 C 40 38 42 30 40 22" fill="none" stroke="#5a8f4a" strokeWidth="3" strokeLinecap="round" />
          {/* leaves */}
          <path d="M24 34 q-12 -4 -14 -14 q12 0 14 14 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.8" />
          {/* tulip flowers */}
          <path d="M24 16 q-7 -2 -7 -9 q4 3 7 1 q3 2 7 -1 q0 7 -7 9 Z" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="2" />
          <circle cx="40" cy="22" r="7" fill="#f0b429" stroke={GOLD_DK} strokeWidth="2" />
          <circle cx="40" cy="22" r="2.5" fill="#fff" opacity="0.85" />
          {/* curvy vase body */}
          <path
            d="M22 50 Q14 60 16 74 Q18 90 32 92 Q46 90 48 74 Q50 60 42 50 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="2.6"
          />
          {/* neck rim */}
          <rect x="22" y="46" width="20" height="8" rx="4" fill={hi} stroke={o} strokeWidth="2.4" />
          {/* glossy highlight */}
          <ellipse cx="25" cy="68" rx="4" ry="11" fill="#fff" opacity="0.3" />
        </svg>
      )
    },
  },

  // ── 6. Balloons bunch (three balloons on strings) ──
  {
    kind: 'decor-balloons',
    label: 'Balloons',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 78,
    h: 118,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const c2 = '#f5d76e'
      const c3 = '#7ec0d6'
      const Balloon = ({ x, y, fill, str }: { x: number; y: number; fill: string; str: string }) => (
        <g>
          <ellipse cx={x} cy={y} rx="17" ry="21" fill={fill} stroke={str} strokeWidth="2.5" />
          {/* knot */}
          <path d={`M${x - 3} ${y + 20} l3 5 l3 -5 Z`} fill={fill} stroke={str} strokeWidth="2" />
          {/* shine */}
          <ellipse cx={x - 6} cy={y - 8} rx="4" ry="6" fill="#fff" opacity="0.5" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 118">
          {/* strings meeting at a hand-tie */}
          <path d="M22 46 Q34 80 39 104" fill="none" stroke="#b9a890" strokeWidth="1.8" />
          <path d="M39 26 Q40 70 39 104" fill="none" stroke="#b9a890" strokeWidth="1.8" />
          <path d="M58 48 Q46 80 39 104" fill="none" stroke="#b9a890" strokeWidth="1.8" />
          <circle cx="39" cy="105" r="3.5" fill="#b9a890" />
          <Balloon x={22} y={26} fill={c2} str={shade(c2, 0.3)} />
          <Balloon x={58} y={28} fill={c3} str={shade(c3, 0.3)} />
          {/* hero balloon front & center */}
          <Balloon x={39} y={22} fill={p.color} str={o} />
        </svg>
      )
    },
  },

  // ── 7. Bunting (a string of triangle flags — hangs on the WALL) ──
  {
    kind: 'decor-bunting',
    label: 'Bunting',
    category: 'decor',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 120,
    h: 56,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const alt1 = '#f0b429'
      const alt2 = '#86c06a'
      const alt3 = '#7a9bd6'
      // draped string: a gentle sag between two pins
      const flags: { x: number; y: number; fill: string }[] = [
        { x: 14, y: 16, fill: p.color },
        { x: 32, y: 22, fill: alt1 },
        { x: 50, y: 25, fill: alt2 },
        { x: 68, y: 25, fill: alt3 },
        { x: 86, y: 22, fill: p.color },
        { x: 104, y: 16, fill: alt1 },
      ]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 56">
          {/* the draped string */}
          <path d="M6 10 Q60 40 114 10" fill="none" stroke="#8a6f55" strokeWidth="2.4" />
          {flags.map((f, i) => (
            <g key={i}>
              <path
                d={`M${f.x} ${f.y} l16 0 l-8 18 Z`}
                fill={f.fill}
                stroke={shade(f.fill, 0.3)}
                strokeWidth="2.2"
              />
            </g>
          ))}
          {/* tiny pins at the ends */}
          <circle cx="6" cy="10" r="3" fill={WOOD_DK} />
          <circle cx="114" cy="10" r="3" fill={WOOD_DK} />
        </svg>
      )
    },
  },

  // ── 8. Fireplace (brick hearth with a cheerful crackling fire) ──
  {
    kind: 'decor-fireplace',
    label: 'Fireplace',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 132,
    h: 124,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 124">
          {/* outer brick surround (hero) */}
          <rect x="8" y="22" width="116" height="98" rx="8" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* mantel shelf on top */}
          <rect x="2" y="10" width="128" height="16" rx="6" fill={mid} stroke={o} strokeWidth="2.8" />
          {/* brick lines */}
          {[40, 58, 76, 94].map((y, i) => (
            <line key={y} x1="10" y1={y} x2="122" y2={y} stroke={o} strokeWidth="1.4" opacity="0.4" />
          ))}
          {[34, 70, 106].map((x) => (
            <line key={x} x1={x} y1="28" x2={x} y2="40" stroke={o} strokeWidth="1.4" opacity="0.4" />
          ))}
          {/* dark firebox */}
          <rect x="34" y="44" width="64" height="76" rx="6" fill="#3a2a22" stroke="#241812" strokeWidth="2.5" />
          {/* logs */}
          <rect x="42" y="98" width="48" height="9" rx="4" fill={WOOD} stroke={WOOD_DK} strokeWidth="2" transform="rotate(-6 66 102)" />
          <rect x="44" y="104" width="46" height="9" rx="4" fill="#b07a4f" stroke={WOOD_DK} strokeWidth="2" transform="rotate(5 66 108)" />
          {/* fire */}
          <path d="M66 58 C 78 70 78 88 66 100 C 54 88 54 70 66 58 Z" fill={FLAME_DK} />
          <path d="M66 66 C 74 76 74 90 66 100 C 58 90 58 76 66 66 Z" fill={FLAME} />
          <path d="M66 76 C 70 82 70 92 66 100 C 62 92 62 82 66 76 Z" fill="#fff2c2" />
          {/* glow */}
          <ellipse cx="66" cy="96" rx="22" ry="8" fill={FLAME} opacity="0.25" />
        </svg>
      )
    },
  },

  // ── 9. Woven basket (rounded storage basket with handles + weave) ──
  {
    kind: 'decor-basket',
    label: 'Woven Basket',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6a25e',
    w: 92,
    h: 82,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.32)
      const mid = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 82">
          {/* handles */}
          <path d="M22 36 Q14 22 26 20" fill="none" stroke={o} strokeWidth="4" strokeLinecap="round" />
          <path d="M70 36 Q78 22 66 20" fill="none" stroke={o} strokeWidth="4" strokeLinecap="round" />
          {/* basket body — slightly tapered tub */}
          <path d="M16 36 h60 l-6 38 a6 6 0 0 1 -6 5 h-30 a6 6 0 0 1 -6 -5 Z" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* horizontal weave bands */}
          {[46, 56, 66].map((y) => (
            <line key={y} x1="17" y1={y} x2="75" y2={y} stroke={o} strokeWidth="1.8" opacity="0.5" />
          ))}
          {/* vertical weave dashes */}
          {[26, 36, 46, 56, 66].map((x) => (
            <line key={x} x1={x} y1="40" x2={x} y2="72" stroke={mid} strokeWidth="2.4" strokeDasharray="4 5" opacity="0.7" />
          ))}
          {/* rim */}
          <rect x="12" y="32" width="68" height="10" rx="5" fill={mid} stroke={o} strokeWidth="2.6" />
        </svg>
      )
    },
  },

  // ── 10. Snow globe (glass dome with a tiny tree + falling snow) ──
  {
    kind: 'decor-snowglobe',
    label: 'Snow Globe',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 64,
    h: 84,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, -0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 84">
          {/* glass dome */}
          <circle cx="32" cy="36" r="28" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.6" opacity="0.92" />
          {/* snowy ground inside */}
          <path d="M8 48 a28 28 0 0 0 48 0 Z" fill="#fff" opacity="0.9" />
          {/* little tree */}
          <rect x="30" y="44" width="4" height="6" rx="1" fill={WOOD_DK} />
          <path d="M32 22 l9 14 h-18 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.6" />
          <path d="M32 30 l11 16 h-22 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.6" />
          {/* falling snow */}
          {[
            [18, 26],
            [44, 24],
            [38, 40],
            [22, 42],
            [32, 18],
            [48, 38],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.8" fill="#fff" />
          ))}
          {/* dome shine */}
          <path d="M16 22 a24 24 0 0 1 14 -8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          {/* wooden base (hero) */}
          <path d="M10 60 h44 l-4 16 a4 4 0 0 1 -4 3 h-28 a4 4 0 0 1 -4 -3 Z" fill={p.color} stroke={o} strokeWidth="2.6" />
          <rect x="6" y="56" width="52" height="10" rx="5" fill={mid} stroke={o} strokeWidth="2.6" />
        </svg>
      )
    },
  },

  // ── 11. Trophy (golden cup with handles + a star on a base) ──
  {
    kind: 'decor-trophy',
    label: 'Trophy',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 64,
    h: 92,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 92">
          {/* handles */}
          <path d="M16 22 Q4 26 12 42 Q18 44 20 38" fill="none" stroke={o} strokeWidth="4" strokeLinecap="round" />
          <path d="M48 22 Q60 26 52 42 Q46 44 44 38" fill="none" stroke={o} strokeWidth="4" strokeLinecap="round" />
          {/* cup bowl */}
          <path d="M16 18 h32 v10 a16 16 0 0 1 -32 0 Z" fill={p.color} stroke={o} strokeWidth="2.6" />
          {/* rim */}
          <rect x="13" y="14" width="38" height="7" rx="3.5" fill={hi} stroke={o} strokeWidth="2.4" />
          {/* star */}
          <path d="M32 30 l3 6 l6.5 .8 l-4.8 4.4 l1.3 6.4 l-6 -3.1 l-6 3.1 l1.3 -6.4 l-4.8 -4.4 l6.5 -.8 Z" fill="#fff" opacity="0.85" />
          {/* stem */}
          <rect x="28" y="50" width="8" height="14" rx="3" fill={p.color} stroke={o} strokeWidth="2.4" />
          {/* base tiers */}
          <rect x="20" y="62" width="24" height="9" rx="4" fill={hi} stroke={o} strokeWidth="2.4" />
          <rect x="14" y="70" width="36" height="12" rx="5" fill="#6b5740" stroke={shade('#6b5740', 0.3)} strokeWidth="2.4" />
        </svg>
      )
    },
  },

  // ── 12. Picture frame on stand (a sunny landscape photo, easel-backed) ──
  {
    kind: 'decor-frame-stand',
    label: 'Photo Frame',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 78,
    h: 84,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 84">
          {/* easel leg behind */}
          <path d="M48 30 l16 44" stroke={mid} strokeWidth="5" strokeLinecap="round" />
          {/* frame */}
          <rect x="12" y="8" width="50" height="62" rx="6" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* mat / inner */}
          <rect x="18" y="14" width="38" height="50" rx="3" fill="#fbf3e6" stroke={mid} strokeWidth="1.6" />
          {/* a tiny landscape: sky + sun + hills */}
          <rect x="20" y="16" width="34" height="46" rx="2" fill="#bfe3f2" />
          <circle cx="44" cy="26" r="6" fill={GOLD} />
          <path d="M20 50 q9 -12 18 -2 q9 -10 16 2 v12 h-34 Z" fill={LEAF} />
          <path d="M20 56 q12 -8 22 0 q7 -5 12 -1 v8 h-34 Z" fill={LEAF_DK} />
          {/* front legs */}
          <path d="M26 70 l-4 12" stroke={o} strokeWidth="4" strokeLinecap="round" />
          <path d="M48 70 l4 12" stroke={o} strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── 13. Fairy jar (mason jar full of glowing firefly lights) ──
  {
    kind: 'decor-fairy-jar',
    label: 'Fairy Jar',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 56,
    h: 86,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 56 86">
          {/* soft glow halo */}
          <ellipse cx="28" cy="50" rx="24" ry="28" fill={p.color} opacity="0.22" />
          {/* jar body */}
          <path
            d="M14 28 h28 v6 q6 4 6 16 v18 a8 8 0 0 1 -8 8 h-24 a8 8 0 0 1 -8 -8 v-18 q0 -12 6 -16 Z"
            fill={GLASS}
            stroke={GLASS_DK}
            strokeWidth="2.6"
            opacity="0.85"
          />
          {/* fairy lights inside (the hero glow color) */}
          {[
            [20, 44],
            [34, 40],
            [28, 54],
            [18, 60],
            [38, 58],
            [27, 66],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="5" fill={p.color} opacity="0.45" />
              <circle cx={x} cy={y} r="2.6" fill={shade(p.color, -0.25)} stroke={o} strokeWidth="0.8" />
            </g>
          ))}
          {/* lid */}
          <rect x="12" y="20" width="32" height="11" rx="4" fill="#b9b3a6" stroke="#8d877b" strokeWidth="2.4" />
          {/* handle string */}
          <path d="M14 24 Q28 12 42 24" fill="none" stroke="#8d877b" strokeWidth="2" />
          {/* glass shine */}
          <line x1="18" y1="40" x2="18" y2="64" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        </svg>
      )
    },
  },

  // ── 14. Clock (round wall/table clock with hands — hangs on the WALL) ──
  {
    kind: 'decor-clock',
    label: 'Clock',
    category: 'decor',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 68,
    h: 68,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 68 68">
          {/* outer ring (hero) */}
          <circle cx="34" cy="34" r="30" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* face */}
          <circle cx="34" cy="34" r="23" fill="#fdf6ea" stroke={hi} strokeWidth="2.4" />
          {/* tick marks at 12/3/6/9 */}
          {[
            [34, 16],
            [52, 34],
            [34, 52],
            [16, 34],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2" fill={o} />
          ))}
          {/* hands */}
          <line x1="34" y1="34" x2="34" y2="20" stroke="#5a4636" strokeWidth="3" strokeLinecap="round" />
          <line x1="34" y1="34" x2="45" y2="40" stroke="#5a4636" strokeWidth="3" strokeLinecap="round" />
          <circle cx="34" cy="34" r="3" fill="#d6604d" stroke={shade('#d6604d', 0.3)} strokeWidth="1.4" />
          {/* little top knob */}
          <rect x="30" y="0" width="8" height="6" rx="2" fill={hi} stroke={o} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── 15. Plant stand (tiered wooden stand with two little pots) ──
  {
    kind: 'decor-plant-stand',
    label: 'Plant Stand',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 90,
    h: 116,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, 0.14)
      const Pot = ({ x, y }: { x: number; y: number }) => (
        <g>
          {/* leaves */}
          <circle cx={x - 7} cy={y - 14} r="9" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.8" />
          <circle cx={x + 7} cy={y - 14} r="9" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.8" />
          <circle cx={x} cy={y - 20} r="9" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.8" />
          <circle cx={x - 4} cy={y - 18} r="2.5" fill="#8fd178" />
          {/* pot */}
          <path d={`M${x - 9} ${y - 4} h18 l-2 12 a3 3 0 0 1 -3 2 h-8 a3 3 0 0 1 -3 -2 Z`} fill="#d98c5f" stroke={shade('#d98c5f', 0.3)} strokeWidth="2" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 116">
          {/* back legs */}
          <path d="M22 40 l8 64" stroke={mid} strokeWidth="5" strokeLinecap="round" />
          <path d="M68 40 l-8 64" stroke={mid} strokeWidth="5" strokeLinecap="round" />
          {/* front legs */}
          <path d="M24 40 l-6 66" stroke={p.color} strokeWidth="5" strokeLinecap="round" />
          <path d="M66 40 l6 66" stroke={p.color} strokeWidth="5" strokeLinecap="round" />
          {/* top shelf */}
          <rect x="14" y="36" width="62" height="9" rx="4" fill={p.color} stroke={o} strokeWidth="2.6" />
          {/* lower shelf */}
          <rect x="20" y="78" width="50" height="9" rx="4" fill={p.color} stroke={o} strokeWidth="2.6" />
          {/* cross brace */}
          <line x1="22" y1="64" x2="68" y2="64" stroke={mid} strokeWidth="3" strokeLinecap="round" />
          {/* pots on each shelf */}
          <Pot x={45} y={36} />
          <g transform="translate(0 42) scale(0.85)">
            <Pot x={53} y={36} />
          </g>
        </svg>
      )
    },
  },

  // ── 16. Beanbag pouf (squishy round floor pouf with a top stitch + button) ──
  {
    kind: 'decor-pouf',
    label: 'Beanbag Pouf',
    category: 'decor',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 100,
    h: 72,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, 0.12)
      const hi = shade(p.color, -0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 72">
          {/* base shadow squish */}
          <ellipse cx="50" cy="62" rx="42" ry="8" fill={o} opacity="0.25" />
          {/* squishy body */}
          <path
            d="M14 44 Q10 22 50 18 Q90 22 86 44 Q90 62 50 66 Q10 62 14 44 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="2.8"
          />
          {/* darker lower panel for depth */}
          <path d="M14 44 Q10 62 50 66 Q90 62 86 44 Q70 56 50 56 Q30 56 14 44 Z" fill={mid} opacity="0.6" />
          {/* radiating seam panels */}
          {[28, 50, 72].map((x) => (
            <path key={x} d={`M${x} 19 Q50 30 50 56`} fill="none" stroke={o} strokeWidth="1.6" opacity="0.45" />
          ))}
          {/* top dimple + button */}
          <ellipse cx="50" cy="24" rx="20" ry="7" fill={hi} opacity="0.6" />
          <circle cx="50" cy="26" r="4.5" fill={mid} stroke={o} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── 17. Hanging photo frame (square framed art for the WALL) ──
  {
    kind: 'decor-wall-frame',
    label: 'Framed Art',
    category: 'decor',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#6b5740',
    w: 64,
    h: 72,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const mid = shade(p.color, -0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 72">
          {/* hanging nail + wire */}
          <circle cx="32" cy="4" r="2.5" fill="#9a8a78" />
          <path d="M14 18 Q32 4 50 18" fill="none" stroke="#9a8a78" strokeWidth="1.8" />
          {/* frame (hero) */}
          <rect x="8" y="16" width="48" height="50" rx="5" fill={p.color} stroke={o} strokeWidth="2.8" />
          {/* inner mat */}
          <rect x="14" y="22" width="36" height="38" rx="3" fill="#fbf3e6" stroke={mid} strokeWidth="1.6" />
          {/* a cheerful abstract flower */}
          <circle cx="32" cy="41" r="6" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.6" />
          {[0, 72, 144, 216, 288].map((a) => {
            const rad = (a * Math.PI) / 180
            const px = 32 + Math.cos(rad) * 11
            const py = 41 + Math.sin(rad) * 11
            return <circle key={a} cx={px} cy={py} r="5" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="1.4" />
          })}
          <path d="M32 47 v11" stroke={LEAF_DK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── 18. String lights pennant — wait, keep it a wreath instead ──
  {
    kind: 'decor-wreath',
    label: 'Wreath',
    category: 'decor',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 70,
    h: 78,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 78">
          {/* hanging loop */}
          <path d="M35 6 Q30 14 35 18" fill="none" stroke="#9a8a78" strokeWidth="2" />
          {/* leafy ring (hero) */}
          <circle cx="35" cy="42" r="26" fill="none" stroke={p.color} strokeWidth="13" />
          <circle cx="35" cy="42" r="26" fill="none" stroke={o} strokeWidth="13" strokeDasharray="6 8" opacity="0.4" />
          {/* leaf tufts around the ring */}
          {[20, 70, 110, 160, 200, 250, 290, 340].map((a) => {
            const rad = (a * Math.PI) / 180
            const px = 35 + Math.cos(rad) * 26
            const py = 42 + Math.sin(rad) * 26
            return <circle key={a} cx={px} cy={py} r="5.5" fill={hi} stroke={o} strokeWidth="1.4" />
          })}
          {/* berries */}
          {[40, 130, 230, 310].map((a) => {
            const rad = (a * Math.PI) / 180
            const px = 35 + Math.cos(rad) * 26
            const py = 42 + Math.sin(rad) * 26
            return <circle key={a} cx={px} cy={py} r="3" fill="#d6604d" />
          })}
          {/* bow at the bottom */}
          <path d="M28 66 l7 5 l7 -5 l-2 9 l-5 -3 l-5 3 Z" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="1.6" />
        </svg>
      )
    },
  },
]
