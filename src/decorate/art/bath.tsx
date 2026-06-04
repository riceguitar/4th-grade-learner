import type { RoomStickerDef, RoomStickerProps } from '@/decorate/roomKit'

/**
 * bath — Bluey-inspired flat-vector bathroom stickers for the dollhouse.
 * One flat fill per shape (+ a subtle deeper shade for depth), bold rounded
 * silhouettes with generous corner radii, a thin darker outline for gentle
 * definition, and tiny charming details (bubbles, a duck's beak, a knob, a
 * little face on the soap).
 *
 * The MAIN body uses props.color (recolorable). Floor pieces are drawn
 * BOTTOM-ANCHORED so they sit on the floor; wall pieces (towel rack, mirror)
 * hang and are marked surface:'wall'. Fixed accents (porcelain white, chrome,
 * water blue) keep the family cohesive.
 */

/** Darken (amt>0) or lighten (amt<0) a hex toward black/white — outlines & shades. */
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

// Shared fixed accents so the bathroom family feels cohesive.
const PORC = '#fbfdff' // porcelain white
const PORC_DK = '#cdd7df'
const PORC_SH = '#e8eef3' // soft porcelain shadow
const CHROME = '#b7c2cb'
const CHROME_DK = '#8b97a1'
const WATER = '#8ed3e8'
const WATER_DK = '#5bb6d2'
const BUBBLE = '#ffffff'
const FLOOR_SH = '#000000' // used at low opacity for ground shadow

/** A soft floor shadow ellipse to ground a floor piece. */
const Ground = ({ cx, cy, rx, ry = 6 }: { cx: number; cy: number; rx: number; ry?: number }) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={FLOOR_SH} fillOpacity="0.1" />
)

export const BATH: RoomStickerDef[] = [
  // ───────────────────────────────────────────────── 1. Bathtub with bubbles
  {
    kind: 'bath-tub',
    label: 'Bathtub',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 140,
    h: 96,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 96">
          <Ground cx={70} cy={90} rx={58} />
          {/* little clawed feet */}
          <ellipse cx="28" cy="86" rx="8" ry="6" fill={CHROME} stroke={CHROME_DK} strokeWidth="2.5" />
          <ellipse cx="112" cy="86" rx="8" ry="6" fill={CHROME} stroke={CHROME_DK} strokeWidth="2.5" />
          {/* tub body (main color) */}
          <path
            d="M14 40 h112 a10 10 0 0 1 10 10 v8 a26 26 0 0 1 -26 26 H30 a26 26 0 0 1 -26 -26 v-8 a10 10 0 0 1 10 -10 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* warm highlight band */}
          <path d="M18 46 h104" stroke={hi} strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          {/* water inside */}
          <path
            d="M22 44 h96 a4 4 0 0 1 4 4 v4 a22 22 0 0 1 -22 22 H40 a22 22 0 0 1 -22 -22 v-4 a4 4 0 0 1 4 -4 Z"
            fill={WATER}
            stroke={WATER_DK}
            strokeWidth="2"
          />
          {/* bubbles mound */}
          <g>
            <circle cx="44" cy="44" r="11" fill={BUBBLE} stroke={PORC_DK} strokeWidth="1.5" />
            <circle cx="62" cy="40" r="13" fill={BUBBLE} stroke={PORC_DK} strokeWidth="1.5" />
            <circle cx="82" cy="43" r="11" fill={BUBBLE} stroke={PORC_DK} strokeWidth="1.5" />
            <circle cx="98" cy="46" r="9" fill={BUBBLE} stroke={PORC_DK} strokeWidth="1.5" />
            <circle cx="54" cy="48" r="8" fill={BUBBLE} stroke={PORC_DK} strokeWidth="1.5" />
            {/* a few floaty bubbles */}
            <circle cx="70" cy="22" r="4" fill={BUBBLE} stroke={PORC_DK} strokeWidth="1.5" />
            <circle cx="86" cy="28" r="3" fill={BUBBLE} stroke={PORC_DK} strokeWidth="1.5" />
            <circle cx="58" cy="28" r="2.5" fill={BUBBLE} stroke={PORC_DK} strokeWidth="1.5" />
          </g>
          {/* faucet */}
          <path d="M126 28 v8 q0 6 -6 6 h-6" fill="none" stroke={CHROME_DK} strokeWidth="4" strokeLinecap="round" />
          <rect x="122" y="22" width="10" height="8" rx="3" fill={CHROME} stroke={CHROME_DK} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ───────────────────────────────────────────────────────────── 2. Toilet
  {
    kind: 'bath-toilet',
    label: 'Toilet',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbfdff',
    w: 80,
    h: 110,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 110">
          <Ground cx={40} cy={104} rx={32} />
          {/* tank */}
          <rect x="14" y="6" width="52" height="40" rx="10" fill={p.color} stroke={o} strokeWidth="3" />
          {/* flush button */}
          <rect x="34" y="11" width="12" height="6" rx="3" fill={CHROME} stroke={CHROME_DK} strokeWidth="2" />
          {/* base / pedestal */}
          <path
            d="M28 70 h24 l6 30 a4 4 0 0 1 -4 5 H26 a4 4 0 0 1 -4 -5 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* bowl + lid */}
          <ellipse cx="40" cy="58" rx="30" ry="18" fill={p.color} stroke={o} strokeWidth="3" />
          <ellipse cx="40" cy="56" rx="20" ry="11" fill={WATER} stroke={WATER_DK} strokeWidth="2" />
          {/* seat hinge */}
          <rect x="32" y="40" width="16" height="6" rx="3" fill={o} opacity="0.5" />
        </svg>
      )
    },
  },

  // ──────────────────────────────────────────────────────── 3. Pedestal sink
  {
    kind: 'bath-sink',
    label: 'Pedestal Sink',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbfdff',
    w: 76,
    h: 120,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 76 120">
          <Ground cx={38} cy={114} rx={26} />
          {/* pedestal column */}
          <path d="M28 50 h20 l4 60 H24 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <line x1="38" y1="56" x2="38" y2="106" stroke={o} strokeWidth="2" opacity="0.4" />
          {/* basin */}
          <path
            d="M8 38 h60 a4 4 0 0 1 4 4 v4 a14 14 0 0 1 -14 14 H18 a14 14 0 0 1 -14 -14 v-4 a4 4 0 0 1 4 -4 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* inner bowl */}
          <ellipse cx="38" cy="46" rx="24" ry="7" fill={PORC_SH} stroke={o} strokeWidth="2" />
          {/* faucet + taps */}
          <path d="M38 38 v-8 q0 -4 4 -4 h2" fill="none" stroke={CHROME_DK} strokeWidth="4" strokeLinecap="round" />
          <circle cx="30" cy="34" r="3.5" fill={CHROME} stroke={CHROME_DK} strokeWidth="2" />
          <circle cx="46" cy="34" r="3.5" fill={CHROME} stroke={CHROME_DK} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ──────────────────────────────────────────────────────── 4. Shower stall
  {
    kind: 'bath-shower',
    label: 'Shower Stall',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 96,
    h: 150,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const glass = shade(p.color, -0.42)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 150">
          <Ground cx={48} cy={144} rx={40} />
          {/* tray base */}
          <rect x="8" y="128" width="80" height="16" rx="7" fill={PORC} stroke={PORC_DK} strokeWidth="3" />
          {/* frame (main color) */}
          <rect x="10" y="8" width="76" height="124" rx="10" fill="none" stroke={p.color} strokeWidth="7" strokeLinejoin="round" />
          {/* glass panel */}
          <rect x="16" y="14" width="64" height="116" rx="6" fill={glass} fillOpacity="0.55" stroke={o} strokeWidth="2" />
          {/* glass sheen */}
          <path d="M30 22 l-8 90 M44 22 l-8 90" stroke={BUBBLE} strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
          {/* shower head */}
          <circle cx="64" cy="30" r="9" fill={CHROME} stroke={CHROME_DK} strokeWidth="2.5" />
          <path d="M64 21 v-6 q0 -3 -3 -3 h-12" fill="none" stroke={CHROME_DK} strokeWidth="3.5" strokeLinecap="round" />
          {/* water droplets */}
          <line x1="58" y1="40" x2="56" y2="50" stroke={WATER_DK} strokeWidth="3" strokeLinecap="round" />
          <line x1="64" y1="41" x2="64" y2="52" stroke={WATER_DK} strokeWidth="3" strokeLinecap="round" />
          <line x1="70" y1="40" x2="72" y2="50" stroke={WATER_DK} strokeWidth="3" strokeLinecap="round" />
          {/* handle */}
          <rect x="22" y="64" width="6" height="20" rx="3" fill={CHROME} stroke={CHROME_DK} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ──────────────────────────────────────────────────── 5. Towel rack (wall)
  {
    kind: 'bath-towel-rack',
    label: 'Towel Rack',
    category: 'bath',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 96,
    h: 78,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.26)
      const hi = shade(p.color, -0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 78">
          {/* bar + brackets */}
          <rect x="8" y="6" width="80" height="6" rx="3" fill={CHROME} stroke={CHROME_DK} strokeWidth="2" />
          <rect x="10" y="4" width="6" height="14" rx="3" fill={CHROME_DK} />
          <rect x="80" y="4" width="6" height="14" rx="3" fill={CHROME_DK} />
          {/* hanging towel (main color) */}
          <path
            d="M24 10 h48 a4 4 0 0 1 4 4 v52 a4 4 0 0 1 -4 4 H24 a4 4 0 0 1 -4 -4 V14 a4 4 0 0 1 4 -4 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* fold stripes */}
          <line x1="20" y1="52" x2="76" y2="52" stroke={o} strokeWidth="2.5" opacity="0.55" />
          <rect x="20" y="22" width="56" height="8" rx="4" fill={hi} opacity="0.7" />
          {/* a smaller hand towel peeking */}
          <path d="M70 12 h14 a3 3 0 0 1 3 3 v34 a3 3 0 0 1 -3 3 h-14 Z" fill={shade(p.color, -0.12)} stroke={o} strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ────────────────────────────────────────────── 6. Bath mat (flat, floor)
  {
    kind: 'bath-mat',
    label: 'Bath Mat',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 120,
    h: 56,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.24)
      const hi = shade(p.color, -0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 56">
          {/* soft mat (flat oval-ish rounded rect) */}
          <rect x="6" y="10" width="108" height="40" rx="20" fill={p.color} stroke={o} strokeWidth="3" />
          {/* inner border */}
          <rect x="16" y="18" width="88" height="24" rx="12" fill="none" stroke={hi} strokeWidth="3" strokeDasharray="6 5" opacity="0.8" />
          {/* fluffy texture dots */}
          <circle cx="60" cy="30" r="3" fill={hi} opacity="0.7" />
          <circle cx="40" cy="30" r="2.5" fill={hi} opacity="0.6" />
          <circle cx="80" cy="30" r="2.5" fill={hi} opacity="0.6" />
        </svg>
      )
    },
  },

  // ─────────────────────────────────────────────────────────── 7. Rubber duck
  {
    kind: 'bath-duck',
    label: 'Rubber Duck',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 60,
    h: 58,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.32)
      const hi = shade(p.color, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 60 58">
          <Ground cx={30} cy={52} rx={20} ry={5} />
          {/* body */}
          <path
            d="M8 40 q-2 -14 14 -16 q4 -16 20 -12 q12 3 12 14 q10 4 -2 14 q-8 6 -24 6 q-16 0 -20 -6 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* head */}
          <circle cx="40" cy="20" r="13" fill={p.color} stroke={o} strokeWidth="3" />
          {/* wing */}
          <path d="M20 34 q10 -6 20 0 q-8 8 -20 0 Z" fill={hi} opacity="0.7" />
          {/* eye */}
          <circle cx="44" cy="17" r="3" fill="#3a2c1a" />
          <circle cx="45" cy="16" r="1" fill="#fff" />
          {/* beak */}
          <path d="M50 21 q12 -2 10 5 q-6 4 -10 -1 Z" fill="#f08a3c" stroke="#d4702a" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
    },
  },

  // ─────────────────────────────────────────────── 8. Round mirror (wall)
  {
    kind: 'bath-mirror',
    label: 'Round Mirror',
    category: 'bath',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 72,
    h: 76,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 76">
          {/* hang hook + cord */}
          <line x1="36" y1="4" x2="36" y2="14" stroke={CHROME_DK} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="36" cy="3" r="3" fill="none" stroke={CHROME_DK} strokeWidth="2.5" />
          {/* frame (main color) */}
          <circle cx="36" cy="40" r="32" fill={p.color} stroke={o} strokeWidth="3" />
          {/* glass */}
          <circle cx="36" cy="40" r="24" fill="#dff0f5" stroke={shade('#dff0f5', 0.2)} strokeWidth="2" />
          {/* reflection sheen */}
          <path d="M24 26 q-8 14 4 28" fill="none" stroke={BUBBLE} strokeWidth="5" strokeLinecap="round" opacity="0.8" />
          <path d="M34 24 q-6 10 0 22" fill="none" stroke={BUBBLE} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </svg>
      )
    },
  },

  // ───────────────────────────────────────────────────────── 9. Bath stool
  {
    kind: 'bath-stool',
    label: 'Bath Stool',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 72,
    h: 64,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const hi = shade(p.color, -0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 64">
          <Ground cx={36} cy={58} rx={28} ry={5} />
          {/* legs */}
          <rect x="14" y="28" width="7" height="30" rx="3" fill={shade(p.color, 0.14)} stroke={o} strokeWidth="2.5" />
          <rect x="51" y="28" width="7" height="30" rx="3" fill={shade(p.color, 0.14)} stroke={o} strokeWidth="2.5" />
          {/* a little cross-rung */}
          <rect x="18" y="46" width="36" height="5" rx="2.5" fill={o} opacity="0.5" />
          {/* seat top */}
          <rect x="6" y="18" width="60" height="16" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* seat highlight + grip hole */}
          <rect x="12" y="22" width="48" height="4" rx="2" fill={hi} opacity="0.7" />
          <ellipse cx="36" cy="26" rx="8" ry="3" fill={o} opacity="0.45" />
        </svg>
      )
    },
  },

  // ───────────────────────────────────────────────────── 10. Soap dispenser
  {
    kind: 'bath-soap-dispenser',
    label: 'Soap Dispenser',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 48,
    h: 78,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 48 78">
          <Ground cx={24} cy={72} rx={16} ry={4} />
          {/* bottle body (main color) */}
          <rect x="10" y="26" width="28" height="46" rx="9" fill={p.color} stroke={o} strokeWidth="3" />
          {/* glossy highlight */}
          <rect x="14" y="30" width="6" height="34" rx="3" fill={hi} opacity="0.7" />
          {/* label with a tiny bubble */}
          <rect x="14" y="44" width="20" height="16" rx="5" fill={PORC} stroke={PORC_DK} strokeWidth="2" />
          <circle cx="24" cy="52" r="3.5" fill={WATER} stroke={WATER_DK} strokeWidth="1.5" />
          {/* collar */}
          <rect x="16" y="18" width="16" height="10" rx="3" fill={CHROME} stroke={CHROME_DK} strokeWidth="2" />
          {/* pump head + nozzle */}
          <rect x="20" y="8" width="8" height="12" rx="3" fill={CHROME} stroke={CHROME_DK} strokeWidth="2" />
          <path d="M24 10 h12 q3 0 3 3 v3" fill="none" stroke={CHROME_DK} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ───────────────────────────────────────────── 11. Potted plant (bathroom)
  {
    kind: 'bath-plant',
    label: 'Potted Plant',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 68,
    h: 96,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const LEAF = '#74c25c'
      const LEAF_DK = '#4a8c3d'
      const LEAF_HI = '#8fd178'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 68 96">
          <Ground cx={34} cy={90} rx={22} />
          {/* fronds */}
          <path d="M34 56 q-20 -10 -26 -40 q18 6 26 28 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M34 56 q20 -10 26 -40 q-18 6 -26 28 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M34 56 q-8 -16 0 -48 q8 32 0 48 Z" fill={LEAF_HI} stroke={LEAF_DK} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="22" y1="32" x2="30" y2="44" stroke={LEAF_DK} strokeWidth="1.5" opacity="0.7" />
          <line x1="46" y1="32" x2="38" y2="44" stroke={LEAF_DK} strokeWidth="1.5" opacity="0.7" />
          {/* pot (main color) */}
          <path d="M14 54 h40 l-5 32 a4 4 0 0 1 -4 3 H23 a4 4 0 0 1 -4 -3 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <rect x="11" y="50" width="46" height="9" rx="4" fill={p.color} stroke={o} strokeWidth="3" />
          {/* pot stripe */}
          <line x1="18" y1="68" x2="50" y2="68" stroke={o} strokeWidth="2" opacity="0.45" />
        </svg>
      )
    },
  },

  // ───────────────────────────────────────────────────── 12. Laundry basket
  {
    kind: 'bath-laundry-basket',
    label: 'Laundry Basket',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c8915e',
    w: 84,
    h: 92,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 92">
          <Ground cx={42} cy={86} rx={32} />
          {/* spilling laundry */}
          <ellipse cx="32" cy="34" rx="16" ry="10" fill={PORC} stroke={PORC_DK} strokeWidth="2.5" />
          <ellipse cx="54" cy="32" rx="13" ry="9" fill="#cfe3f0" stroke={shade('#cfe3f0', 0.22)} strokeWidth="2.5" />
          <ellipse cx="44" cy="28" rx="11" ry="8" fill="#f6d6dd" stroke={shade('#f6d6dd', 0.22)} strokeWidth="2.5" />
          {/* basket body (main color) — woven look */}
          <path
            d="M12 40 h60 l-6 44 a5 5 0 0 1 -5 4 H23 a5 5 0 0 1 -5 -4 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* rim */}
          <rect x="8" y="36" width="68" height="10" rx="5" fill={hi} stroke={o} strokeWidth="3" />
          {/* weave lines */}
          <line x1="17" y1="56" x2="67" y2="56" stroke={o} strokeWidth="2" opacity="0.45" />
          <line x1="18" y1="68" x2="66" y2="68" stroke={o} strokeWidth="2" opacity="0.45" />
          <line x1="20" y1="80" x2="64" y2="80" stroke={o} strokeWidth="2" opacity="0.45" />
          {/* vertical weave */}
          <line x1="30" y1="48" x2="28" y2="86" stroke={o} strokeWidth="2" opacity="0.35" />
          <line x1="42" y1="48" x2="42" y2="87" stroke={o} strokeWidth="2" opacity="0.35" />
          <line x1="54" y1="48" x2="56" y2="86" stroke={o} strokeWidth="2" opacity="0.35" />
          {/* side handle */}
          <path d="M8 52 q-5 6 0 12" fill="none" stroke={o} strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ──────────────────────────────────────────────────── 13. Bath towel stack
  {
    kind: 'bath-towel-stack',
    label: 'Towel Stack',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 72,
    h: 60,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const mid = shade(p.color, -0.14)
      const top = shade(p.color, -0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 60">
          <Ground cx={36} cy={54} rx={28} ry={5} />
          {/* bottom folded towel */}
          <rect x="8" y="40" width="56" height="14" rx="7" fill={p.color} stroke={o} strokeWidth="3" />
          <circle cx="14" cy="47" r="3" fill="none" stroke={o} strokeWidth="2" opacity="0.6" />
          {/* middle */}
          <rect x="11" y="26" width="50" height="14" rx="7" fill={mid} stroke={o} strokeWidth="3" />
          <circle cx="16" cy="33" r="3" fill="none" stroke={o} strokeWidth="2" opacity="0.6" />
          {/* top rolled towel */}
          <rect x="16" y="8" width="40" height="18" rx="9" fill={top} stroke={o} strokeWidth="3" />
          <ellipse cx="20" cy="17" rx="5" ry="7" fill={PORC} stroke={o} strokeWidth="2" opacity="0.85" />
          {/* a tiny ribbon */}
          <rect x="34" y="8" width="6" height="18" rx="2" fill={o} opacity="0.4" />
        </svg>
      )
    },
  },

  // ───────────────────────────────────────────── 14. Bath caddy with bottles
  {
    kind: 'bath-caddy',
    label: 'Shower Caddy',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b7c2cb',
    w: 64,
    h: 84,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 84">
          <Ground cx={32} cy={78} rx={22} ry={5} />
          {/* shelf frame (main color) */}
          <rect x="8" y="44" width="48" height="36" rx="8" fill="none" stroke={p.color} strokeWidth="5" strokeLinejoin="round" />
          <line x1="10" y1="62" x2="54" y2="62" stroke={p.color} strokeWidth="4" strokeLinecap="round" />
          {/* top handle */}
          <path d="M20 44 q12 -16 24 0" fill="none" stroke={p.color} strokeWidth="5" strokeLinecap="round" />
          {/* bottles on top shelf */}
          <rect x="14" y="30" width="12" height="22" rx="4" fill="#e8806b" stroke={shade('#e8806b', 0.28)} strokeWidth="2.5" />
          <rect x="18" y="24" width="4" height="8" rx="2" fill={shade('#e8806b', 0.28)} />
          <rect x="30" y="34" width="11" height="18" rx="4" fill="#86c06a" stroke={shade('#86c06a', 0.28)} strokeWidth="2.5" />
          <rect x="33" y="28" width="4" height="8" rx="2" fill={shade('#86c06a', 0.28)} />
          {/* sponge on bottom shelf */}
          <rect x="16" y="66" width="18" height="12" rx="6" fill="#f5d76e" stroke={shade('#f5d76e', 0.26)} strokeWidth="2.5" />
          <circle cx="22" cy="72" r="1.6" fill={shade('#f5d76e', 0.26)} />
          <circle cx="28" cy="70" r="1.6" fill={shade('#f5d76e', 0.26)} />
          {/* small brush */}
          <rect x="40" y="64" width="6" height="14" rx="3" fill="#7a9bd6" stroke={shade('#7a9bd6', 0.28)} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ─────────────────────────────────────────────── 15. Toothbrush cup
  {
    kind: 'bath-tooth-cup',
    label: 'Toothbrush Cup',
    category: 'bath',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 52,
    h: 72,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 52 72">
          <Ground cx={26} cy={66} rx={18} ry={5} />
          {/* toothbrushes poking out */}
          <g>
            <rect x="18" y="14" width="5" height="34" rx="2.5" fill="#e8806b" stroke={shade('#e8806b', 0.28)} strokeWidth="2" />
            <rect x="16" y="10" width="9" height="7" rx="3" fill="#f0b429" stroke={shade('#f0b429', 0.26)} strokeWidth="1.5" />
            <rect x="28" y="18" width="5" height="30" rx="2.5" fill="#7a9bd6" stroke={shade('#7a9bd6', 0.28)} strokeWidth="2" />
            <rect x="26" y="14" width="9" height="7" rx="3" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.26)} strokeWidth="1.5" />
          </g>
          {/* cup (main color) */}
          <path d="M12 40 h28 l-3 26 a4 4 0 0 1 -4 3 H19 a4 4 0 0 1 -4 -3 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="26" cy="40" rx="14" ry="4" fill={hi} stroke={o} strokeWidth="2" />
          {/* cup stripe */}
          <line x1="16" y1="54" x2="36" y2="54" stroke={o} strokeWidth="2" opacity="0.45" />
        </svg>
      )
    },
  },

  // ──────────────────────────────────────────── 16. Wall cabinet (wall)
  {
    kind: 'bath-wall-cabinet',
    label: 'Mirror Cabinet',
    category: 'bath',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 78,
    h: 86,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 86">
          {/* cabinet body (main color) */}
          <rect x="8" y="6" width="62" height="74" rx="10" fill={p.color} stroke={o} strokeWidth="3" />
          {/* two mirrored doors */}
          <rect x="14" y="12" width="24" height="62" rx="6" fill="#dff0f5" stroke={o} strokeWidth="2.5" />
          <rect x="40" y="12" width="24" height="62" rx="6" fill="#cfe6ee" stroke={o} strokeWidth="2.5" />
          {/* mirror sheen */}
          <path d="M20 18 q-6 18 4 32" fill="none" stroke={BUBBLE} strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          <path d="M46 18 q-5 16 3 28" fill="none" stroke={BUBBLE} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          {/* center seam + knobs */}
          <line x1="39" y1="12" x2="39" y2="74" stroke={o} strokeWidth="2" opacity="0.5" />
          <circle cx="33" cy="44" r="3" fill={hi} stroke={o} strokeWidth="2" />
          <circle cx="45" cy="44" r="3" fill={hi} stroke={o} strokeWidth="2" />
        </svg>
      )
    },
  },
]
