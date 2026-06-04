import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * KITCHEN2 — a SECOND, cozier set of Bluey-inspired flat-vector kitchen things,
 * leaning sweet + fairy-tale for a little girl's dollhouse: a hutch with pretty
 * plates, a friendly range with hood, a double sink, a stocked pantry, a stand
 * mixer, hanging copper pots, a spice shelf, a fruit basket, a bread box, a
 * cookie jar, a dishwasher, a trash bin and a few extra charmers.
 *
 * Every `kind` is globally unique: prefixed 'k2-' and suffixed '-b'. The MAIN
 * body uses p.color (recolorable); secondary accents (handles, knobs, dishes,
 * food, steam, hearts) are fixed warm/metal tones. Each piece carries a thin
 * darker outline (a darker shade of the fill) and a charming tiny detail, and
 * is drawn bottom-anchored in its viewBox so floor pieces "sit".
 *
 * `sh()` makes a slightly darker shade of the main color for outlines + gentle
 * depth, keeping one flat fill per shape.
 */

/** A darker shade of a #rrggbb hex, for outlines + gentle depth. */
function sh(hex: string, k = 0.74): string {
  const n = hex.replace('#', '')
  const r = Math.round(parseInt(n.slice(0, 2), 16) * k)
  const g = Math.round(parseInt(n.slice(2, 4), 16) * k)
  const b = Math.round(parseInt(n.slice(4, 6), 16) * k)
  const h = (v: number) => v.toString(16).padStart(2, '0')
  return `#${h(r)}${h(g)}${h(b)}`
}

const METAL = '#c4ccd2'
const METAL_D = '#8b97a0'
const METAL_L = '#e2e7ea'
const STEEL = '#9aa7b0'
const STEEL_D = '#6f7d87'
const COPPER = '#d98e5a'
const COPPER_D = '#a9663a'
const WOOD = '#b07a4e'
const WOOD_D = '#8a5d39'
const WOOD_L = '#c89668'
const DARK = '#4a4036'
const GLASS = '#cfe7ee'
const CREAM = '#fbf3e6'
const HEART = '#e7849f'

export const KITCHEN2: RoomStickerDef[] = [
  // ── Kitchen hutch (tall dresser w/ open plate shelves) ───────────────────
  {
    kind: 'k2-hutch-b',
    label: 'Hutch',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 92,
    h: 134,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 134">
          {/* feet */}
          <rect x="14" y="124" width="11" height="8" rx="3" fill={d} />
          <rect x="67" y="124" width="11" height="8" rx="3" fill={d} />
          {/* lower cabinet */}
          <rect x="8" y="76" width="76" height="50" rx="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="15" y="84" width="28" height="34" rx="5" fill={d} opacity="0.16" />
          <rect x="49" y="84" width="28" height="34" rx="5" fill={d} opacity="0.16" />
          <circle cx="40" cy="101" r="2.8" fill={METAL} stroke={METAL_D} strokeWidth="1.3" />
          <circle cx="52" cy="101" r="2.8" fill={METAL} stroke={METAL_D} strokeWidth="1.3" />
          {/* counter divider */}
          <rect x="4" y="68" width="84" height="10" rx="5" fill={CREAM} stroke={d} strokeWidth="2" />
          {/* upper open dresser */}
          <rect x="10" y="6" width="72" height="62" rx="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="16" y="12" width="60" height="50" rx="6" fill={d} opacity="0.12" />
          {/* two display shelves */}
          <rect x="16" y="30" width="60" height="4" rx="2" fill={d} opacity="0.5" />
          <rect x="16" y="48" width="60" height="4" rx="2" fill={d} opacity="0.5" />
          {/* standing pretty plates (top shelf) */}
          <circle cx="30" cy="22" r="8" fill="#fff" stroke={STEEL_D} strokeWidth="1.5" />
          <circle cx="30" cy="22" r="4" fill={HEART} opacity="0.7" />
          <circle cx="62" cy="22" r="8" fill="#f5d76e" stroke="#caa320" strokeWidth="1.5" />
          {/* teapot + cups (mid shelf) */}
          <path d="M40 46 Q40 36 48 36 Q56 36 56 46 Z" fill="#86c06a" stroke="#5f8f49" strokeWidth="1.5" />
          <path d="M56 39 q5 0 5 4" fill="none" stroke="#5f8f49" strokeWidth="2" strokeLinecap="round" />
          <rect x="22" y="40" width="9" height="7" rx="2" fill="#e8806b" stroke="#b05a47" strokeWidth="1.3" />
          {/* little heart pediment */}
          <path d="M46 2 q-3-3-6 0 q-3 3 6 8 q9-5 6-8 q-3-3-6 0 Z" fill={HEART} />
        </svg>
      )
    },
  },

  // ── Range with hood ──────────────────────────────────────────────────────
  {
    kind: 'k2-range-hood-b',
    label: 'Range',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 104,
    h: 134,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 134">
          {/* hood */}
          <path d="M20 8 H84 Q88 8 88 12 L94 34 H10 L16 12 Q16 8 20 8 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="30" y="34" width="44" height="10" rx="4" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* hood light */}
          <ellipse cx="52" cy="44" rx="14" ry="3" fill="#fff3c4" opacity="0.7" />
          {/* gentle rising warmth */}
          <path d="M40 30 q-3-6 0-12 M52 30 q3-6 0-12 M64 30 q-3-6 0-12" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          {/* feet */}
          <rect x="16" y="124" width="10" height="8" rx="3" fill={DARK} />
          <rect x="78" y="124" width="10" height="8" rx="3" fill={DARK} />
          {/* cooktop slab */}
          <rect x="8" y="54" width="88" height="18" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          <circle cx="30" cy="63" r="7" fill={d} opacity="0.22" />
          <circle cx="30" cy="63" r="3.5" fill={DARK} />
          <circle cx="74" cy="63" r="7" fill={d} opacity="0.22" />
          <circle cx="74" cy="63" r="3.5" fill={DARK} />
          {/* oven body */}
          <rect x="10" y="72" width="84" height="54" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* control row */}
          <circle cx="24" cy="82" r="3.2" fill={STEEL} stroke={STEEL_D} strokeWidth="1.3" />
          <circle cx="40" cy="82" r="3.2" fill={STEEL} stroke={STEEL_D} strokeWidth="1.3" />
          <circle cx="64" cy="82" r="3.2" fill={STEEL} stroke={STEEL_D} strokeWidth="1.3" />
          <circle cx="80" cy="82" r="3.2" fill={STEEL} stroke={STEEL_D} strokeWidth="1.3" />
          {/* oven door window */}
          <rect x="20" y="94" width="64" height="26" rx="7" fill={DARK} opacity="0.82" />
          <rect x="24" y="98" width="56" height="18" rx="5" fill="#ffb84d" opacity="0.55" />
          {/* a little pie glowing inside */}
          <ellipse cx="52" cy="110" rx="12" ry="4" fill="#e6b06a" opacity="0.7" />
          {/* handle bar */}
          <rect x="18" y="89" width="68" height="5" rx="2.5" fill={METAL} stroke={METAL_D} strokeWidth="1.4" />
        </svg>
      )
    },
  },

  // ── Double sink ──────────────────────────────────────────────────────────
  {
    kind: 'k2-double-sink-b',
    label: 'Double sink',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 128,
    h: 86,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 128 86">
          {/* cabinet */}
          <rect x="8" y="28" width="112" height="54" rx="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="16" y="36" width="46" height="40" rx="5" fill={d} opacity="0.16" />
          <rect x="66" y="36" width="46" height="40" rx="5" fill={d} opacity="0.16" />
          <rect x="36" y="40" width="14" height="3.5" rx="1.7" fill={METAL} />
          <rect x="78" y="40" width="14" height="3.5" rx="1.7" fill={METAL} />
          {/* counter slab */}
          <rect x="4" y="18" width="120" height="12" rx="6" fill={CREAM} stroke="#cbbfa9" strokeWidth="2.5" />
          {/* twin basins */}
          <rect x="34" y="16" width="38" height="13" rx="5" fill={STEEL} stroke={STEEL_D} strokeWidth="2" />
          <rect x="76" y="16" width="38" height="13" rx="5" fill={STEEL} stroke={STEEL_D} strokeWidth="2" />
          <rect x="39" y="20" width="28" height="7" rx="3" fill={STEEL_D} opacity="0.55" />
          <rect x="81" y="20" width="28" height="7" rx="3" fill={STEEL_D} opacity="0.55" />
          {/* tall gooseneck faucet between basins */}
          <path d="M70 16 V8 Q70 3 76 3 Q86 3 86 12 Q86 16 82 16" fill="none" stroke={METAL} strokeWidth="4" strokeLinecap="round" />
          <rect x="62" y="12" width="8" height="4" rx="2" fill={METAL_D} />
          <rect x="86" y="14" width="8" height="4" rx="2" fill={METAL_D} />
          {/* a drip + a soap pump charm */}
          <circle cx="82" cy="20" r="1.6" fill={GLASS} />
          <rect x="18" y="6" width="9" height="12" rx="3" fill={HEART} stroke="#b85b73" strokeWidth="1.4" />
          <rect x="21" y="2" width="3" height="5" rx="1.5" fill="#b85b73" />
        </svg>
      )
    },
  },

  // ── Pantry cupboard (stocked open shelves) ──────────────────────────────
  {
    kind: 'k2-pantry-b',
    label: 'Pantry',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 86,
    h: 134,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 134">
          {/* feet */}
          <rect x="14" y="124" width="10" height="8" rx="3" fill={WOOD_D} />
          <rect x="62" y="124" width="10" height="8" rx="3" fill={WOOD_D} />
          {/* body */}
          <rect x="8" y="6" width="70" height="120" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* open interior */}
          <rect x="14" y="12" width="58" height="108" rx="7" fill={d} opacity="0.13" />
          {/* shelves */}
          <rect x="14" y="40" width="58" height="4" rx="2" fill={d} opacity="0.5" />
          <rect x="14" y="70" width="58" height="4" rx="2" fill={d} opacity="0.5" />
          <rect x="14" y="100" width="58" height="4" rx="2" fill={d} opacity="0.5" />
          {/* shelf 1: jars of preserves */}
          <rect x="20" y="24" width="11" height="16" rx="3" fill="#d6604d" stroke="#a8412f" strokeWidth="1.3" />
          <rect x="20" y="22" width="11" height="4" rx="2" fill={DARK} />
          <rect x="36" y="24" width="11" height="16" rx="3" fill="#f0b429" stroke="#caa320" strokeWidth="1.3" />
          <rect x="36" y="22" width="11" height="4" rx="2" fill={DARK} />
          <rect x="52" y="24" width="11" height="16" rx="3" fill="#b99fd6" stroke="#8d72b5" strokeWidth="1.3" />
          <rect x="52" y="22" width="11" height="4" rx="2" fill={DARK} />
          {/* shelf 2: canisters */}
          <rect x="22" y="52" width="14" height="18" rx="4" fill={CREAM} stroke={d} strokeWidth="1.3" />
          <rect x="22" y="50" width="14" height="4" rx="2" fill={WOOD} />
          <rect x="42" y="54" width="13" height="16" rx="4" fill="#86c06a" stroke="#5f8f49" strokeWidth="1.3" />
          <rect x="58" y="56" width="9" height="14" rx="3" fill="#e8806b" stroke="#b05a47" strokeWidth="1.3" />
          {/* shelf 3: stacked bowls + bottle */}
          <path d="M22 96 Q33 102 44 96 Z" fill="#fff" stroke={STEEL_D} strokeWidth="1.3" />
          <path d="M24 90 Q33 95 42 90 Z" fill={HEART} stroke="#b85b73" strokeWidth="1.3" />
          <rect x="52" y="82" width="9" height="18" rx="3" fill="#86c06a" stroke="#5f8f49" strokeWidth="1.3" />
          <rect x="54" y="78" width="5" height="6" rx="2" fill="#5f8f49" />
          {/* bottom: a little sack of flour */}
          <path d="M22 106 Q20 122 30 122 L46 122 Q56 122 54 106 Q44 110 38 106 Q32 110 22 106 Z" fill={CREAM} stroke={d} strokeWidth="1.5" />
          <path d="M32 113 h12" stroke={HEART} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Stand mixer on counter ───────────────────────────────────────────────
  {
    kind: 'k2-mixer-counter-b',
    label: 'Mixer',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7849f',
    w: 96,
    h: 86,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 86">
          {/* counter slab the mixer sits on */}
          <rect x="6" y="72" width="84" height="12" rx="6" fill={CREAM} stroke="#cbbfa9" strokeWidth="2.5" />
          {/* mixer base */}
          <path d="M20 70 Q20 76 32 76 L66 76 Q72 76 72 68 L70 60 L22 60 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* mixing bowl */}
          <path d="M24 60 Q24 73 42 73 Q60 73 60 60 Z" fill={METAL_L} stroke={METAL_D} strokeWidth="2.5" />
          <ellipse cx="42" cy="60" rx="18" ry="5" fill={METAL_D} opacity="0.4" />
          {/* batter peeking */}
          <ellipse cx="42" cy="60" rx="13" ry="3" fill="#fff0d4" />
          {/* upright arm */}
          <rect x="60" y="14" width="13" height="48" rx="5" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* motor head over bowl */}
          <path d="M22 14 H64 Q72 14 72 24 L72 33 Q72 39 64 39 L28 39 Q22 39 22 31 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* speed lever */}
          <rect x="66" y="44" width="9" height="5" rx="2.5" fill={d} opacity="0.5" />
          {/* beater */}
          <path d="M34 39 L32 54 M44 39 L46 54" stroke={METAL} strokeWidth="3" strokeLinecap="round" />
          {/* shine + heart logo */}
          <ellipse cx="34" cy="24" rx="6" ry="8" fill="#fff" opacity="0.25" />
          <path d="M52 24 q-2-2-4 0 q-2 2 4 5 q6-3 4-5 q-2-2-4 0 Z" fill="#fff" opacity="0.7" />
        </svg>
      )
    },
  },

  // ── Hanging pots rack (WALL) ─────────────────────────────────────────────
  {
    kind: 'k2-pots-rack-b',
    label: 'Pots rack',
    category: 'kitchen',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 110,
    h: 72,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 72">
          {/* mounting brackets */}
          <rect x="14" y="6" width="6" height="12" rx="2" fill={d} />
          <rect x="90" y="6" width="6" height="12" rx="2" fill={d} />
          {/* the rail */}
          <rect x="8" y="16" width="94" height="9" rx="4.5" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* hooks */}
          <path d="M28 25 q0 5 4 5 M52 25 q0 5 4 5 M76 25 q0 5 4 5" fill="none" stroke={METAL_D} strokeWidth="2" strokeLinecap="round" />
          {/* copper saucepan */}
          <path d="M18 32 L21 52 Q21 56 26 56 L40 56 Q45 56 45 52 L48 32 Z" fill={COPPER} stroke={COPPER_D} strokeWidth="2.5" />
          <rect x="2" y="34" width="18" height="5" rx="2.5" fill={DARK} />
          <ellipse cx="33" cy="32" rx="15" ry="3.5" fill={COPPER_D} opacity="0.5" />
          {/* hanging frying pan */}
          <ellipse cx="62" cy="44" rx="13" ry="13" fill="#3f3a36" stroke="#262320" strokeWidth="2.5" />
          <ellipse cx="62" cy="44" rx="8" ry="8" fill="#55504a" />
          <rect x="56" y="30" width="6" height="6" rx="2" fill={WOOD} />
          {/* small copper pot */}
          <path d="M76 34 L78 50 Q78 54 82 54 L92 54 Q96 54 96 50 L98 34 Z" fill={COPPER} stroke={COPPER_D} strokeWidth="2.5" />
          <rect x="98" y="36" width="10" height="4.5" rx="2" fill={DARK} />
          {/* a hanging garlic charm */}
          <ellipse cx="50" cy="36" rx="3.5" ry="5" fill="#f3ead8" stroke="#cbbfa9" strokeWidth="1.2" />
          <path d="M50 31 q0-4 2-5" fill="none" stroke="#86c06a" strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // ── Spice shelf (WALL) ───────────────────────────────────────────────────
  {
    kind: 'k2-spice-shelf-b',
    label: 'Spice shelf',
    category: 'kitchen',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 90,
    h: 64,
    render: (p) => {
      const d = sh(p.color)
      const jar = (x: number, c: string, cd: string) => (
        <g key={x}>
          <rect x={x} y={24} width={11} height={18} rx={3} fill={c} stroke={cd} strokeWidth="1.4" />
          <rect x={x + 2} y={19} width={7} height={6} rx={2} fill={WOOD} />
          <rect x={x + 2.5} y={32} width={6} height={7} rx={2} fill="#fff" opacity="0.35" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 64">
          {/* back board with scalloped top */}
          <path d="M8 16 Q8 8 16 8 H74 Q82 8 82 16 V52 Q82 56 78 56 H12 Q8 56 8 52 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* hanging holes */}
          <circle cx="20" cy="14" r="2" fill={d} opacity="0.5" />
          <circle cx="70" cy="14" r="2" fill={d} opacity="0.5" />
          {/* two shelf lips */}
          <rect x="12" y="42" width="66" height="4.5" rx="2" fill={d} opacity="0.5" />
          <rect x="12" y="50" width="66" height="4.5" rx="2" fill={d} opacity="0.5" />
          {/* spice jars */}
          {jar(16, '#d6604d', '#a8412f')}
          {jar(31, '#f0b429', '#caa320')}
          {jar(46, '#c98a5e', '#9a663f')}
          {jar(61, '#b99fd6', '#8d72b5')}
          {/* a tiny heart cutout */}
          <path d="M45 26 q-2-2-4 0 q-2 2 4 5 q6-3 4-5 q-2-2-4 0 Z" fill={CREAM} opacity="0.6" />
        </svg>
      )
    },
  },

  // ── Fruit basket on counter ──────────────────────────────────────────────
  {
    kind: 'k2-fruit-basket-b',
    label: 'Fruit basket',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d99a5e',
    w: 92,
    h: 80,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 80">
          {/* counter slab */}
          <rect x="6" y="68" width="80" height="10" rx="5" fill={CREAM} stroke="#cbbfa9" strokeWidth="2" />
          {/* heaped fruit (drawn behind rim) */}
          <circle cx="30" cy="42" r="11" fill="#d6604d" stroke="#a8412f" strokeWidth="1.5" />
          <circle cx="50" cy="40" r="12" fill="#86c06a" stroke="#5f8f49" strokeWidth="1.5" />
          <circle cx="68" cy="44" r="9" fill="#f0b429" stroke="#caa320" strokeWidth="1.5" />
          <circle cx="40" cy="30" r="8" fill="#e8806b" stroke="#b05a47" strokeWidth="1.5" />
          <circle cx="58" cy="29" r="7" fill="#b99fd6" stroke="#8d72b5" strokeWidth="1.5" />
          {/* leaves + a stem */}
          <path d="M40 22 Q44 15 50 19 Q46 23 40 22 Z" fill="#86c06a" stroke="#5f8f49" strokeWidth="1.2" />
          <path d="M50 28 V22" stroke="#5f8f49" strokeWidth="2" strokeLinecap="round" />
          {/* banana arching over */}
          <path d="M22 36 Q14 28 24 26 Q24 33 32 36 Z" fill="#f0d050" stroke="#caa320" strokeWidth="1.5" />
          {/* woven basket */}
          <path d="M10 48 Q46 70 82 48 L76 64 Q46 80 16 64 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="46" cy="48" rx="36" ry="9" fill="none" stroke={d} strokeWidth="2.5" />
          {/* weave lines */}
          <path d="M20 53 Q46 64 72 53 M16 58 Q46 70 76 58" fill="none" stroke={d} strokeWidth="1.5" opacity="0.45" />
          <path d="M30 50 V66 M46 51 V69 M62 50 V66" stroke={d} strokeWidth="1.5" opacity="0.45" />
        </svg>
      )
    },
  },

  // ── Bread box ────────────────────────────────────────────────────────────
  {
    kind: 'k2-bread-box-b',
    label: 'Bread box',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 96,
    h: 64,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 64">
          {/* counter shadow */}
          <ellipse cx="48" cy="58" rx="40" ry="4" fill={DARK} opacity="0.12" />
          {/* rounded roll-top body */}
          <path d="M10 56 V30 Q10 12 48 12 Q86 12 86 30 V56 Q86 58 84 58 H12 Q10 58 10 56 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* roll-top ribs */}
          <path d="M22 14 Q22 30 22 56 M34 12.5 V56 M48 12 V56 M62 12.5 V56 M74 14 Q74 30 74 56"
            stroke={d} strokeWidth="1.5" opacity="0.32" />
          {/* front door panel */}
          <rect x="20" y="34" width="56" height="22" rx="6" fill={d} opacity="0.16" />
          {/* pull handle */}
          <rect x="38" y="42" width="20" height="5" rx="2.5" fill={METAL} stroke={METAL_D} strokeWidth="1.4" />
          {/* a loaf peeking from the open side */}
          <path d="M62 26 Q62 16 74 16 Q86 18 86 30 V36 H62 Z" fill="#e6b06a" stroke="#c08a3e" strokeWidth="2" />
          <path d="M67 22 l4 5 M73 20 l4 5 M79 22 l3 4" stroke="#c08a3e" strokeWidth="1.6" strokeLinecap="round" />
          {/* little stenciled label */}
          <rect x="30" y="20" width="22" height="9" rx="3" fill={CREAM} stroke={d} strokeWidth="1.3" />
          <path d="M34 24.5 h14" stroke={HEART} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Cookie jar (on a little shelf) ───────────────────────────────────────
  {
    kind: 'k2-cookie-jar-b',
    label: 'Cookie jar',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 70,
    h: 86,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 86">
          {/* little shelf */}
          <rect x="6" y="74" width="58" height="8" rx="4" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
          <path d="M12 82 l4 4 M58 82 l-4 4" stroke={WOOD_D} strokeWidth="2" strokeLinecap="round" />
          {/* belly jar */}
          <path d="M14 36 Q10 74 35 74 Q60 74 56 36 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* a soft band for a face / label */}
          <ellipse cx="35" cy="52" rx="20" ry="13" fill="#fff" opacity="0.18" />
          {/* cookies stacked inside (peeking at top) */}
          <ellipse cx="35" cy="36" rx="22" ry="6" fill="#d8a566" stroke="#b07a4e" strokeWidth="1.5" />
          <circle cx="28" cy="35" r="1.6" fill="#6b4a2e" />
          <circle cx="38" cy="34" r="1.6" fill="#6b4a2e" />
          <circle cx="44" cy="36" r="1.6" fill="#6b4a2e" />
          {/* lid */}
          <ellipse cx="35" cy="32" rx="24" ry="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="35" cy="30" rx="24" ry="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          <circle cx="35" cy="24" r="5" fill={d} />
          <path d="M35 19 q3-4 0-7" fill="none" stroke="#86c06a" strokeWidth="2" strokeLinecap="round" />
          {/* sweet face */}
          <circle cx="28" cy="50" r="2" fill={d} opacity="0.7" />
          <circle cx="42" cy="50" r="2" fill={d} opacity="0.7" />
          <path d="M29 56 Q35 60 41 56" fill="none" stroke={d} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <circle cx="24" cy="55" r="2.5" fill={HEART} opacity="0.55" />
          <circle cx="46" cy="55" r="2.5" fill={HEART} opacity="0.55" />
        </svg>
      )
    },
  },

  // ── Dishwasher ───────────────────────────────────────────────────────────
  {
    kind: 'k2-dishwasher-b',
    label: 'Dishwasher',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#9aa7b0',
    w: 84,
    h: 120,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 120">
          {/* feet */}
          <rect x="14" y="112" width="9" height="7" rx="3" fill={DARK} />
          <rect x="61" y="112" width="9" height="7" rx="3" fill={DARK} />
          {/* body */}
          <rect x="8" y="6" width="68" height="108" rx="11" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* top control strip */}
          <rect x="14" y="12" width="56" height="12" rx="5" fill={d} opacity="0.2" />
          <circle cx="22" cy="18" r="2.2" fill="#7ad17a" />
          <rect x="30" y="16" width="8" height="4" rx="2" fill={STEEL} />
          <rect x="42" y="16" width="8" height="4" rx="2" fill={STEEL} />
          <circle cx="62" cy="18" r="2.6" fill={STEEL} stroke={STEEL_D} strokeWidth="1.2" />
          {/* big door panel */}
          <rect x="14" y="28" width="56" height="80" rx="8" fill={d} opacity="0.14" />
          {/* round window showing sudsy dishes */}
          <circle cx="42" cy="62" r="20" fill={GLASS} opacity="0.6" stroke={d} strokeWidth="2" />
          <ellipse cx="42" cy="70" rx="14" ry="4" fill="#fff" opacity="0.5" />
          <ellipse cx="36" cy="58" rx="5" ry="9" fill="#fff" stroke={STEEL_D} strokeWidth="1.3" />
          <ellipse cx="48" cy="58" rx="5" ry="9" fill="#f5d76e" stroke="#caa320" strokeWidth="1.3" />
          {/* bubbles */}
          <circle cx="30" cy="50" r="2.4" fill="#fff" opacity="0.85" />
          <circle cx="54" cy="52" r="3" fill="#fff" opacity="0.8" />
          <circle cx="50" cy="46" r="1.8" fill="#fff" opacity="0.8" />
          {/* long bar handle */}
          <rect x="18" y="100" width="48" height="5" rx="2.5" fill={METAL} stroke={METAL_D} strokeWidth="1.4" />
        </svg>
      )
    },
  },

  // ── Trash bin (pedal) ────────────────────────────────────────────────────
  {
    kind: 'k2-trash-bin-b',
    label: 'Trash bin',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 60,
    h: 88,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 60 88">
          {/* shadow */}
          <ellipse cx="30" cy="82" rx="22" ry="4" fill={DARK} opacity="0.12" />
          {/* tapered body */}
          <path d="M12 26 L16 80 Q16 82 18 82 L42 82 Q44 82 44 80 L48 26 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* vertical seams */}
          <path d="M24 26 L23 80 M30 26 L30 80 M36 26 L37 80" stroke={d} strokeWidth="1.3" opacity="0.3" />
          {/* lid */}
          <rect x="8" y="18" width="44" height="10" rx="5" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="30" cy="18" rx="22" ry="5" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* lid push tab */}
          <rect x="24" y="11" width="12" height="6" rx="3" fill={d} opacity="0.6" />
          {/* pedal at base */}
          <rect x="44" y="74" width="12" height="5" rx="2.5" fill={STEEL} stroke={STEEL_D} strokeWidth="1.3" />
          {/* a recycle-ish heart leaf badge */}
          <circle cx="30" cy="52" r="9" fill="#fff" opacity="0.85" />
          <path d="M30 49 q-2.5-2.5-5 0 q-2.5 2.5 5 6 q7.5-3.5 5-6 q-2.5-2.5-5 0 Z" fill={HEART} />
          {/* tiny shine */}
          <rect x="18" y="34" width="4" height="36" rx="2" fill="#fff" opacity="0.18" />
        </svg>
      )
    },
  },

  // ── Tea cart / trolley ───────────────────────────────────────────────────
  {
    kind: 'k2-tea-cart-b',
    label: 'Tea cart',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 88,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 88 96">
          {/* wheels */}
          <circle cx="22" cy="86" r="7" fill={DARK} />
          <circle cx="66" cy="86" r="7" fill={DARK} />
          <circle cx="22" cy="86" r="2.6" fill={METAL} />
          <circle cx="66" cy="86" r="2.6" fill={METAL} />
          {/* legs */}
          <rect x="19" y="30" width="5" height="52" rx="2.5" fill={WOOD} stroke={WOOD_D} strokeWidth="1.4" />
          <rect x="64" y="30" width="5" height="52" rx="2.5" fill={WOOD} stroke={WOOD_D} strokeWidth="1.4" />
          {/* two trays */}
          <rect x="10" y="26" width="68" height="9" rx="4" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="10" y="58" width="68" height="9" rx="4" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* push handle */}
          <path d="M78 26 q6 0 6 7 V48" fill="none" stroke={WOOD} strokeWidth="4" strokeLinecap="round" />
          {/* teapot on top */}
          <path d="M30 26 Q26 12 40 12 Q54 12 50 26 Z" fill="#e8806b" stroke="#b05a47" strokeWidth="2" />
          <path d="M50 16 q6 0 6 6" fill="none" stroke="#b05a47" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M30 18 q-6 0-6 5" fill="none" stroke="#b05a47" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="12" r="3" fill="#b05a47" />
          {/* steam */}
          <path d="M40 8 q-3-4 0-7" fill="none" stroke="#cfd8dc" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          {/* cake on lower tray */}
          <path d="M52 50 L50 58 L66 58 L64 50 Z" fill="#fff" stroke={d} strokeWidth="1.4" />
          <path d="M52 50 L64 50 L63 46 Q58 50 53 46 Z" fill={HEART} />
          <circle cx="58" cy="44" r="2.2" fill="#d6604d" />
        </svg>
      )
    },
  },

  // ── Apron on a wall peg (WALL) ───────────────────────────────────────────
  {
    kind: 'k2-apron-peg-b',
    label: 'Apron',
    category: 'kitchen',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 60,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 60 96">
          {/* wall peg */}
          <rect x="26" y="6" width="8" height="6" rx="2" fill={WOOD_D} />
          <circle cx="30" cy="8" r="3" fill={WOOD} stroke={WOOD_D} strokeWidth="1.3" />
          {/* neck loop */}
          <path d="M22 14 Q30 4 38 14" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round" />
          {/* bib */}
          <path d="M22 14 L20 34 H40 L38 14 Q30 18 22 14 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* waist ties */}
          <path d="M20 34 q-12 2-14 12 M40 34 q12 2 14 12" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round" />
          {/* skirt */}
          <path d="M16 34 Q10 80 16 86 L44 86 Q50 80 44 34 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* pocket */}
          <rect x="20" y="56" width="20" height="14" rx="4" fill={d} opacity="0.18" />
          <path d="M20 56 H40" stroke={d} strokeWidth="1.5" opacity="0.4" />
          {/* polka dots + a heart */}
          <circle cx="24" cy="46" r="2" fill="#fff" opacity="0.75" />
          <circle cx="36" cy="48" r="2" fill="#fff" opacity="0.75" />
          <circle cx="30" cy="76" r="2" fill="#fff" opacity="0.75" />
          <path d="M30 24 q-2-2-4 0 q-2 2 4 5 q6-3 4-5 q-2-2-4 0 Z" fill="#fff" opacity="0.85" />
        </svg>
      )
    },
  },

  // ── Cake stand under glass dome ──────────────────────────────────────────
  {
    kind: 'k2-cake-stand-b',
    label: 'Cake dome',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 84,
    h: 80,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 80">
          {/* pedestal */}
          <rect x="37" y="58" width="10" height="12" rx="3" fill={d} opacity="0.5" />
          <ellipse cx="42" cy="72" rx="22" ry="6" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* plate */}
          <ellipse cx="42" cy="58" rx="30" ry="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* the cake (fixed, sweet) */}
          <path d="M24 54 L26 40 Q26 38 28 38 L56 38 Q58 38 58 40 L60 54 Z" fill="#fff0d4" stroke="#e0c79a" strokeWidth="1.5" />
          {/* frosting drips */}
          <path d="M24 44 Q30 50 36 44 Q42 50 48 44 Q54 50 60 44 L60 40 L24 40 Z" fill={HEART} stroke="#b85b73" strokeWidth="1.3" />
          {/* cherry */}
          <circle cx="42" cy="34" r="4" fill="#d6604d" stroke="#a8412f" strokeWidth="1.3" />
          <path d="M42 30 q3-4 0-6" fill="none" stroke="#5f8f49" strokeWidth="1.6" strokeLinecap="round" />
          {/* glass dome */}
          <path d="M16 54 Q16 18 42 18 Q68 18 68 54" fill={GLASS} opacity="0.32" stroke={d} strokeWidth="2.5" />
          <circle cx="42" cy="14" r="4" fill={d} />
          {/* dome shine */}
          <path d="M28 50 Q28 26 42 22" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
        </svg>
      )
    },
  },

  // ── Knife block ──────────────────────────────────────────────────────────
  {
    kind: 'k2-knife-block-b',
    label: 'Knife block',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 64,
    h: 80,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 80">
          {/* counter slab */}
          <rect x="4" y="68" width="56" height="9" rx="4" fill={CREAM} stroke="#cbbfa9" strokeWidth="2" />
          {/* slanted wood block */}
          <path d="M16 70 L20 26 Q20 22 24 22 L52 22 Q56 22 55 28 L50 70 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* slots */}
          <path d="M27 30 H50 M26 38 H49 M25 46 H48 M24 54 H47" stroke={d} strokeWidth="2" opacity="0.4" strokeLinecap="round" />
          {/* knife handles poking out */}
          <rect x="22" y="6" width="6" height="22" rx="3" fill={DARK} transform="rotate(-6 25 17)" />
          <rect x="32" y="4" width="6" height="22" rx="3" fill="#6b4a2e" transform="rotate(-4 35 15)" />
          <rect x="42" y="8" width="6" height="20" rx="3" fill={DARK} transform="rotate(-3 45 18)" />
          {/* rivets */}
          <circle cx="25" cy="16" r="1.3" fill={METAL} />
          <circle cx="35" cy="14" r="1.3" fill={METAL} />
          {/* wood grain */}
          <path d="M24 60 Q34 58 48 60" fill="none" stroke={d} strokeWidth="1.3" opacity="0.3" />
        </svg>
      )
    },
  },
]
