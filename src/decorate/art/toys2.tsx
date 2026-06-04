import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * TOYS2 — a SECOND set of Bluey-inspired flat-vector toys, leaning cozy, pastel
 * and fairy-tale-sweet for a 10-year-old's dollhouse. Every `kind` is suffixed
 * '-b' so it stays globally unique alongside the first TOYS set. The MAIN body
 * uses p.color (recolorable); secondary accents (wood, faces, stripes, bows) are
 * fixed warm tones. Each piece has a thin darker outline (a darker shade of the
 * fill) for gentle definition, one charming tiny detail, and is drawn
 * bottom-anchored so floor pieces "sit" on the floor. No emoji, no text glyphs,
 * pure inline SVG shapes only. Legible at ~40-90px.
 *
 * `sh()` makes a darker shade of the main color for outlines + soft depth;
 * `lt()` a lighter tint for highlights — so we keep one flat fill per shape.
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
/** A lighter tint of a #rrggbb hex, for soft highlights. */
function lt(hex: string, k = 0.3): string {
  const n = hex.replace('#', '')
  const r = parseInt(n.slice(0, 2), 16)
  const g = parseInt(n.slice(2, 4), 16)
  const b = parseInt(n.slice(4, 6), 16)
  const m = (v: number) => Math.round(v + (255 - v) * k)
  const h = (v: number) => v.toString(16).padStart(2, '0')
  return `#${h(m(r))}${h(m(g))}${h(m(b))}`
}

/* fixed warm accents shared across pieces */
const WOOD = '#c98a5e'
const WOOD_D = '#a06a44'
const WOOD_L = '#e0a878'
const CREAM = '#fff3e0'
const CREAM_D = '#ecd7bd'
const SNOUT = '#ffe3c9'
const SNOUT_D = '#ecc4a6'
const EYE = '#4a3b2e'
const CHEEK = '#f3a6a0'
const RED = '#e3705a'
const RED_D = '#c4543f'
const YEL = '#f0b429'
const YEL_D = '#cf9512'
const GRN = '#86c06a'
const GRN_D = '#6aa34f'
const BLU = '#5aa6c4'
const BLU_D = '#4187a3'
const PNK = '#e7a6c4'
const PNK_D = '#cf85a8'
const LAV = '#b99fd6'
const LAV_D = '#9678bd'
const STR = '#7a6a58' // string/cord
const FLOOR_SH = '#00000018'

export const TOYS2: RoomStickerDef[] = [
  /* 1 ── Play kitchen ───────────────────────────────────────── */
  {
    kind: 'play-kitchen-b',
    label: 'Play Kitchen',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 104,
    h: 104,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 104">
          {/* cabinet body */}
          <rect x="12" y="40" width="80" height="60" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* counter top */}
          <rect x="8" y="34" width="88" height="10" rx="5" fill={CREAM} stroke={CREAM_D} strokeWidth="2.5" />
          {/* backsplash + little shelf */}
          <rect x="20" y="6" width="64" height="30" rx="7" fill={lt(p.color, 0.2)} stroke={d} strokeWidth="2.5" />
          {/* hob rings */}
          <circle cx="34" cy="50" r="6" fill={EYE} stroke="#2a201a" strokeWidth="1.5" />
          <circle cx="34" cy="50" r="2.6" fill={RED} />
          <circle cx="70" cy="50" r="6" fill={EYE} stroke="#2a201a" strokeWidth="1.5" />
          <circle cx="70" cy="50" r="2.6" fill={YEL} />
          {/* oven door */}
          <rect x="26" y="62" width="52" height="32" rx="6" fill={CREAM} stroke={d} strokeWidth="2" />
          <rect x="32" y="68" width="40" height="14" rx="4" fill={lt(p.color, 0.45)} stroke={d} strokeWidth="1.5" />
          <rect x="40" y="88" width="24" height="4" rx="2" fill={WOOD} stroke={WOOD_D} strokeWidth="1.2" />
          {/* knobs */}
          <circle cx="48" cy="50" r="3" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
          <circle cx="56" cy="50" r="3" fill={GRN} stroke={GRN_D} strokeWidth="1.5" />
          {/* clock on backsplash */}
          <circle cx="52" cy="20" r="9" fill={CREAM} stroke={d} strokeWidth="2" />
          <line x1="52" y1="20" x2="52" y2="15" stroke={EYE} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="52" y1="20" x2="56" y2="22" stroke={EYE} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    },
  },

  /* 2 ── Tea-party set ──────────────────────────────────────── */
  {
    kind: 'tea-party-set-b',
    label: 'Tea Party Set',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 110,
    h: 70,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 70">
          <ellipse cx="55" cy="65" rx="50" ry="4" fill={FLOOR_SH} />
          {/* teapot */}
          <path d="M16 56 Q12 36 32 34 Q52 36 48 56 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="32" cy="56" rx="18" ry="5" fill={sh(p.color, 0.86)} stroke={d} strokeWidth="2" />
          <path d="M48 42 Q60 40 58 50" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round" />
          <path d="M14 40 Q4 42 8 50" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="32" cy="34" rx="11" ry="4" fill={lt(p.color, 0.3)} stroke={d} strokeWidth="2" />
          <circle cx="32" cy="29" r="3.5" fill={PNK} stroke={PNK_D} strokeWidth="1.5" />
          <circle cx="32" cy="47" r="3" fill={PNK} opacity="0.8" />
          {/* sugar lump on saucer */}
          <ellipse cx="78" cy="60" rx="16" ry="4" fill={CREAM} stroke={CREAM_D} strokeWidth="2" />
          {/* teacup */}
          <path d="M64 42 Q64 56 78 56 Q92 56 92 42 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="78" cy="42" rx="14" ry="4" fill={lt(p.color, 0.4)} stroke={d} strokeWidth="2" />
          <path d="M92 44 Q102 44 100 50 Q98 54 92 52" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round" />
          <circle cx="78" cy="49" r="3" fill={PNK} opacity="0.8" />
          {/* little spoon */}
          <line x1="100" y1="60" x2="106" y2="46" stroke="#bfc7cd" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="106" cy="44" rx="3" ry="4.5" fill="#cdd4d9" stroke="#9aa3a9" strokeWidth="1" />
        </svg>
      )
    },
  },

  /* 3 ── Ball pit ───────────────────────────────────────────── */
  {
    kind: 'ball-pit-b',
    label: 'Ball Pit',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 116,
    h: 74,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 74">
          <ellipse cx="58" cy="69" rx="54" ry="4" fill={FLOOR_SH} />
          {/* tub back rim */}
          <ellipse cx="58" cy="30" rx="52" ry="16" fill={lt(p.color, 0.25)} stroke={d} strokeWidth="2.5" />
          {/* tub wall */}
          <path d="M6 30 V52 Q6 70 58 70 Q110 70 110 52 V30" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* inner hollow */}
          <ellipse cx="58" cy="30" rx="44" ry="12" fill={sh(p.color, 0.8)} stroke={d} strokeWidth="1.5" />
          {/* balls heaped */}
          <circle cx="34" cy="30" r="9" fill={RED} stroke={RED_D} strokeWidth="1.5" />
          <circle cx="54" cy="26" r="9" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
          <circle cx="74" cy="30" r="9" fill={GRN} stroke={GRN_D} strokeWidth="1.5" />
          <circle cx="90" cy="27" r="8" fill={PNK} stroke={PNK_D} strokeWidth="1.5" />
          <circle cx="44" cy="20" r="8" fill={LAV} stroke={LAV_D} strokeWidth="1.5" />
          <circle cx="66" cy="19" r="8" fill={BLU} stroke={BLU_D} strokeWidth="1.5" />
          <circle cx="24" cy="22" r="7" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
          {/* shines */}
          <circle cx="51" cy="22" r="2" fill={CREAM} opacity="0.7" />
          <circle cx="71" cy="26" r="2" fill={CREAM} opacity="0.7" />
        </svg>
      )
    },
  },

  /* 4 ── Kite (wall) ────────────────────────────────────────── */
  {
    kind: 'kite-b',
    label: 'Kite',
    category: 'toys',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 74,
    h: 104,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 74 104">
          {/* tail with bows */}
          <path d="M37 66 Q48 76 32 84 Q48 92 36 102" fill="none" stroke={STR} strokeWidth="2" strokeLinecap="round" />
          <path d="M43 72 l5 -2 -1 5 5 -1 -2 5 z" fill={RED} stroke={RED_D} strokeWidth="1.2" />
          <path d="M28 82 l5 -2 -1 5 5 -1 -2 5 z" fill={YEL} stroke={YEL_D} strokeWidth="1.2" />
          <path d="M42 96 l5 -2 -1 5 5 -1 -2 5 z" fill={GRN} stroke={GRN_D} strokeWidth="1.2" />
          {/* diamond */}
          <path d="M37 4 L66 35 L37 66 L8 35 Z" fill={p.color} stroke={d} strokeWidth="2.5" strokeLinejoin="round" />
          {/* spar quarters as soft tints */}
          <path d="M37 4 L66 35 L37 35 Z" fill={lt(p.color, 0.35)} />
          <path d="M37 66 L8 35 L37 35 Z" fill={lt(p.color, 0.35)} />
          <line x1="37" y1="4" x2="37" y2="66" stroke={d} strokeWidth="1.2" opacity="0.5" />
          <line x1="8" y1="35" x2="66" y2="35" stroke={d} strokeWidth="1.2" opacity="0.5" />
          {/* heart accent in the middle */}
          <path d="M37 30 q-3 -4 -6 -1 q-3 3 6 9 q9 -6 6 -9 q-3 -3 -6 1 z" fill={CREAM} />
        </svg>
      )
    },
  },

  /* 5 ── Marble run ─────────────────────────────────────────── */
  {
    kind: 'marble-run-b',
    label: 'Marble Run',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 92,
    h: 108,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 108">
          {/* base */}
          <rect x="14" y="96" width="64" height="10" rx="5" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
          {/* uprights */}
          <rect x="20" y="14" width="7" height="86" rx="3.5" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
          <rect x="65" y="14" width="7" height="86" rx="3.5" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
          {/* zig-zag chutes */}
          <path d="M22 30 L72 44" stroke={p.color} strokeWidth="8" strokeLinecap="round" />
          <path d="M70 56 L22 70" stroke={lt(p.color, 0.2)} strokeWidth="8" strokeLinecap="round" />
          <path d="M22 82 L72 92" stroke={p.color} strokeWidth="8" strokeLinecap="round" />
          {/* chute edges */}
          <path d="M22 30 L72 44" stroke={d} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <path d="M70 56 L22 70" stroke={d} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          {/* funnel top */}
          <path d="M30 8 H62 L52 22 H40 Z" fill={YEL} stroke={YEL_D} strokeWidth="2.5" strokeLinejoin="round" />
          {/* marbles rolling */}
          <circle cx="40" cy="36" r="4.5" fill={RED} stroke={RED_D} strokeWidth="1.2" />
          <circle cx="56" cy="61" r="4.5" fill={BLU} stroke={BLU_D} strokeWidth="1.2" />
          <circle cx="48" cy="86" r="4.5" fill={PNK} stroke={PNK_D} strokeWidth="1.2" />
          <circle cx="38.5" cy="34.5" r="1.4" fill={CREAM} opacity="0.8" />
        </svg>
      )
    },
  },

  /* 6 ── Plush unicorn ──────────────────────────────────────── */
  {
    kind: 'plush-unicorn-b',
    label: 'Plush Unicorn',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 84,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 96">
          {/* legs */}
          <rect x="24" y="74" width="12" height="18" rx="5" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="48" y="74" width="12" height="18" rx="5" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* body */}
          <ellipse cx="42" cy="64" rx="26" ry="20" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* tail (rainbow) */}
          <path d="M66 56 Q82 52 78 78 Q72 70 64 70 Z" fill={PNK} stroke={PNK_D} strokeWidth="2" />
          <path d="M70 58 Q80 56 78 72" fill="none" stroke={LAV} strokeWidth="3" strokeLinecap="round" />
          {/* head */}
          <ellipse cx="30" cy="34" rx="20" ry="18" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* ear */}
          <path d="M20 20 L16 8 L28 16 Z" fill={p.color} stroke={d} strokeWidth="2" strokeLinejoin="round" />
          {/* horn */}
          <path d="M36 18 L40 0 L44 20 Z" fill={YEL} stroke={YEL_D} strokeWidth="2" strokeLinejoin="round" />
          <line x1="38" y1="14" x2="42" y2="10" stroke={YEL_D} strokeWidth="1.2" />
          <line x1="38" y1="18" x2="43" y2="14" stroke={YEL_D} strokeWidth="1.2" />
          {/* mane */}
          <path d="M44 14 Q56 16 54 30 Q48 24 44 30 Q48 22 44 14 Z" fill={LAV} stroke={LAV_D} strokeWidth="2" />
          <path d="M48 30 Q60 34 56 48 Q50 40 46 46 Q50 38 48 30 Z" fill={PNK} stroke={PNK_D} strokeWidth="2" />
          {/* face */}
          <circle cx="24" cy="34" r="2.6" fill={EYE} />
          <circle cx="22" cy="41" r="3.4" fill={CHEEK} opacity="0.75" />
          <path d="M14 38 Q12 41 16 42" fill="none" stroke={EYE} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    },
  },

  /* 7 ── Plush dino ─────────────────────────────────────────── */
  {
    kind: 'plush-dino-b',
    label: 'Plush Dino',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 96,
    h: 88,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 88">
          {/* feet */}
          <ellipse cx="34" cy="80" rx="11" ry="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="58" cy="80" rx="11" ry="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* tail */}
          <path d="M70 66 Q92 64 90 44 Q80 56 66 56 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* body */}
          <ellipse cx="46" cy="58" rx="28" ry="22" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="44" cy="62" rx="14" ry="12" fill={lt(p.color, 0.35)} opacity="0.8" />
          {/* neck + head */}
          <path d="M20 60 Q8 44 18 28 Q24 18 38 24 L42 50 Q34 60 24 58 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="22" cy="26" rx="16" ry="13" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* back plates */}
          <path d="M56 40 l8 -10 6 12 z" fill={GRN_D} stroke={d} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M68 44 l8 -8 5 11 z" fill={GRN_D} stroke={d} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M40 36 l7 -11 6 12 z" fill={GRN_D} stroke={d} strokeWidth="1.5" strokeLinejoin="round" />
          {/* face */}
          <circle cx="16" cy="24" r="2.8" fill={EYE} />
          <circle cx="17" cy="23" r="1" fill={CREAM} />
          <circle cx="13" cy="30" r="3.2" fill={CHEEK} opacity="0.75" />
          <path d="M8 28 Q5 31 9 32" fill="none" stroke={EYE} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    },
  },

  /* 8 ── Toy piano ──────────────────────────────────────────── */
  {
    kind: 'toy-piano-b',
    label: 'Toy Piano',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e3705a',
    w: 104,
    h: 78,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 78">
          {/* legs */}
          <rect x="14" y="62" width="8" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
          <rect x="82" y="62" width="8" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
          {/* upright body */}
          <rect x="10" y="14" width="84" height="50" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* lid top */}
          <rect x="6" y="8" width="92" height="10" rx="5" fill={lt(p.color, 0.2)} stroke={d} strokeWidth="2.5" />
          {/* music desk panel */}
          <rect x="20" y="20" width="64" height="14" rx="4" fill={CREAM} stroke={d} strokeWidth="1.5" />
          {/* music notes (shapes, no glyphs) */}
          <circle cx="36" cy="29" r="2.6" fill={EYE} />
          <line x1="38.4" y1="29" x2="38.4" y2="22" stroke={EYE} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="58" cy="30" r="2.6" fill={EYE} />
          <line x1="60.4" y1="30" x2="60.4" y2="23" stroke={EYE} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="38.4" y1="22" x2="60.4" y2="23" stroke={EYE} strokeWidth="1.4" strokeLinecap="round" />
          {/* keyboard */}
          <rect x="16" y="40" width="72" height="18" rx="3" fill={CREAM} stroke={d} strokeWidth="2" />
          <line x1="26" y1="40" x2="26" y2="58" stroke={d} strokeWidth="1.2" />
          <line x1="36" y1="40" x2="36" y2="58" stroke={d} strokeWidth="1.2" />
          <line x1="46" y1="40" x2="46" y2="58" stroke={d} strokeWidth="1.2" />
          <line x1="56" y1="40" x2="56" y2="58" stroke={d} strokeWidth="1.2" />
          <line x1="66" y1="40" x2="66" y2="58" stroke={d} strokeWidth="1.2" />
          <line x1="76" y1="40" x2="76" y2="58" stroke={d} strokeWidth="1.2" />
          {/* black keys */}
          <rect x="22" y="40" width="5" height="11" rx="1.5" fill={EYE} />
          <rect x="33" y="40" width="5" height="11" rx="1.5" fill={EYE} />
          <rect x="53" y="40" width="5" height="11" rx="1.5" fill={EYE} />
          <rect x="63" y="40" width="5" height="11" rx="1.5" fill={EYE} />
          <rect x="73" y="40" width="5" height="11" rx="1.5" fill={EYE} />
        </svg>
      )
    },
  },

  /* 9 ── Easel ──────────────────────────────────────────────── */
  {
    kind: 'easel-b',
    label: 'Art Easel',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 82,
    h: 110,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 82 110">
          {/* back leg */}
          <line x1="41" y1="20" x2="58" y2="104" stroke={WOOD} strokeWidth="6" strokeLinecap="round" />
          {/* front legs */}
          <line x1="20" y1="14" x2="14" y2="104" stroke={WOOD_L} strokeWidth="6" strokeLinecap="round" />
          <line x1="62" y1="14" x2="68" y2="104" stroke={WOOD_L} strokeWidth="6" strokeLinecap="round" />
          {/* cross brace */}
          <line x1="16" y1="60" x2="66" y2="60" stroke={WOOD_D} strokeWidth="5" strokeLinecap="round" />
          {/* canvas */}
          <rect x="14" y="14" width="54" height="48" rx="4" fill={CREAM} stroke={WOOD_D} strokeWidth="2.5" />
          {/* painting: a sun + hill in main color */}
          <rect x="18" y="18" width="46" height="40" rx="3" fill={lt(p.color, 0.55)} />
          <circle cx="30" cy="30" r="7" fill={p.color} stroke={d} strokeWidth="1.5" />
          <path d="M18 52 Q34 38 64 50 V58 H18 Z" fill={GRN} stroke={GRN_D} strokeWidth="1.5" />
          <path d="M44 46 q-3 -4 -6 -1 q-3 3 6 8 q9 -5 6 -8 q-3 -3 -6 1 z" fill={PNK} />
          {/* paint tray + blobs */}
          <rect x="12" y="62" width="58" height="6" rx="3" fill={WOOD_D} stroke={WOOD_D} strokeWidth="1.5" />
          <circle cx="22" cy="63" r="2.6" fill={RED} />
          <circle cx="32" cy="63" r="2.6" fill={BLU} />
          <circle cx="42" cy="63" r="2.6" fill={GRN} />
        </svg>
      )
    },
  },

  /* 10 ── Puppet theatre ────────────────────────────────────── */
  {
    kind: 'puppet-theatre-b',
    label: 'Puppet Theatre',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 100,
    h: 108,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 108">
          {/* frame */}
          <rect x="12" y="10" width="76" height="92" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* legs */}
          <rect x="18" y="100" width="9" height="8" rx="3" fill={sh(p.color, 0.7)} />
          <rect x="73" y="100" width="9" height="8" rx="3" fill={sh(p.color, 0.7)} />
          {/* stage opening */}
          <rect x="22" y="34" width="56" height="48" rx="5" fill={EYE} stroke={d} strokeWidth="2" />
          {/* little floor stage */}
          <rect x="22" y="74" width="56" height="8" rx="3" fill={WOOD} />
          {/* curtains tied back */}
          <path d="M22 34 Q34 50 30 82 L22 82 Z" fill={RED} stroke={RED_D} strokeWidth="2" />
          <path d="M78 34 Q66 50 70 82 L78 82 Z" fill={RED} stroke={RED_D} strokeWidth="2" />
          <circle cx="31" cy="58" r="3" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
          <circle cx="69" cy="58" r="3" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
          {/* valance with scallops */}
          <path d="M22 34 H78 V44 Q70 50 62 44 Q54 50 46 44 Q38 50 30 44 Q24 48 22 44 Z" fill={YEL} stroke={YEL_D} strokeWidth="2" />
          {/* topper banner */}
          <path d="M30 10 Q50 0 70 10 L70 18 Q50 12 30 18 Z" fill={lt(p.color, 0.3)} stroke={d} strokeWidth="2" />
          <circle cx="50" cy="13" r="3" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
        </svg>
      )
    },
  },

  /* 11 ── Hopscotch mat (flat, floor-flush) ─────────────────── */
  {
    kind: 'hopscotch-mat-b',
    label: 'Hopscotch Mat',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 86,
    h: 118,
    render: (p) => {
      const d = sh(p.color)
      // counts drawn as dot patterns (no number glyphs)
      const cell = (x: number, y: number, w: number, h: number, fill: string, dots: [number, number][]) => (
        <>
          <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke={d} strokeWidth="2.5" />
          {dots.map(([dx, dy], i) => (
            <circle key={i} cx={x + dx} cy={y + dy} r="2.6" fill={CREAM} />
          ))}
        </>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 118">
          {/* 1 */}
          {cell(30, 100, 26, 16, p.color, [[13, 8]])}
          {/* 2 */}
          {cell(30, 80, 26, 16, lt(p.color, 0.25), [[9, 8], [17, 8]])}
          {/* 3 */}
          {cell(30, 60, 26, 16, p.color, [[7, 8], [13, 8], [19, 8]])}
          {/* 4 & 5 side by side */}
          {cell(8, 40, 26, 16, lt(p.color, 0.25), [[8, 6], [18, 6], [8, 11], [18, 11]])}
          {cell(52, 40, 26, 16, p.color, [[13, 5], [7, 11], [19, 11], [7, 5], [19, 8]])}
          {/* 6 */}
          {cell(30, 20, 26, 16, lt(p.color, 0.25), [[8, 6], [18, 6], [8, 11], [18, 11], [13, 6], [13, 11]])}
          {/* sun semicircle top (goal) */}
          <path d="M30 20 A13 13 0 0 1 56 20 Z" fill={YEL} stroke={YEL_D} strokeWidth="2.5" />
          {/* the throwing stone resting on cell 1 */}
          <circle cx="43" cy="108" r="4.5" fill={RED} stroke={RED_D} strokeWidth="1.5" />
        </svg>
      )
    },
  },

  /* 12 ── Spinning top ──────────────────────────────────────── */
  {
    kind: 'spinning-top-b',
    label: 'Spinning Top',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 66,
    h: 78,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 66 78">
          <ellipse cx="33" cy="73" rx="17" ry="3.5" fill={FLOOR_SH} />
          {/* dome */}
          <path d="M8 30 Q33 4 58 30 Q33 44 8 30 Z" fill={p.color} stroke={d} strokeWidth="2.5" strokeLinejoin="round" />
          {/* pinwheel wedges */}
          <path d="M33 8 L52 27 L33 27 Z" fill={YEL} opacity="0.9" />
          <path d="M14 27 L33 8 L33 27 Z" fill={GRN} opacity="0.85" />
          <path d="M33 27 L52 27 L40 38 Z" fill={BLU} opacity="0.8" />
          <path d="M33 27 L14 27 L26 38 Z" fill={lt(p.color, 0.3)} opacity="0.85" />
          {/* cone to point */}
          <path d="M14 28 Q33 40 52 28 L33 70 Z" fill={p.color} stroke={d} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M14 28 Q33 40 52 28 L33 50 Z" fill={lt(p.color, 0.2)} opacity="0.6" />
          {/* handle knob */}
          <rect x="29" y="2" width="8" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
          <circle cx="33" cy="4" r="4" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
          {/* tip */}
          <circle cx="33" cy="70" r="3" fill={EYE} stroke="#2a201a" strokeWidth="1.5" />
        </svg>
      )
    },
  },

  /* 13 ── Jump rope ─────────────────────────────────────────── */
  {
    kind: 'jump-rope-b',
    label: 'Jump Rope',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 104,
    h: 78,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 78">
          <ellipse cx="52" cy="72" rx="46" ry="4" fill={FLOOR_SH} />
          {/* big looping rope */}
          <path
            d="M22 60 Q4 30 30 18 Q60 4 74 24 Q88 44 64 50 Q44 56 52 38 Q60 24 78 30"
            fill="none"
            stroke={p.color}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M22 60 Q4 30 30 18 Q60 4 74 24 Q88 44 64 50 Q44 56 52 38 Q60 24 78 30"
            fill="none"
            stroke={d}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />
          {/* handles */}
          <rect x="10" y="54" width="10" height="20" rx="5" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
          <rect x="9" y="50" width="12" height="6" rx="3" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
          <rect x="80" y="26" width="10" height="20" rx="5" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" transform="rotate(18 85 36)" />
          <rect x="79" y="22" width="12" height="6" rx="3" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" transform="rotate(18 85 25)" />
          {/* little star spark */}
          <path d="M50 16 l1.5 3 3 .5 -2.2 2.2 .5 3 -2.8 -1.5 -2.8 1.5 .5 -3 -2.2 -2.2 3 -.5 z" fill={YEL} stroke={YEL_D} strokeWidth="0.8" />
        </svg>
      )
    },
  },

  /* 14 ── Toy castle ────────────────────────────────────────── */
  {
    kind: 'toy-castle-b',
    label: 'Toy Castle',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 108,
    h: 110,
    render: (p) => {
      const d = sh(p.color)
      const merlon = (x: number, y: number, w: number) => (
        <>
          <rect x={x} y={y} width={w} height="7" fill={p.color} stroke={d} strokeWidth="1.5" />
          <rect x={x + w + 4} y={y} width={w} height="7" fill={p.color} stroke={d} strokeWidth="1.5" />
        </>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 108 110">
          {/* central keep */}
          <rect x="38" y="40" width="32" height="64" rx="3" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* side towers */}
          <rect x="12" y="54" width="26" height="50" rx="3" fill={lt(p.color, 0.15)} stroke={d} strokeWidth="2.5" />
          <rect x="70" y="54" width="26" height="50" rx="3" fill={lt(p.color, 0.15)} stroke={d} strokeWidth="2.5" />
          {/* battlements */}
          {merlon(40, 34, 8)}
          {merlon(13, 48, 7)}
          {merlon(71, 48, 7)}
          {/* tower cone roofs */}
          <path d="M9 54 L25 30 L41 54 Z" fill={LAV} stroke={LAV_D} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M67 54 L83 30 L99 54 Z" fill={LAV} stroke={LAV_D} strokeWidth="2.5" strokeLinejoin="round" />
          {/* central tall roof */}
          <path d="M36 40 L54 8 L72 40 Z" fill={LAV} stroke={LAV_D} strokeWidth="2.5" strokeLinejoin="round" />
          {/* pennant flags */}
          <line x1="25" y1="30" x2="25" y2="18" stroke={WOOD_D} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M25 18 L34 21 L25 24 Z" fill={RED} stroke={RED_D} strokeWidth="1" />
          <line x1="54" y1="8" x2="54" y2="-2" stroke={WOOD_D} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M54 -2 L64 1 L54 4 Z" fill={YEL} stroke={YEL_D} strokeWidth="1" />
          <line x1="83" y1="30" x2="83" y2="18" stroke={WOOD_D} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M83 18 L92 21 L83 24 Z" fill={GRN} stroke={GRN_D} strokeWidth="1" />
          {/* arched gate */}
          <path d="M46 104 V64 Q46 54 54 54 Q62 54 62 64 V104 Z" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
          <line x1="54" y1="56" x2="54" y2="104" stroke={WOOD_D} strokeWidth="1.5" />
          <line x1="46" y1="74" x2="62" y2="74" stroke={WOOD_D} strokeWidth="1.5" />
          <line x1="46" y1="90" x2="62" y2="90" stroke={WOOD_D} strokeWidth="1.5" />
          {/* tower windows */}
          <rect x="20" y="64" width="10" height="13" rx="5" fill={EYE} />
          <rect x="78" y="64" width="10" height="13" rx="5" fill={EYE} />
          {/* heart window on keep */}
          <path d="M54 30 q-3 -4 -6 -1 q-3 3 6 9 q9 -6 6 -9 q-3 -3 -6 1 z" fill={CREAM} />
        </svg>
      )
    },
  },

  /* 15 ── Wooden stacking rings ─────────────────────────────── */
  {
    kind: 'stacking-rings-b',
    label: 'Stacking Rings',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 78,
    h: 80,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 80">
          <ellipse cx="39" cy="75" rx="32" ry="4" fill={FLOOR_SH} />
          {/* base + peg */}
          <ellipse cx="39" cy="70" rx="30" ry="8" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
          <rect x="35" y="14" width="8" height="52" rx="4" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
          {/* rings, largest to smallest */}
          <ellipse cx="39" cy="62" rx="28" ry="9" fill={RED} stroke={RED_D} strokeWidth="2" />
          <ellipse cx="39" cy="62" rx="9" ry="3" fill={sh(RED, 0.7)} />
          <ellipse cx="39" cy="50" rx="23" ry="8" fill={YEL} stroke={YEL_D} strokeWidth="2" />
          <ellipse cx="39" cy="50" rx="8" ry="2.6" fill={sh(YEL, 0.7)} />
          <ellipse cx="39" cy="40" rx="18" ry="7" fill={GRN} stroke={GRN_D} strokeWidth="2" />
          <ellipse cx="39" cy="40" rx="7" ry="2.4" fill={sh(GRN, 0.7)} />
          <ellipse cx="39" cy="31" rx="13" ry="6" fill={p.color} stroke={d} strokeWidth="2" />
          <ellipse cx="39" cy="31" rx="6" ry="2" fill={sh(p.color, 0.7)} />
          {/* topper ball */}
          <circle cx="39" cy="14" r="7" fill={PNK} stroke={PNK_D} strokeWidth="2" />
          <circle cx="36" cy="11" r="2" fill={CREAM} opacity="0.7" />
        </svg>
      )
    },
  },

  /* 16 ── Rainbow stacker arches ────────────────────────────── */
  {
    kind: 'rainbow-stacker-b',
    label: 'Rainbow Stacker',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e3705a',
    w: 96,
    h: 64,
    render: (p) => {
      const d = sh(p.color)
      const arch = (r: number, color: string, stroke: string) => (
        <path
          d={`M${48 - r} 56 A${r} ${r} 0 0 1 ${48 + r} 56`}
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="butt"
        />
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 64">
          <ellipse cx="48" cy="60" rx="42" ry="3.5" fill={FLOOR_SH} />
          {arch(42, p.color, d)}
          {arch(33, YEL, YEL_D)}
          {arch(24, GRN, GRN_D)}
          {arch(15, BLU, BLU_D)}
          {arch(7, LAV, LAV_D)}
          {/* outline edges on outer arch for definition */}
          <path d="M6 56 A42 42 0 0 1 90 56" fill="none" stroke={d} strokeWidth="1.6" opacity="0.4" />
          {/* base line */}
          <rect x="4" y="56" width="88" height="5" rx="2.5" fill={WOOD} stroke={WOOD_D} strokeWidth="1.5" />
          {/* little bird perched on top */}
          <ellipse cx="48" cy="11" rx="5" ry="4" fill={CREAM} stroke={CREAM_D} strokeWidth="1.5" />
          <circle cx="46" cy="10" r="1" fill={EYE} />
          <path d="M43 11 l-2.5 1 2.5 1 z" fill={YEL} stroke={YEL_D} strokeWidth="0.6" />
        </svg>
      )
    },
  },

  /* 17 ── Toy boat ──────────────────────────────────────────── */
  {
    kind: 'toy-boat-b',
    label: 'Toy Sailboat',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 84,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 96">
          <ellipse cx="42" cy="90" rx="38" ry="4" fill={FLOOR_SH} />
          {/* mast */}
          <rect x="40" y="14" width="4" height="58" rx="2" fill={WOOD_D} />
          {/* big sail (recolorable) */}
          <path d="M44 16 Q70 36 44 62 Z" fill={p.color} stroke={d} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M44 22 Q60 38 44 54" fill="none" stroke={lt(p.color, 0.4)} strokeWidth="2" />
          {/* front sail */}
          <path d="M40 20 Q22 42 40 62 Z" fill={CREAM} stroke={CREAM_D} strokeWidth="2.5" strokeLinejoin="round" />
          {/* pennant */}
          <path d="M42 8 L56 11 L42 14 Z" fill={RED} stroke={RED_D} strokeWidth="1.5" strokeLinejoin="round" />
          {/* hull */}
          <path d="M10 66 H74 L66 82 Q42 90 18 82 Z" fill={RED} stroke={RED_D} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="14" y="68" width="56" height="5" rx="2.5" fill={CREAM} opacity="0.85" />
          {/* portholes */}
          <circle cx="30" cy="77" r="3" fill={BLU} stroke={BLU_D} strokeWidth="1.2" />
          <circle cx="54" cy="77" r="3" fill={BLU} stroke={BLU_D} strokeWidth="1.2" />
        </svg>
      )
    },
  },

  /* 18 ── Wobbling roly-poly toy ────────────────────────────── */
  {
    kind: 'roly-poly-b',
    label: 'Wobble Toy',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 66,
    h: 82,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 66 82">
          <ellipse cx="33" cy="76" rx="22" ry="4" fill={FLOOR_SH} />
          {/* rounded weighted base */}
          <path d="M9 44 Q9 74 33 74 Q57 74 57 44 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* belly band */}
          <path d="M11 56 Q33 64 55 56" fill="none" stroke={lt(p.color, 0.35)} strokeWidth="6" strokeLinecap="round" />
          {/* head */}
          <circle cx="33" cy="32" r="22" fill={lt(p.color, 0.18)} stroke={d} strokeWidth="2.5" />
          {/* ears */}
          <circle cx="16" cy="18" r="7" fill={lt(p.color, 0.18)} stroke={d} strokeWidth="2.5" />
          <circle cx="50" cy="18" r="7" fill={lt(p.color, 0.18)} stroke={d} strokeWidth="2.5" />
          <circle cx="16" cy="18" r="3" fill={PNK} />
          <circle cx="50" cy="18" r="3" fill={PNK} />
          {/* face */}
          <circle cx="26" cy="32" r="2.8" fill={EYE} />
          <circle cx="40" cy="32" r="2.8" fill={EYE} />
          <circle cx="27" cy="31" r="1" fill={CREAM} />
          <circle cx="41" cy="31" r="1" fill={CREAM} />
          <circle cx="22" cy="39" r="3.4" fill={CHEEK} opacity="0.75" />
          <circle cx="44" cy="39" r="3.4" fill={CHEEK} opacity="0.75" />
          <path d="M29 40 Q33 44 37 40" fill="none" stroke={EYE} strokeWidth="1.6" strokeLinecap="round" />
          {/* little bell on belly */}
          <circle cx="33" cy="60" r="4" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
          <line x1="33" y1="58" x2="33" y2="62" stroke={YEL_D} strokeWidth="1" />
        </svg>
      )
    },
  },
]
