import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * BATH2 — a SECOND set of Bluey-inspired flat-vector bathroom stickers, leaning
 * cozy, pastel and fairy-tale-sweet for a 10-year-old's dollhouse. Every `kind`
 * is suffixed '-b' so it stays globally unique alongside the first BATH set.
 *
 * The MAIN body uses p.color (recolorable); secondary accents (chrome, water,
 * porcelain, wood, leaves) are fixed warm tones so the family feels cohesive.
 * One flat fill per shape + a slightly darker outline (sh()) for gentle
 * definition, generous corner radii, a charming tiny detail on each, and
 * bottom-anchored drawing so floor pieces "sit" on the floor.
 */

/** A darker shade of a #rrggbb hex, for outlines + gentle depth. */
function sh(hex: string, k = 0.72): string {
  const n = hex.replace('#', '')
  const r = Math.round(parseInt(n.slice(0, 2), 16) * k)
  const g = Math.round(parseInt(n.slice(2, 4), 16) * k)
  const b = Math.round(parseInt(n.slice(4, 6), 16) * k)
  const h = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${h(r)}${h(g)}${h(b)}`
}

/** A lighter tint of a #rrggbb hex, for highlights. */
function ti(hex: string, k = 0.4): string {
  const n = hex.replace('#', '')
  const mix = (v: number) => Math.round(v + (255 - v) * k)
  const h = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${h(mix(parseInt(n.slice(0, 2), 16)))}${h(mix(parseInt(n.slice(2, 4), 16)))}${h(mix(parseInt(n.slice(4, 6), 16)))}`
}

// Shared fixed accents so the bathroom family feels cohesive.
const PORC = '#fbfdff' // porcelain white
const PORC_D = '#cdd7df'
const PORC_SH = '#e8eef3'
const CHROME = '#bcc7cf'
const CHROME_D = '#8b97a1'
const WATER = '#8ed3e8'
const WATER_D = '#5bb6d2'
const WOOD = '#c08a55'
const WOOD_D = '#8a5d34'
const WOOD_L = '#d6a878'
const LEAF = '#7cc05c'
const LEAF_D = '#4d8a39'
const LEAF_L = '#9bd47e'
const PINK = '#f3c0d4'
const PINK_D = '#d68fae'
const GOLD = '#f3d06a'
const GOLD_D = '#c9a226'

/** Soft floor shadow to ground a floor piece. */
const Ground = ({ cx, cy, rx, ry = 5 }: { cx: number; cy: number; rx: number; ry?: number }) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#000000" fillOpacity="0.1" />
)

export const BATH2: RoomStickerDef[] = [
  // ── 1. Clawfoot tub ──────────────────────────────────────────────────────
  {
    kind: 'tub-clawfoot-b',
    label: 'Clawfoot Tub',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 144,
    h: 100,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.45)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 144 100">
          <Ground cx={72} cy={94} rx={60} />
          {/* ornate gold feet */}
          <path d="M26 84 q-7 2 -7 9 q0 4 7 4 q7 0 7 -4 q0 -7 -7 -9 Z" fill={GOLD} stroke={GOLD_D} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M118 84 q-7 2 -7 9 q0 4 7 4 q7 0 7 -4 q0 -7 -7 -9 Z" fill={GOLD} stroke={GOLD_D} strokeWidth="2.5" strokeLinejoin="round" />
          {/* outer tub body (main color), rolled-rim slipper shape */}
          <path
            d="M12 44 Q12 30 26 30 L118 30 Q132 30 132 44 L132 54 Q132 86 96 86 L48 86 Q12 86 12 54 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* rolled rim highlight */}
          <path d="M18 40 Q18 36 24 36 L120 36 Q126 36 126 40" fill="none" stroke={hi} strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          {/* water + bubbles */}
          <path d="M22 44 H118 Q120 44 120 48 Q120 78 92 78 L52 78 Q24 78 24 48 Q24 44 22 44 Z" fill={WATER} stroke={WATER_D} strokeWidth="2" />
          <circle cx="46" cy="46" r="9" fill="#fff" stroke={PORC_D} strokeWidth="1.5" />
          <circle cx="64" cy="43" r="11" fill="#fff" stroke={PORC_D} strokeWidth="1.5" />
          <circle cx="84" cy="45" r="9" fill="#fff" stroke={PORC_D} strokeWidth="1.5" />
          <circle cx="100" cy="47" r="7" fill="#fff" stroke={PORC_D} strokeWidth="1.5" />
          <circle cx="74" cy="26" r="3.5" fill="#fff" stroke={PORC_D} strokeWidth="1.3" />
          <circle cx="88" cy="30" r="2.5" fill="#fff" stroke={PORC_D} strokeWidth="1.3" />
          {/* gooseneck faucet */}
          <path d="M126 30 V20 Q126 12 118 12 Q110 12 110 20 V26" fill="none" stroke={CHROME_D} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="126" cy="34" r="4" fill={CHROME} stroke={CHROME_D} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── 2. Corner shower ─────────────────────────────────────────────────────
  {
    kind: 'shower-corner-b',
    label: 'Corner Shower',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7fb6d6',
    w: 104,
    h: 152,
    render: (p) => {
      const o = sh(p.color)
      const glass = ti(p.color, 0.6)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 152">
          <Ground cx={52} cy={146} rx={44} />
          {/* quarter-round tray */}
          <path d="M10 128 H94 V144 H10 Z" fill={PORC} stroke={PORC_D} strokeWidth="3" strokeLinejoin="round" />
          {/* curved glass enclosure (main color frame) */}
          <path d="M14 128 V40 Q14 12 52 12 Q90 12 90 40 V128" fill={glass} fillOpacity="0.5" stroke={p.color} strokeWidth="7" strokeLinejoin="round" />
          {/* center door seam */}
          <line x1="52" y1="14" x2="52" y2="128" stroke={o} strokeWidth="2.5" opacity="0.55" />
          {/* glass sheen */}
          <path d="M30 30 Q22 78 30 120" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
          <path d="M70 30 Q64 70 70 118" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
          {/* round rain head */}
          <circle cx="52" cy="26" r="11" fill={CHROME} stroke={CHROME_D} strokeWidth="2.5" />
          <circle cx="48" cy="24" r="1.6" fill={CHROME_D} />
          <circle cx="56" cy="24" r="1.6" fill={CHROME_D} />
          <circle cx="52" cy="28" r="1.6" fill={CHROME_D} />
          {/* water rain */}
          <line x1="46" y1="40" x2="44" y2="54" stroke={WATER_D} strokeWidth="3" strokeLinecap="round" />
          <line x1="52" y1="41" x2="52" y2="56" stroke={WATER_D} strokeWidth="3" strokeLinecap="round" />
          <line x1="58" y1="40" x2="60" y2="54" stroke={WATER_D} strokeWidth="3" strokeLinecap="round" />
          {/* door handle */}
          <rect x="58" y="70" width="6" height="22" rx="3" fill={CHROME} stroke={CHROME_D} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── 3. Vanity with round mirror ──────────────────────────────────────────
  {
    kind: 'vanity-round-mirror-b',
    label: 'Vanity & Mirror',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c08a55',
    w: 110,
    h: 150,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.32)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 150">
          <Ground cx={55} cy={144} rx={46} />
          {/* round mirror frame on stem */}
          <line x1="55" y1="58" x2="55" y2="70" stroke={o} strokeWidth="4" strokeLinecap="round" />
          <circle cx="55" cy="32" r="28" fill={p.color} stroke={o} strokeWidth="3" />
          <circle cx="55" cy="32" r="21" fill="#dff0f5" stroke={sh('#dff0f5')} strokeWidth="2" />
          <path d="M44 20 Q36 32 46 46" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          <path d="M53 18 Q47 28 51 40" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          {/* vanity cabinet body (main color) */}
          <rect x="14" y="78" width="82" height="58" rx="10" fill={p.color} stroke={o} strokeWidth="3" />
          {/* counter top */}
          <rect x="10" y="72" width="90" height="12" rx="6" fill={hi} stroke={o} strokeWidth="3" />
          {/* basin bowl on top */}
          <ellipse cx="55" cy="72" rx="16" ry="6" fill={PORC} stroke={PORC_D} strokeWidth="2.5" />
          {/* two drawers + heart knobs */}
          <line x1="55" y1="84" x2="55" y2="130" stroke={o} strokeWidth="2" opacity="0.5" />
          <line x1="18" y1="108" x2="92" y2="108" stroke={o} strokeWidth="2" opacity="0.4" />
          <path d="M35 96 q-3 -4 -6 0 q-3 4 6 8 q9 -4 6 -8 q-3 -4 -6 0 Z" fill={GOLD} stroke={GOLD_D} strokeWidth="1.5" />
          <path d="M75 96 q-3 -4 -6 0 q-3 4 6 8 q9 -4 6 -8 q-3 -4 -6 0 Z" fill={GOLD} stroke={GOLD_D} strokeWidth="1.5" />
          <circle cx="32" cy="122" r="3" fill={GOLD} stroke={GOLD_D} strokeWidth="1.5" />
          <circle cx="78" cy="122" r="3" fill={GOLD} stroke={GOLD_D} strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // ── 4. Towel ladder ──────────────────────────────────────────────────────
  {
    kind: 'towel-ladder-b',
    label: 'Towel Ladder',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6a878',
    w: 80,
    h: 150,
    render: (p) => {
      const o = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 150">
          <Ground cx={40} cy={144} rx={32} />
          {/* leaning rails */}
          <rect x="16" y="8" width="8" height="136" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(-5 20 76)" />
          <rect x="56" y="8" width="8" height="136" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(5 60 76)" />
          {/* rungs */}
          <rect x="18" y="34" width="44" height="6" rx="3" fill={p.color} stroke={o} strokeWidth="2" />
          <rect x="17" y="66" width="46" height="6" rx="3" fill={p.color} stroke={o} strokeWidth="2" />
          <rect x="16" y="98" width="48" height="6" rx="3" fill={p.color} stroke={o} strokeWidth="2" />
          {/* draped towels over two rungs */}
          <path d="M22 34 h22 a3 3 0 0 1 3 3 v40 a3 3 0 0 1 -3 3 h-22 a3 3 0 0 1 -3 -3 v-40 a3 3 0 0 1 3 -3 Z" fill={PINK} stroke={PINK_D} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="20" y="50" width="28" height="6" rx="3" fill="#fff" opacity="0.7" />
          <path d="M38 66 h22 a3 3 0 0 1 3 3 v34 a3 3 0 0 1 -3 3 h-22 a3 3 0 0 1 -3 -3 v-34 a3 3 0 0 1 3 -3 Z" fill={WATER} stroke={WATER_D} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="36" y="80" width="28" height="6" rx="3" fill="#fff" opacity="0.7" />
        </svg>
      )
    },
  },

  // ── 5. Bath caddy (tray across tub) ──────────────────────────────────────
  {
    kind: 'bath-caddy-tray-b',
    label: 'Bath Caddy',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c08a55',
    w: 120,
    h: 70,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 70">
          <Ground cx={60} cy={64} rx={50} ry={5} />
          {/* tray plank */}
          <rect x="8" y="44" width="104" height="16" rx="6" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="14" y="48" width="92" height="4" rx="2" fill={hi} opacity="0.7" />
          {/* a folded washcloth */}
          <rect x="14" y="30" width="22" height="16" rx="4" fill={PINK} stroke={PINK_D} strokeWidth="2.5" />
          <line x1="16" y1="38" x2="34" y2="38" stroke="#fff" strokeWidth="2" opacity="0.7" />
          {/* candle with flame */}
          <rect x="46" y="22" width="14" height="24" rx="4" fill={GOLD} stroke={GOLD_D} strokeWidth="2.5" />
          <path d="M53 22 q4 -6 0 -10 q-4 4 0 10 Z" fill="#ff8a4a" stroke="#e0682a" strokeWidth="1.5" strokeLinejoin="round" />
          {/* little book */}
          <path d="M68 32 q8 -6 18 0 v14 q-9 -5 -18 0 Z" fill={WATER} stroke={WATER_D} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="77" y1="30" x2="77" y2="44" stroke={WATER_D} strokeWidth="2" opacity="0.6" />
          {/* glass of soap with a bubble */}
          <path d="M94 28 h14 l-2 18 h-10 Z" fill={ti(WATER, 0.5)} stroke={WATER_D} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="101" cy="24" r="3" fill="#fff" stroke={PORC_D} strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // ── 6. Bathroom scale ────────────────────────────────────────────────────
  {
    kind: 'scale-bath-b',
    label: 'Scale',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 78,
    h: 56,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.35)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 56">
          <Ground cx={39} cy={50} rx={30} ry={5} />
          {/* little feet */}
          <rect x="14" y="42" width="8" height="8" rx="3" fill={CHROME} stroke={CHROME_D} strokeWidth="2" />
          <rect x="56" y="42" width="8" height="8" rx="3" fill={CHROME} stroke={CHROME_D} strokeWidth="2" />
          {/* platform (main color) */}
          <rect x="8" y="18" width="62" height="28" rx="10" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="12" y="22" width="54" height="6" rx="3" fill={hi} opacity="0.7" />
          {/* round dial window with smiley needle */}
          <circle cx="39" cy="34" r="11" fill={PORC} stroke={o} strokeWidth="2.5" />
          <path d="M39 34 l5 -6" stroke="#e0682a" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="39" cy="34" r="2" fill={o} />
          <circle cx="34" cy="31" r="1.2" fill={o} />
          <circle cx="44" cy="31" r="1.2" fill={o} />
        </svg>
      )
    },
  },

  // ── 7. Laundry hamper (lidded) ───────────────────────────────────────────
  {
    kind: 'laundry-hamper-b',
    label: 'Laundry Hamper',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 80,
    h: 110,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 110">
          <Ground cx={40} cy={104} rx={32} />
          {/* barrel body (main color) */}
          <path d="M14 36 h52 l-4 64 a5 5 0 0 1 -5 5 H23 a5 5 0 0 1 -5 -5 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          {/* woven bands */}
          <line x1="15" y1="52" x2="65" y2="52" stroke={o} strokeWidth="2" opacity="0.4" />
          <line x1="16" y1="70" x2="64" y2="70" stroke={o} strokeWidth="2" opacity="0.4" />
          <line x1="17" y1="88" x2="63" y2="88" stroke={o} strokeWidth="2" opacity="0.4" />
          <line x1="30" y1="40" x2="28" y2="100" stroke={o} strokeWidth="1.8" opacity="0.3" />
          <line x1="50" y1="40" x2="52" y2="100" stroke={o} strokeWidth="1.8" opacity="0.3" />
          {/* domed lid */}
          <path d="M10 36 q30 -22 60 0 Z" fill={hi} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <rect x="8" y="32" width="64" height="8" rx="4" fill={p.color} stroke={o} strokeWidth="3" />
          {/* lid knob */}
          <circle cx="40" cy="20" r="5" fill={GOLD} stroke={GOLD_D} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── 8. Bath rug (flat, floor) ────────────────────────────────────────────
  {
    kind: 'bath-rug-cloud-b',
    label: 'Bath Rug',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f3c0d4',
    w: 128,
    h: 58,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.4)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 128 58">
          {/* cloud-scalloped fluffy rug */}
          <path
            d="M22 44 q-14 0 -14 -12 q0 -10 10 -10 q0 -12 14 -12 q6 -10 18 -6 q8 -8 18 -2 q12 -4 18 6 q14 -2 16 10 q12 0 12 12 q0 14 -16 14 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* fluffy inner ring */}
          <path d="M30 38 q40 -16 70 0" fill="none" stroke={hi} strokeWidth="3" strokeDasharray="5 5" opacity="0.8" />
          {/* tiny texture dots */}
          <circle cx="50" cy="34" r="2.5" fill={hi} opacity="0.7" />
          <circle cx="64" cy="30" r="2.5" fill={hi} opacity="0.7" />
          <circle cx="78" cy="34" r="2.5" fill={hi} opacity="0.7" />
        </svg>
      )
    },
  },

  // ── 9. Toothbrush cup shelf (wall) ───────────────────────────────────────
  {
    kind: 'tooth-cup-shelf-b',
    label: 'Cup Shelf',
    category: 'bath',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#d6a878',
    w: 88,
    h: 86,
    render: (p) => {
      const o = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 88 86">
          {/* toothbrushes poking up */}
          <rect x="30" y="22" width="5" height="36" rx="2.5" fill="#e8806b" stroke={sh('#e8806b')} strokeWidth="2" />
          <rect x="28" y="16" width="9" height="8" rx="3" fill={GOLD} stroke={GOLD_D} strokeWidth="1.5" />
          <rect x="40" y="26" width="5" height="32" rx="2.5" fill={WATER} stroke={WATER_D} strokeWidth="2" />
          <rect x="38" y="20" width="9" height="8" rx="3" fill={PINK} stroke={PINK_D} strokeWidth="1.5" />
          {/* cup on the shelf */}
          <path d="M24 50 h28 l-3 16 a3 3 0 0 1 -3 3 H30 a3 3 0 0 1 -3 -3 Z" fill={PORC} stroke={PORC_D} strokeWidth="2.5" strokeLinejoin="round" />
          {/* a little toothpaste tube lying down */}
          <rect x="56" y="58" width="22" height="9" rx="4" fill="#fff" stroke={PORC_D} strokeWidth="2" />
          <rect x="54" y="59" width="5" height="7" rx="2" fill={WATER} stroke={WATER_D} strokeWidth="1.5" />
          {/* wall shelf plank (main color) with brackets */}
          <rect x="8" y="70" width="72" height="10" rx="4" fill={p.color} stroke={o} strokeWidth="3" />
          <path d="M16 80 l6 -10 M72 80 l-6 -10" stroke={o} strokeWidth="3" strokeLinecap="round" />
          {/* a tiny heart carved on the shelf */}
          <path d="M44 73 q-2 -2.5 -4 0 q-2 2.5 4 5 q6 -2.5 4 -5 q-2 -2.5 -4 0 Z" fill="#fff" opacity="0.7" />
        </svg>
      )
    },
  },

  // ── 10. Shower curtain (wall, draped on a rod) ───────────────────────────
  {
    kind: 'shower-curtain-b',
    label: 'Shower Curtain',
    category: 'bath',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#8ed3e8',
    w: 108,
    h: 150,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.35)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 108 150">
          {/* curtain rod */}
          <rect x="6" y="8" width="96" height="7" rx="3.5" fill={CHROME} stroke={CHROME_D} strokeWidth="2" />
          <circle cx="8" cy="11" r="5" fill={CHROME} stroke={CHROME_D} strokeWidth="2" />
          <circle cx="100" cy="11" r="5" fill={CHROME} stroke={CHROME_D} strokeWidth="2" />
          {/* ring loops */}
          <circle cx="22" cy="14" r="4" fill="none" stroke={CHROME_D} strokeWidth="2.5" />
          <circle cx="40" cy="14" r="4" fill="none" stroke={CHROME_D} strokeWidth="2.5" />
          <circle cx="58" cy="14" r="4" fill="none" stroke={CHROME_D} strokeWidth="2.5" />
          <circle cx="76" cy="14" r="4" fill="none" stroke={CHROME_D} strokeWidth="2.5" />
          {/* wavy draped curtain (main color) */}
          <path
            d="M14 18 H94 V134 Q86 144 78 134 Q70 124 62 134 Q54 144 46 134 Q38 124 30 134 Q22 144 14 134 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* soft pleat folds */}
          <path d="M28 22 V128" stroke={hi} strokeWidth="4" strokeLinecap="round" opacity="0.6" />
          <path d="M46 22 V130" stroke={o} strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
          <path d="M62 22 V128" stroke={hi} strokeWidth="4" strokeLinecap="round" opacity="0.6" />
          <path d="M80 22 V130" stroke={o} strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
          {/* cheerful polka dots */}
          <circle cx="36" cy="56" r="4" fill="#fff" opacity="0.8" />
          <circle cx="68" cy="48" r="4" fill="#fff" opacity="0.8" />
          <circle cx="54" cy="80" r="4" fill="#fff" opacity="0.8" />
          <circle cx="34" cy="96" r="4" fill="#fff" opacity="0.8" />
          <circle cx="72" cy="92" r="4" fill="#fff" opacity="0.8" />
        </svg>
      )
    },
  },

  // ── 11. Potted fern ──────────────────────────────────────────────────────
  {
    kind: 'fern-pot-b',
    label: 'Potted Fern',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 84,
    h: 116,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 116">
          <Ground cx={42} cy={110} rx={28} />
          {/* arching fern fronds */}
          {[
            'M42 64 Q14 50 8 14',
            'M42 64 Q24 44 26 8',
            'M42 64 Q42 36 42 4',
            'M42 64 Q60 44 58 8',
            'M42 64 Q70 50 76 14',
          ].map((d, i) => (
            <path key={i} d={d} fill="none" stroke={i === 2 ? LEAF_L : LEAF} strokeWidth="4" strokeLinecap="round" />
          ))}
          {/* leaflets as little dashes along outer fronds */}
          <path d="M22 28 l-7 -3 M16 44 l-7 -2 M30 18 l-6 -4 M62 28 l7 -3 M68 44 l7 -2 M54 18 l6 -4" stroke={LEAF_D} strokeWidth="2.5" strokeLinecap="round" />
          {/* pot (main color) */}
          <path d="M18 62 h48 l-6 38 a5 5 0 0 1 -5 4 H29 a5 5 0 0 1 -5 -4 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <rect x="14" y="56" width="56" height="11" rx="5" fill={hi} stroke={o} strokeWidth="3" />
          {/* a painted dot pattern */}
          <circle cx="34" cy="82" r="3" fill="#fff" opacity="0.7" />
          <circle cx="50" cy="82" r="3" fill="#fff" opacity="0.7" />
          <circle cx="42" cy="92" r="3" fill="#fff" opacity="0.7" />
        </svg>
      )
    },
  },

  // ── 12. Step stool ───────────────────────────────────────────────────────
  {
    kind: 'step-stool-b',
    label: 'Step Stool',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f3d06a',
    w: 78,
    h: 70,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.32)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 70">
          <Ground cx={39} cy={64} rx={30} ry={5} />
          {/* lower legs */}
          <rect x="10" y="40" width="8" height="24" rx="3" fill={sh(p.color, 0.82)} stroke={o} strokeWidth="2.5" />
          <rect x="60" y="40" width="8" height="24" rx="3" fill={sh(p.color, 0.82)} stroke={o} strokeWidth="2.5" />
          {/* lower step */}
          <rect x="6" y="34" width="66" height="10" rx="5" fill={p.color} stroke={o} strokeWidth="3" />
          {/* upper step (smaller, set back) */}
          <rect x="18" y="22" width="42" height="6" rx="3" fill={sh(p.color, 0.86)} stroke={o} strokeWidth="2.5" />
          <rect x="24" y="14" width="30" height="10" rx="5" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="28" y="17" width="22" height="3" rx="1.5" fill={hi} opacity="0.7" />
          {/* non-slip dots on lower step */}
          <circle cx="22" cy="39" r="2" fill={o} opacity="0.4" />
          <circle cx="39" cy="39" r="2" fill={o} opacity="0.4" />
          <circle cx="56" cy="39" r="2" fill={o} opacity="0.4" />
        </svg>
      )
    },
  },

  // ── 13. Soap dish with heart soap ────────────────────────────────────────
  {
    kind: 'soap-dish-b',
    label: 'Soap Dish',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5fb0c4',
    w: 60,
    h: 40,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.4)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 60 40">
          <Ground cx={30} cy={36} rx={22} ry={4} />
          {/* dish (main color) */}
          <path d="M6 22 q0 12 24 12 q24 0 24 -12 q0 -4 -6 -4 H12 q-6 0 -6 4 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="30" cy="20" rx="22" ry="4" fill={hi} stroke={o} strokeWidth="2" />
          {/* drain ridges */}
          <line x1="20" y1="24" x2="20" y2="30" stroke={o} strokeWidth="2" opacity="0.4" />
          <line x1="30" y1="25" x2="30" y2="31" stroke={o} strokeWidth="2" opacity="0.4" />
          <line x1="40" y1="24" x2="40" y2="30" stroke={o} strokeWidth="2" opacity="0.4" />
          {/* heart-shaped soap bar with a bubble */}
          <path d="M30 12 q-5 -7 -11 -1 q-5 6 11 14 q16 -8 11 -14 q-6 -6 -11 1 Z" fill={PINK} stroke={PINK_D} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="25" cy="11" r="2" fill="#fff" opacity="0.8" />
        </svg>
      )
    },
  },

  // ── 14. Wall sconce light (wall) ─────────────────────────────────────────
  {
    kind: 'bath-sconce-b',
    label: 'Wall Sconce',
    category: 'bath',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#f3d06a',
    w: 56,
    h: 90,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.45)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 56 90">
          {/* wall plate */}
          <rect x="22" y="6" width="12" height="40" rx="5" fill={CHROME} stroke={CHROME_D} strokeWidth="2.5" />
          <circle cx="28" cy="12" r="2.5" fill={CHROME_D} />
          <circle cx="28" cy="40" r="2.5" fill={CHROME_D} />
          {/* arm */}
          <path d="M28 46 q0 8 -10 12" fill="none" stroke={CHROME_D} strokeWidth="4" strokeLinecap="round" />
          {/* frosted glass shade (main color), tulip-ish */}
          <path d="M6 60 q12 -16 24 0 q-2 18 -12 18 q-10 0 -12 -18 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <path d="M10 60 q8 -10 16 0" fill="none" stroke={hi} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          {/* warm glow */}
          <ellipse cx="18" cy="84" rx="14" ry="4" fill={GOLD} opacity="0.35" />
        </svg>
      )
    },
  },

  // ── 15. Bath toy boat ────────────────────────────────────────────────────
  {
    kind: 'bath-boat-b',
    label: 'Toy Boat',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 72,
    h: 66,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.35)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 66">
          <Ground cx={36} cy={60} rx={26} ry={5} />
          {/* little water puddle */}
          <path d="M8 52 q28 8 56 0 q0 6 -28 6 q-28 0 -28 -6 Z" fill={WATER} stroke={WATER_D} strokeWidth="2" />
          {/* hull (main color) */}
          <path d="M10 36 h52 q4 0 2 6 q-4 10 -28 10 q-24 0 -28 -10 q-2 -6 2 -6 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <rect x="14" y="38" width="44" height="4" rx="2" fill={hi} opacity="0.7" />
          {/* cabin */}
          <rect x="26" y="22" width="20" height="14" rx="4" fill="#fff" stroke={PORC_D} strokeWidth="2.5" />
          <circle cx="36" cy="29" r="3.5" fill={WATER} stroke={WATER_D} strokeWidth="1.5" />
          {/* mast + triangle flag */}
          <line x1="36" y1="22" x2="36" y2="6" stroke={WOOD_D} strokeWidth="3" strokeLinecap="round" />
          <path d="M36 8 h14 l-6 5 l6 5 h-14 Z" fill={GOLD} stroke={GOLD_D} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
    },
  },

  // ── 16. Round basket of toiletries ───────────────────────────────────────
  {
    kind: 'bath-basket-b',
    label: 'Bath Basket',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c08a55',
    w: 86,
    h: 78,
    render: (p) => {
      const o = sh(p.color)
      const hi = ti(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 78">
          <Ground cx={43} cy={72} rx={34} ry={5} />
          {/* rolled towel + bottles peeking out */}
          <rect x="20" y="22" width="20" height="14" rx="7" fill={PINK} stroke={PINK_D} strokeWidth="2.5" />
          <circle cx="25" cy="29" r="4" fill="#fff" opacity="0.8" />
          <rect x="44" y="16" width="11" height="22" rx="4" fill={LEAF} stroke={LEAF_D} strokeWidth="2.5" />
          <rect x="47" y="10" width="5" height="8" rx="2" fill={LEAF_D} />
          <rect x="58" y="24" width="9" height="14" rx="4" fill={WATER} stroke={WATER_D} strokeWidth="2.5" />
          {/* basket body (main color) */}
          <path d="M10 36 h66 l-6 32 a5 5 0 0 1 -5 4 H21 a5 5 0 0 1 -5 -4 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          {/* rim */}
          <rect x="6" y="32" width="74" height="10" rx="5" fill={hi} stroke={o} strokeWidth="3" />
          {/* weave detail */}
          <line x1="16" y1="50" x2="70" y2="50" stroke={o} strokeWidth="2" opacity="0.4" />
          <line x1="18" y1="62" x2="68" y2="62" stroke={o} strokeWidth="2" opacity="0.4" />
          <line x1="32" y1="44" x2="30" y2="70" stroke={o} strokeWidth="1.8" opacity="0.3" />
          <line x1="54" y1="44" x2="56" y2="70" stroke={o} strokeWidth="1.8" opacity="0.3" />
        </svg>
      )
    },
  },
]
