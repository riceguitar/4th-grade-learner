import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * TOYS — recolorable "Bluey-ish" flat-vector toy stickers.
 * The MAIN body uses p.color; secondary accents (faces, wheels, wood, stripes)
 * are fixed warm tones. Floor toys are drawn bottom-anchored so they "sit" on
 * the floor; the kite & balloon are wall pieces that hang. A thin darker outline
 * (a darker shade of the fill) gives gentle definition. Tiny charming details —
 * little faces, knobs, stitches — keep them friendly and readable at 40-90px.
 */

/* ---- tiny color helpers (no deps) ---- */
function clamp(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)))
}
function shade(hex: string, amt: number): string {
  // amt < 1 darkens, amt > 1 lightens
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  const f = (v: number) =>
    clamp(amt <= 1 ? v * amt : v + (255 - v) * (amt - 1))
      .toString(16)
      .padStart(2, '0')
  return `#${f(r)}${f(g)}${f(b)}`
}
const dark = (hex: string) => shade(hex, 0.74) // outline shade
const deep = (hex: string) => shade(hex, 0.6) // deeper shadow
const lite = (hex: string) => shade(hex, 1.18) // soft highlight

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
const STR = '#7a6a58' // string/cord

export const TOYS: RoomStickerDef[] = [
  /* 1 ── Teddy bear ─────────────────────────────────────────── */
  {
    kind: 'toy-teddy',
    label: 'Teddy Bear',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 76,
    h: 88,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 76 88">
        {/* legs */}
        <ellipse cx="27" cy="78" rx="13" ry="9" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="49" cy="78" rx="13" ry="9" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="27" cy="80" rx="6" ry="4" fill={SNOUT} stroke={SNOUT_D} strokeWidth="1.5" />
        <ellipse cx="49" cy="80" rx="6" ry="4" fill={SNOUT} stroke={SNOUT_D} strokeWidth="1.5" />
        {/* arms */}
        <ellipse cx="14" cy="52" rx="10" ry="13" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="62" cy="52" rx="10" ry="13" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* belly */}
        <ellipse cx="38" cy="56" rx="22" ry="22" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="38" cy="58" rx="13" ry="14" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.5" opacity="0.85" />
        {/* head */}
        <circle cx="38" cy="24" r="19" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* ears */}
        <circle cx="22" cy="11" r="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <circle cx="54" cy="11" r="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <circle cx="22" cy="11" r="3.5" fill={SNOUT} />
        <circle cx="54" cy="11" r="3.5" fill={SNOUT} />
        {/* muzzle */}
        <ellipse cx="38" cy="29" rx="11" ry="8" fill={SNOUT} stroke={SNOUT_D} strokeWidth="2" />
        <ellipse cx="38" cy="25" rx="3" ry="2.4" fill={EYE} />
        {/* eyes + cheeks */}
        <circle cx="30" cy="19" r="2.6" fill={EYE} />
        <circle cx="46" cy="19" r="2.6" fill={EYE} />
        <circle cx="27" cy="26" r="3" fill={CHEEK} opacity="0.7" />
        <circle cx="49" cy="26" r="3" fill={CHEEK} opacity="0.7" />
        <path d="M34 31 Q38 34 42 31" fill="none" stroke={EYE} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },

  /* 2 ── Building blocks stack ──────────────────────────────── */
  {
    kind: 'toy-blocks',
    label: 'Building Blocks',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e3705a',
    w: 84,
    h: 84,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 84 84">
        {/* bottom block (recolorable) */}
        <rect x="14" y="50" width="32" height="30" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <text x="30" y="71" fontSize="18" fontWeight="700" textAnchor="middle" fill={CREAM} fontFamily="Arial, sans-serif">A</text>
        {/* right block */}
        <rect x="48" y="52" width="28" height="28" rx="6" fill={GRN} stroke={GRN_D} strokeWidth="2.5" />
        <text x="62" y="72" fontSize="16" fontWeight="700" textAnchor="middle" fill={CREAM} fontFamily="Arial, sans-serif">B</text>
        {/* middle stacked block */}
        <rect x="22" y="22" width="30" height="30" rx="6" fill={BLU} stroke={BLU_D} strokeWidth="2.5" />
        <text x="37" y="44" fontSize="18" fontWeight="700" textAnchor="middle" fill={CREAM} fontFamily="Arial, sans-serif">C</text>
        {/* top block */}
        <rect x="30" y="2" width="24" height="22" rx="5" fill={YEL} stroke={YEL_D} strokeWidth="2.5" />
        <circle cx="42" cy="13" r="5" fill={CREAM} stroke={YEL_D} strokeWidth="1.5" />
      </svg>
    ),
  },

  /* 3 ── Bouncy ball ────────────────────────────────────────── */
  {
    kind: 'toy-ball',
    label: 'Bouncy Ball',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e3705a',
    w: 70,
    h: 70,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 70 70">
        {/* shadow */}
        <ellipse cx="35" cy="65" rx="22" ry="4" fill="#000000" opacity="0.1" />
        {/* ball */}
        <circle cx="35" cy="33" r="30" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* curved stripe bands */}
        <path d="M9 22 Q35 32 61 22" fill="none" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
        <path d="M9 44 Q35 34 61 44" fill="none" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
        <path d="M9 22 Q35 32 61 22" fill="none" stroke={YEL} strokeWidth="2.5" strokeLinecap="round" />
        {/* star accent */}
        <path d="M35 14 l3 6 6 1 -4.5 4.5 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4.5 6 -1 z" fill={YEL} stroke={YEL_D} strokeWidth="1" />
        {/* shine */}
        <ellipse cx="24" cy="20" rx="6" ry="4" fill={CREAM} opacity="0.55" />
      </svg>
    ),
  },

  /* 4 ── Toy car ────────────────────────────────────────────── */
  {
    kind: 'toy-car',
    label: 'Toy Car',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 104,
    h: 64,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 104 64">
        {/* body */}
        <path
          d="M8 46 Q8 34 18 32 L30 22 Q34 16 44 16 H70 Q80 16 84 24 L92 32 Q98 34 98 44 V50 Q98 54 94 54 H12 Q8 54 8 50 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* roof highlight */}
        <path d="M34 22 Q36 18 44 18 H68 Q76 18 80 25 L82 32 H34 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* windows */}
        <rect x="40" y="22" width="14" height="10" rx="3" fill={CREAM} stroke={dark(p.color)} strokeWidth="1.5" />
        <rect x="58" y="22" width="14" height="10" rx="3" fill={CREAM} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* headlight + stripe */}
        <circle cx="94" cy="40" r="3.5" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
        <rect x="12" y="42" width="80" height="4" rx="2" fill={CREAM} opacity="0.7" />
        {/* wheels */}
        <circle cx="28" cy="52" r="11" fill={EYE} stroke="#2a201a" strokeWidth="2" />
        <circle cx="76" cy="52" r="11" fill={EYE} stroke="#2a201a" strokeWidth="2" />
        <circle cx="28" cy="52" r="4.5" fill={CREAM} />
        <circle cx="76" cy="52" r="4.5" fill={CREAM} />
      </svg>
    ),
  },

  /* 5 ── Rag doll ───────────────────────────────────────────── */
  {
    kind: 'toy-doll',
    label: 'Rag Doll',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 64,
    h: 90,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 64 90">
        {/* legs */}
        <rect x="22" y="64" width="8" height="22" rx="4" fill={SNOUT} stroke={SNOUT_D} strokeWidth="2" />
        <rect x="34" y="64" width="8" height="22" rx="4" fill={SNOUT} stroke={SNOUT_D} strokeWidth="2" />
        <ellipse cx="26" cy="86" rx="6" ry="4" fill={RED} stroke={RED_D} strokeWidth="1.5" />
        <ellipse cx="38" cy="86" rx="6" ry="4" fill={RED} stroke={RED_D} strokeWidth="1.5" />
        {/* dress (recolorable) */}
        <path d="M32 36 Q20 36 16 66 Q32 74 48 66 Q44 36 32 36 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <circle cx="32" cy="48" r="2.4" fill={CREAM} />
        <circle cx="32" cy="58" r="2.4" fill={CREAM} />
        {/* arms */}
        <rect x="8" y="40" width="8" height="18" rx="4" fill={SNOUT} stroke={SNOUT_D} strokeWidth="2" transform="rotate(20 12 49)" />
        <rect x="48" y="40" width="8" height="18" rx="4" fill={SNOUT} stroke={SNOUT_D} strokeWidth="2" transform="rotate(-20 52 49)" />
        {/* hair */}
        <circle cx="32" cy="20" r="18" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* face */}
        <circle cx="32" cy="22" r="13" fill={SNOUT} stroke={SNOUT_D} strokeWidth="2.5" />
        {/* pigtails */}
        <circle cx="15" cy="20" r="6" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <circle cx="49" cy="20" r="6" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <circle cx="15" cy="20" r="2.4" fill={RED} />
        <circle cx="49" cy="20" r="2.4" fill={RED} />
        {/* eyes + smile */}
        <circle cx="27" cy="21" r="2.4" fill={EYE} />
        <circle cx="37" cy="21" r="2.4" fill={EYE} />
        <circle cx="25" cy="26" r="2.6" fill={CHEEK} opacity="0.7" />
        <circle cx="39" cy="26" r="2.6" fill={CHEEK} opacity="0.7" />
        <path d="M29 27 Q32 30 35 27" fill="none" stroke={EYE} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },

  /* 6 ── Rocking horse ──────────────────────────────────────── */
  {
    kind: 'toy-rocking-horse',
    label: 'Rocking Horse',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 116,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 116 96">
        {/* rocker */}
        <path d="M10 80 Q58 96 106 80" fill="none" stroke={WOOD} strokeWidth="8" strokeLinecap="round" />
        <path d="M10 80 Q58 96 106 80" fill="none" stroke={WOOD_D} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        {/* legs */}
        <rect x="34" y="56" width="9" height="28" rx="4" fill={WOOD} stroke={WOOD_D} strokeWidth="2" transform="rotate(-12 38 70)" />
        <rect x="74" y="56" width="9" height="28" rx="4" fill={WOOD} stroke={WOOD_D} strokeWidth="2" transform="rotate(12 78 70)" />
        {/* body */}
        <ellipse cx="58" cy="50" rx="34" ry="18" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* tail */}
        <path d="M90 44 Q104 40 100 62 Q96 56 88 54 Z" fill={CREAM} stroke={CREAM_D} strokeWidth="2" />
        {/* neck + head */}
        <path d="M24 50 Q14 30 24 18 Q30 10 40 16 L44 40 Q40 50 30 50 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* mane */}
        <path d="M30 14 Q42 10 44 28 Q38 22 32 26 Q34 18 30 14 Z" fill={CREAM} stroke={CREAM_D} strokeWidth="2" />
        {/* ear */}
        <path d="M26 16 L22 6 L32 12 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2" />
        {/* saddle */}
        <path d="M44 40 Q58 32 74 40 Q72 50 58 50 Q48 50 44 40 Z" fill={RED} stroke={RED_D} strokeWidth="2.5" />
        {/* face */}
        <circle cx="26" cy="24" r="2.4" fill={EYE} />
        <circle cx="20" cy="28" r="2.4" fill={CHEEK} opacity="0.7" />
        <circle cx="20" cy="22" r="1.6" fill={EYE} opacity="0.6" />
      </svg>
    ),
  },

  /* 7 ── Kite (wall) ────────────────────────────────────────── */
  {
    kind: 'toy-kite',
    label: 'Kite',
    category: 'toys',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 70,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 70 96">
        {/* tail string with bows */}
        <path d="M35 60 Q44 72 30 80 Q44 88 34 96" fill="none" stroke={STR} strokeWidth="2" strokeLinecap="round" />
        <path d="M40 66 l5 -2 -1 5 5 -1 -2 5 z" fill={RED} stroke={RED_D} strokeWidth="1.5" />
        <path d="M26 78 l5 -2 -1 5 5 -1 -2 5 z" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
        <path d="M40 90 l5 -2 -1 5 5 -1 -2 5 z" fill={GRN} stroke={GRN_D} strokeWidth="1.5" />
        {/* diamond body */}
        <path d="M35 4 L62 32 L35 60 L8 32 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" strokeLinejoin="round" />
        {/* spar quarters */}
        <path d="M35 4 L35 60" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        <path d="M8 32 L62 32" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        <path d="M35 4 L62 32 L35 32 Z" fill={CREAM} opacity="0.85" />
        <path d="M35 60 L8 32 L35 32 Z" fill={YEL} opacity="0.8" />
        <path d="M35 4 L8 32 L35 32 Z" fill={lite(p.color)} opacity="0.9" />
      </svg>
    ),
  },

  /* 8 ── Toy train engine ───────────────────────────────────── */
  {
    kind: 'toy-train',
    label: 'Toy Train',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e3705a',
    w: 110,
    h: 76,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 110 76">
        {/* base/chassis */}
        <rect x="8" y="46" width="96" height="14" rx="5" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* boiler */}
        <rect x="14" y="26" width="56" height="24" rx="11" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* cab */}
        <path d="M70 18 H94 Q98 18 98 24 V50 H70 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="76" y="24" width="16" height="14" rx="4" fill={CREAM} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* chimney + steam */}
        <rect x="20" y="14" width="12" height="14" rx="3" fill={EYE} stroke="#2a201a" strokeWidth="2" />
        <circle cx="26" cy="8" r="5" fill={CREAM} opacity="0.85" />
        <circle cx="34" cy="5" r="3.5" fill={CREAM} opacity="0.7" />
        {/* dome */}
        <rect x="44" y="18" width="12" height="10" rx="5" fill={YEL} stroke={YEL_D} strokeWidth="2" />
        {/* lamp */}
        <circle cx="16" cy="38" r="4" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
        {/* wheels */}
        <circle cx="26" cy="60" r="11" fill={EYE} stroke="#2a201a" strokeWidth="2" />
        <circle cx="56" cy="60" r="11" fill={EYE} stroke="#2a201a" strokeWidth="2" />
        <circle cx="86" cy="60" r="9" fill={EYE} stroke="#2a201a" strokeWidth="2" />
        <circle cx="26" cy="60" r="4" fill={RED} />
        <circle cx="56" cy="60" r="4" fill={RED} />
        <circle cx="86" cy="60" r="3.5" fill={RED} />
      </svg>
    ),
  },

  /* 9 ── Robot ──────────────────────────────────────────────── */
  {
    kind: 'toy-robot',
    label: 'Robot',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 74,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 74 92">
        {/* feet */}
        <rect x="20" y="80" width="14" height="10" rx="4" fill={EYE} stroke="#2a201a" strokeWidth="2" />
        <rect x="40" y="80" width="14" height="10" rx="4" fill={EYE} stroke="#2a201a" strokeWidth="2" />
        {/* legs */}
        <rect x="24" y="66" width="8" height="16" rx="3" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="42" y="66" width="8" height="16" rx="3" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* arms */}
        <rect x="6" y="38" width="8" height="26" rx="4" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="60" y="38" width="8" height="26" rx="4" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <circle cx="10" cy="66" r="5" fill={YEL} stroke={YEL_D} strokeWidth="2" />
        <circle cx="64" cy="66" r="5" fill={YEL} stroke={YEL_D} strokeWidth="2" />
        {/* body */}
        <rect x="16" y="34" width="42" height="36" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* control panel */}
        <rect x="24" y="42" width="26" height="18" rx="4" fill={CREAM} stroke={dark(p.color)} strokeWidth="1.5" />
        <circle cx="30" cy="51" r="3" fill={RED} stroke={RED_D} strokeWidth="1" />
        <circle cx="44" cy="51" r="3" fill={GRN} stroke={GRN_D} strokeWidth="1" />
        {/* head */}
        <rect x="22" y="10" width="30" height="24" rx="7" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* antenna */}
        <line x1="37" y1="10" x2="37" y2="2" stroke={dark(p.color)} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="37" cy="2" r="3" fill={RED} stroke={RED_D} strokeWidth="1.5" />
        {/* eyes + smile */}
        <circle cx="30" cy="20" r="3.4" fill={EYE} />
        <circle cx="44" cy="20" r="3.4" fill={EYE} />
        <circle cx="31" cy="19" r="1.2" fill={CREAM} />
        <circle cx="45" cy="19" r="1.2" fill={CREAM} />
        <path d="M30 27 Q37 31 44 27" fill="none" stroke={EYE} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },

  /* 10 ── Toy drum ──────────────────────────────────────────── */
  {
    kind: 'toy-drum',
    label: 'Toy Drum',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e3705a',
    w: 90,
    h: 76,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 90 76">
        {/* drumsticks */}
        <line x1="6" y1="14" x2="34" y2="40" stroke={WOOD} strokeWidth="4" strokeLinecap="round" />
        <line x1="84" y1="14" x2="56" y2="40" stroke={WOOD} strokeWidth="4" strokeLinecap="round" />
        <circle cx="6" cy="14" r="5" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
        <circle cx="84" cy="14" r="5" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
        {/* drum shell */}
        <rect x="18" y="34" width="54" height="34" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* zigzag tension cords */}
        <path d="M20 38 L40 64 L60 38 L70 64" fill="none" stroke={YEL} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M20 64 L40 38 L60 64 L70 38" fill="none" stroke={YEL} strokeWidth="2.5" strokeLinejoin="round" />
        {/* rims */}
        <rect x="14" y="30" width="62" height="10" rx="5" fill={CREAM} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="14" y="62" width="62" height="10" rx="5" fill={CREAM} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* lugs */}
        <circle cx="24" cy="35" r="2.4" fill={BLU} />
        <circle cx="45" cy="35" r="2.4" fill={BLU} />
        <circle cx="66" cy="35" r="2.4" fill={BLU} />
      </svg>
    ),
  },

  /* 11 ── Jack-in-the-box ───────────────────────────────────── */
  {
    kind: 'toy-jack-box',
    label: 'Jack-in-the-Box',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 74,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 74 96">
        {/* box */}
        <rect x="14" y="54" width="46" height="38" rx="7" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="20" y="62" width="34" height="24" rx="4" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* crank */}
        <line x1="60" y1="74" x2="68" y2="74" stroke={WOOD_D} strokeWidth="3" strokeLinecap="round" />
        <circle cx="70" cy="74" r="4" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
        {/* open lid */}
        <path d="M12 54 L34 44 L62 54 Z" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2.5" strokeLinejoin="round" />
        {/* spring */}
        <path d="M37 54 q-9 -3 0 -7 q9 -3 0 -7 q-9 -3 0 -7" fill="none" stroke={STR} strokeWidth="3" strokeLinecap="round" />
        {/* jack head */}
        <circle cx="37" cy="20" r="14" fill={CREAM} stroke={CREAM_D} strokeWidth="2.5" />
        {/* jester hat */}
        <path d="M23 16 Q24 2 37 4 Q50 2 51 16 Z" fill={RED} stroke={RED_D} strokeWidth="2.5" />
        <circle cx="23" cy="14" r="3" fill={GRN} stroke={GRN_D} strokeWidth="1.5" />
        <circle cx="51" cy="14" r="3" fill={BLU} stroke={BLU_D} strokeWidth="1.5" />
        <circle cx="37" cy="4" r="3" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
        {/* face */}
        <circle cx="32" cy="20" r="2.4" fill={EYE} />
        <circle cx="42" cy="20" r="2.4" fill={EYE} />
        <circle cx="29" cy="25" r="3" fill={CHEEK} opacity="0.7" />
        <circle cx="45" cy="25" r="3" fill={CHEEK} opacity="0.7" />
        <path d="M32 26 Q37 30 42 26" fill="none" stroke={EYE} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },

  /* 12 ── Mini dollhouse ────────────────────────────────────── */
  {
    kind: 'toy-dollhouse',
    label: 'Mini Dollhouse',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 96,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 96 92">
        {/* house body */}
        <rect x="16" y="40" width="64" height="48" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* roof */}
        <path d="M10 42 L48 12 L86 42 Z" fill={RED} stroke={RED_D} strokeWidth="2.5" strokeLinejoin="round" />
        {/* chimney */}
        <rect x="66" y="20" width="9" height="16" rx="2" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* door */}
        <path d="M40 88 V60 Q40 54 48 54 Q56 54 56 60 V88 Z" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        <circle cx="52" cy="72" r="2" fill={YEL} />
        {/* windows */}
        <rect x="22" y="50" width="14" height="14" rx="3" fill={CREAM} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="60" y="50" width="14" height="14" rx="3" fill={CREAM} stroke={dark(p.color)} strokeWidth="2" />
        <line x1="29" y1="50" x2="29" y2="64" stroke={dark(p.color)} strokeWidth="1.2" />
        <line x1="22" y1="57" x2="36" y2="57" stroke={dark(p.color)} strokeWidth="1.2" />
        <line x1="67" y1="50" x2="67" y2="64" stroke={dark(p.color)} strokeWidth="1.2" />
        <line x1="60" y1="57" x2="74" y2="57" stroke={dark(p.color)} strokeWidth="1.2" />
        {/* heart in roof */}
        <path d="M48 30 q-3 -4 -6 -1 q-3 3 6 8 q9 -5 6 -8 q-3 -3 -6 1 z" fill={CREAM} />
      </svg>
    ),
  },

  /* 13 ── Balloon (wall) ────────────────────────────────────── */
  {
    kind: 'toy-balloon',
    label: 'Balloon',
    category: 'toys',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e3705a',
    w: 58,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 58 92">
        {/* string */}
        <path d="M29 64 Q22 76 29 84 Q36 90 29 92" fill="none" stroke={STR} strokeWidth="2" strokeLinecap="round" />
        {/* balloon */}
        <path d="M29 4 Q53 4 53 32 Q53 56 29 62 Q5 56 5 32 Q5 4 29 4 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* knot */}
        <path d="M29 60 L24 67 H34 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2" strokeLinejoin="round" />
        {/* shine */}
        <ellipse cx="20" cy="22" rx="6" ry="9" fill={CREAM} opacity="0.5" transform="rotate(-20 20 22)" />
        <circle cx="14" cy="36" r="2.4" fill={CREAM} opacity="0.4" />
      </svg>
    ),
  },

  /* 14 ── Stuffed bunny ─────────────────────────────────────── */
  {
    kind: 'toy-bunny',
    label: 'Stuffed Bunny',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fff3e0',
    w: 70,
    h: 94,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 70 94">
        {/* feet */}
        <ellipse cx="26" cy="84" rx="10" ry="7" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="44" cy="84" rx="10" ry="7" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <circle cx="26" cy="85" r="3" fill={PNK} opacity="0.8" />
        <circle cx="44" cy="85" r="3" fill={PNK} opacity="0.8" />
        {/* body */}
        <ellipse cx="35" cy="62" rx="20" ry="22" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="35" cy="64" rx="11" ry="13" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.2" opacity="0.7" />
        {/* arms */}
        <ellipse cx="16" cy="56" rx="8" ry="11" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="54" cy="56" rx="8" ry="11" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* head */}
        <circle cx="35" cy="32" r="17" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* ears */}
        <ellipse cx="24" cy="10" rx="6" ry="16" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="46" cy="10" rx="6" ry="16" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="24" cy="10" rx="2.6" ry="10" fill={PNK} />
        <ellipse cx="46" cy="10" rx="2.6" ry="10" fill={PNK} />
        {/* face */}
        <circle cx="29" cy="30" r="2.6" fill={EYE} />
        <circle cx="41" cy="30" r="2.6" fill={EYE} />
        <circle cx="25" cy="36" r="3" fill={CHEEK} opacity="0.7" />
        <circle cx="45" cy="36" r="3" fill={CHEEK} opacity="0.7" />
        <path d="M35 35 l-2.5 3 h5 z" fill={PNK} stroke={PNK_D} strokeWidth="1" />
        <path d="M35 38 Q35 41 31 41 M35 38 Q35 41 39 41" fill="none" stroke={EYE} strokeWidth="1.4" strokeLinecap="round" />
        {/* bow tie */}
        <path d="M35 47 l-7 -4 v8 z M35 47 l7 -4 v8 z" fill={PNK} stroke={PNK_D} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="35" cy="47" r="2.4" fill={PNK_D} />
      </svg>
    ),
  },

  /* 15 ── Spinning top ──────────────────────────────────────── */
  {
    kind: 'toy-spinning-top',
    label: 'Spinning Top',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 64,
    h: 76,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 64 76">
        {/* shadow */}
        <ellipse cx="32" cy="71" rx="16" ry="3.5" fill="#000000" opacity="0.1" />
        {/* cone body */}
        <path d="M12 26 Q32 12 52 26 L32 68 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" strokeLinejoin="round" />
        {/* color wedges */}
        <path d="M32 19 L52 26 L32 40 Z" fill={YEL} opacity="0.9" />
        <path d="M32 40 L52 26 L32 68 Z" fill={RED} opacity="0.75" />
        <path d="M12 26 L32 19 L32 40 Z" fill={GRN} opacity="0.85" />
        <path d="M12 26 L32 40 L32 68 Z" fill={lite(p.color)} opacity="0.55" />
        {/* top dome rim */}
        <path d="M12 26 Q32 12 52 26 Q32 36 12 26 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* handle/knob */}
        <rect x="28" y="2" width="8" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <circle cx="32" cy="4" r="4" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2" />
        {/* tip */}
        <circle cx="32" cy="68" r="3" fill={EYE} stroke="#2a201a" strokeWidth="1.5" />
      </svg>
    ),
  },

  /* 16 ── Xylophone ─────────────────────────────────────────── */
  {
    kind: 'toy-xylophone',
    label: 'Xylophone',
    category: 'toys',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 110,
    h: 64,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 110 64">
        {/* frame */}
        <path d="M8 56 L20 26 H94 L102 56 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" strokeLinejoin="round" />
        {/* feet */}
        <rect x="10" y="54" width="12" height="8" rx="3" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="88" y="54" width="12" height="8" rx="3" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* bars (rainbow, descending) */}
        <rect x="22" y="30" width="64" height="6" rx="3" fill={RED} stroke={RED_D} strokeWidth="1.5" />
        <rect x="24" y="38" width="60" height="6" rx="3" fill={'#e8924a'} stroke={'#c4742f'} strokeWidth="1.5" />
        <rect x="26" y="46" width="56" height="6" rx="3" fill={YEL} stroke={YEL_D} strokeWidth="1.5" />
        {/* a few more thin bars suggested on top row gaps */}
        <rect x="22" y="30" width="64" height="6" rx="3" fill="none" stroke={CREAM} strokeWidth="0.8" opacity="0.4" />
        {/* colored bars going across with caps */}
        <rect x="22" y="22" width="68" height="6" rx="3" fill={GRN} stroke={GRN_D} strokeWidth="1.5" />
        <rect x="22" y="14" width="72" height="6" rx="3" fill={BLU} stroke={BLU_D} strokeWidth="1.5" />
        <rect x="22" y="6" width="76" height="6" rx="3" fill={'#9d7fd0'} stroke={'#7e62b0'} strokeWidth="1.5" />
        {/* nail caps */}
        <circle cx="26" cy="9" r="1.6" fill={CREAM} />
        <circle cx="94" cy="9" r="1.6" fill={CREAM} />
        {/* mallet */}
        <line x1="70" y1="20" x2="100" y2="2" stroke={WOOD} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="100" cy="2" r="5" fill={RED} stroke={RED_D} strokeWidth="2" />
      </svg>
    ),
  },
]
