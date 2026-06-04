import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * BEDS2 — a SECOND set of recolorable "Bluey-ish" flat-vector bed stickers,
 * leaning extra cozy + cute for a dollhouse: treehouse, race car, fairy castle,
 * cloud, shell, teepee, loft-with-desk and more. The MAIN body uses p.color;
 * secondary accents (sheets, pillows, wood, leaves, stars) are fixed warm tones.
 * Each piece is bottom-anchored in its viewBox so floor beds "sit". A thin darker
 * outline (a darker shade of the fill) gives gentle definition. Every kind ends
 * with '-b' so it stays globally unique against the first set.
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
const SHEET = '#fff6ec'
const SHEET_D = '#e9d8c4'
const PILLOW = '#ffe3c9'
const PILLOW_D = '#ecc4a6'
const HEART = '#e7779b'
const HEART_D = '#cf5d82'
const LEAF = '#86c06a'
const LEAF_D = '#6aa34f'
const STAR = '#ffe07a'
const STAR_D = '#e7bf45'
const SKY = '#dff0f6'

export const BEDS2: RoomStickerDef[] = [
  /* 1 ── Treehouse bed ──────────────────────────────────────── */
  {
    kind: 'bed-treehouse-b',
    label: 'Treehouse Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 140,
    h: 120,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 140 120">
        {/* trunk posts */}
        <rect x="22" y="56" width="13" height="58" rx="5" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        <rect x="105" y="56" width="13" height="58" rx="5" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* leafy roof canopy */}
        <ellipse cx="70" cy="34" rx="56" ry="30" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="40" cy="42" rx="26" ry="18" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <ellipse cx="100" cy="42" rx="26" ry="18" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* little house platform */}
        <rect x="24" y="60" width="92" height="14" rx="5" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* bed base */}
        <rect x="26" y="84" width="88" height="26" rx="9" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* sheet + blanket */}
        <rect x="30" y="78" width="80" height="18" rx="8" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="70" y="80" width="40" height="16" rx="7" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* pillow */}
        <rect x="34" y="76" width="26" height="18" rx="8" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* little flag + dangling leaf */}
        <line x1="70" y1="8" x2="70" y2="20" stroke={WOOD_D} strokeWidth="2.5" />
        <path d="M70 9 L86 13 L70 17 Z" fill={HEART} stroke={HEART_D} strokeWidth="1.5" />
        <ellipse cx="119" cy="70" rx="6" ry="9" fill={LEAF} stroke={LEAF_D} strokeWidth="1.5" />
      </svg>
    ),
  },

  /* 2 ── Race-car bed ───────────────────────────────────────── */
  {
    kind: 'bed-racecar-b',
    label: 'Race Car Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 150,
    h: 86,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 150 86">
        {/* car body */}
        <path
          d="M10 64 Q10 44 30 42 L48 40 Q60 26 84 26 Q104 26 116 40 L134 44 Q142 46 142 58 V64 Q142 72 132 72 H20 Q10 72 10 64 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* windscreen / cabin = mattress nook */}
        <path d="M56 40 Q64 30 82 30 Q98 30 106 40 Z" fill={SKY} stroke={dark(p.color)} strokeWidth="2" />
        {/* mattress + pillow inside */}
        <rect x="50" y="44" width="60" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <rect x="52" y="42" width="22" height="16" rx="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* racing stripe + number */}
        <rect x="118" y="46" width="18" height="14" rx="4" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.5" />
        <circle cx="34" cy="50" r="5" fill={STAR} stroke={STAR_D} strokeWidth="1.5" />
        {/* headlights */}
        <circle cx="138" cy="52" r="3.5" fill={STAR} stroke={STAR_D} strokeWidth="1.2" />
        {/* wheels */}
        <circle cx="40" cy="72" r="13" fill="#4a4a52" stroke="#2f2f36" strokeWidth="2.5" />
        <circle cx="40" cy="72" r="5" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <circle cx="112" cy="72" r="13" fill="#4a4a52" stroke="#2f2f36" strokeWidth="2.5" />
        <circle cx="112" cy="72" r="5" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 3 ── Castle / fairy bed with drape ──────────────────────── */
  {
    kind: 'bed-castle-b',
    label: 'Fairy Castle Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 140,
    h: 128,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 140 128">
        {/* turret towers */}
        <rect x="14" y="34" width="22" height="84" rx="7" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="104" y="34" width="22" height="84" rx="7" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* tower cone roofs */}
        <path d="M11 34 L25 8 L39 34 Z" fill={HEART} stroke={HEART_D} strokeWidth="2" />
        <path d="M101 34 L115 8 L129 34 Z" fill={HEART} stroke={HEART_D} strokeWidth="2" />
        {/* flags */}
        <path d="M25 8 L25 2 L33 5 L25 8 Z" fill={STAR} stroke={STAR_D} strokeWidth="1.2" />
        <path d="M115 8 L115 2 L123 5 L115 8 Z" fill={STAR} stroke={STAR_D} strokeWidth="1.2" />
        {/* drape valance between towers */}
        <path
          d="M22 40 Q70 30 118 40 L118 56 Q94 64 70 56 Q46 64 22 56 Z"
          fill={lite(p.color)}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* bed base */}
        <rect x="24" y="92" width="92" height="24" rx="9" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* sheet + blanket */}
        <rect x="28" y="84" width="84" height="18" rx="8" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="70" y="86" width="42" height="16" rx="7" fill={HEART} stroke={HEART_D} strokeWidth="2" />
        {/* pillow + star */}
        <rect x="32" y="82" width="26" height="18" rx="8" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        <path d="M70 64 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z" fill={STAR} stroke={STAR_D} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 4 ── Bunk bed with ladder + slide ───────────────────────── */
  {
    kind: 'bed-bunkslide-b',
    label: 'Slide Bunk Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 156,
    h: 124,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 156 124">
        {/* frame posts */}
        <rect x="20" y="14" width="11" height="104" rx="4" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="92" y="14" width="11" height="104" rx="4" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* top bunk */}
        <rect x="16" y="30" width="92" height="22" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="22" y="24" width="80" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <rect x="24" y="22" width="22" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* guard rail */}
        <rect x="16" y="18" width="92" height="6" rx="3" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* bottom bunk */}
        <rect x="16" y="90" width="92" height="24" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="22" y="84" width="80" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <rect x="24" y="82" width="22" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        <rect x="64" y="84" width="38" height="14" rx="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* slide off the side */}
        <path
          d="M108 36 Q150 44 146 92 Q146 110 124 112 L124 100 Q134 98 134 90 Q136 56 108 50 Z"
          fill={HEART}
          stroke={HEART_D}
          strokeWidth="2.5"
        />
        {/* ladder rungs */}
        <line x1="6" y1="36" x2="6" y2="112" stroke={WOOD_D} strokeWidth="3" />
        <line x1="16" y1="36" x2="16" y2="112" stroke={WOOD_D} strokeWidth="3" />
        <line x1="6" y1="50" x2="16" y2="50" stroke={WOOD} strokeWidth="3" />
        <line x1="6" y1="68" x2="16" y2="68" stroke={WOOD} strokeWidth="3" />
        <line x1="6" y1="86" x2="16" y2="86" stroke={WOOD} strokeWidth="3" />
        <line x1="6" y1="104" x2="16" y2="104" stroke={WOOD} strokeWidth="3" />
      </svg>
    ),
  },

  /* 5 ── Cloud bed ──────────────────────────────────────────── */
  {
    kind: 'bed-cloudpuff-b',
    label: 'Cloud Puff Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#dff0f6',
    w: 140,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 140 92">
        {/* fluffy cloud base */}
        <path
          d="M22 78 Q6 78 6 62 Q6 48 22 48 Q22 32 42 34 Q50 18 72 24 Q92 18 100 36 Q120 34 120 52 Q136 52 134 66 Q134 80 118 78 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* blanket dip on top */}
        <path d="M34 50 Q70 40 108 50 Q108 64 70 64 Q34 64 34 50 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* pillow */}
        <rect x="40" y="44" width="28" height="18" rx="9" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* sleepy stars + raindrop hearts */}
        <path d="M30 24 l2 4 5 1 -4 3 1 5 -4 -2 -4 2 1 -5 -4 -3 5 -1 Z" fill={STAR} stroke={STAR_D} strokeWidth="1" />
        <path d="M112 18 l2 4 5 1 -4 3 1 5 -4 -2 -4 2 1 -5 -4 -3 5 -1 Z" fill={STAR} stroke={STAR_D} strokeWidth="1" />
        <circle cx="20" cy="86" r="3" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.2" />
        <circle cx="120" cy="86" r="3" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 6 ── Shell bed ──────────────────────────────────────────── */
  {
    kind: 'bed-shell-b',
    label: 'Mermaid Shell Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 138,
    h: 104,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 138 104">
        {/* big fan shell back */}
        <path
          d="M69 18 Q120 18 126 78 Q98 96 69 96 Q40 96 12 78 Q18 18 69 18 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* shell ribs */}
        <path d="M69 22 L69 92" stroke={dark(p.color)} strokeWidth="2" opacity="0.5" />
        <path d="M50 26 Q44 60 40 90" stroke={dark(p.color)} strokeWidth="2" fill="none" opacity="0.5" />
        <path d="M88 26 Q94 60 98 90" stroke={dark(p.color)} strokeWidth="2" fill="none" opacity="0.5" />
        <path d="M32 36 Q24 64 22 86" stroke={dark(p.color)} strokeWidth="2" fill="none" opacity="0.5" />
        <path d="M106 36 Q114 64 116 86" stroke={dark(p.color)} strokeWidth="2" fill="none" opacity="0.5" />
        {/* hinge pearl */}
        <circle cx="69" cy="18" r="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        {/* bed cushion + pillow */}
        <path d="M30 78 Q69 66 108 78 Q108 94 69 94 Q30 94 30 78 Z" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="42" y="74" width="26" height="16" rx="8" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* tiny pearls */}
        <circle cx="24" cy="96" r="3.5" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.2" />
        <circle cx="114" cy="96" r="3.5" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 7 ── Teepee / tent bed ──────────────────────────────────── */
  {
    kind: 'bed-teepee-b',
    label: 'Teepee Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 130,
    h: 124,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 130 124">
        {/* poles poking out top */}
        <line x1="65" y1="6" x2="52" y2="26" stroke={WOOD_D} strokeWidth="3" />
        <line x1="65" y1="6" x2="78" y2="26" stroke={WOOD_D} strokeWidth="3" />
        <line x1="65" y1="6" x2="65" y2="26" stroke={WOOD_D} strokeWidth="3" />
        {/* tent canvas */}
        <path d="M65 18 L116 110 H14 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* door flaps opening */}
        <path d="M65 30 L46 110 H40 L60 40 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <path d="M65 30 L84 110 H90 L70 40 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* opening interior */}
        <path d="M60 44 L52 110 H78 L70 44 Z" fill={SKY} stroke={dark(p.color)} strokeWidth="2" />
        {/* mattress + pillow inside */}
        <rect x="46" y="100" width="38" height="12" rx="5" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <rect x="48" y="96" width="18" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* bunting triangles */}
        <path d="M30 70 l8 0 -4 8 Z" fill={HEART} stroke={HEART_D} strokeWidth="1.2" />
        <path d="M92 70 l8 0 -4 8 Z" fill={STAR} stroke={STAR_D} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 8 ── Loft bed with desk ─────────────────────────────────── */
  {
    kind: 'bed-loftdesk-b',
    label: 'Loft Desk Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 152,
    h: 126,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 152 126">
        {/* frame posts */}
        <rect x="18" y="16" width="12" height="102" rx="4" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="122" y="16" width="12" height="102" rx="4" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* lofted top bed */}
        <rect x="14" y="32" width="124" height="22" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="20" y="26" width="112" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <rect x="22" y="24" width="24" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        <rect x="14" y="20" width="124" height="6" rx="3" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* desk underneath */}
        <rect x="34" y="84" width="84" height="10" rx="4" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        <rect x="42" y="94" width="10" height="22" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="100" y="94" width="10" height="22" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* desk lamp + book */}
        <line x1="106" y1="84" x2="106" y2="70" stroke={dark(p.color)} strokeWidth="2.5" />
        <path d="M106 70 q-2 -8 -10 -8 l0 6 q5 0 6 4 Z" fill={STAR} stroke={STAR_D} strokeWidth="1.5" />
        <rect x="44" y="76" width="20" height="8" rx="2" fill={HEART} stroke={HEART_D} strokeWidth="1.5" />
        {/* ladder */}
        <line x1="124" y1="56" x2="124" y2="116" stroke={WOOD_D} strokeWidth="3" />
        <line x1="136" y1="56" x2="136" y2="116" stroke={WOOD_D} strokeWidth="3" />
        <line x1="124" y1="68" x2="136" y2="68" stroke={WOOD} strokeWidth="3" />
        <line x1="124" y1="86" x2="136" y2="86" stroke={WOOD} strokeWidth="3" />
        <line x1="124" y1="104" x2="136" y2="104" stroke={WOOD} strokeWidth="3" />
      </svg>
    ),
  },

  /* 9 ── Trundle bed ────────────────────────────────────────── */
  {
    kind: 'bed-trundle-b',
    label: 'Trundle Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 150,
    h: 90,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 150 90">
        {/* legs */}
        <rect x="16" y="58" width="9" height="12" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="125" y="58" width="9" height="12" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* headboard */}
        <rect x="10" y="20" width="16" height="46" rx="7" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* main bed base */}
        <rect x="10" y="44" width="130" height="22" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* main mattress + blanket + pillow */}
        <rect x="22" y="34" width="116" height="16" rx="7" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="78" y="36" width="60" height="14" rx="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="28" y="32" width="26" height="16" rx="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* pulled-out lower trundle */}
        <rect x="30" y="68" width="120" height="18" rx="7" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="40" y="62" width="100" height="12" rx="5" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <rect x="44" y="60" width="22" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* little caster wheels */}
        <circle cx="40" cy="86" r="4" fill={WOOD} stroke={WOOD_D} strokeWidth="1.5" />
        <circle cx="138" cy="86" r="4" fill={WOOD} stroke={WOOD_D} strokeWidth="1.5" />
      </svg>
    ),
  },

  /* 10 ── Round papasan bed ─────────────────────────────────── */
  {
    kind: 'bed-papasan-b',
    label: 'Papasan Nest',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 124,
    h: 100,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 124 100">
        {/* round rattan bowl */}
        <ellipse cx="62" cy="62" rx="54" ry="34" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* weave hints */}
        <ellipse cx="62" cy="62" rx="44" ry="27" fill="none" stroke={WOOD_D} strokeWidth="1.5" opacity="0.5" />
        {/* plush round cushion */}
        <ellipse cx="62" cy="56" rx="46" ry="28" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <ellipse cx="62" cy="50" rx="34" ry="18" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* tuft button */}
        <circle cx="62" cy="50" r="4" fill={dark(p.color)} />
        {/* pillows */}
        <rect x="28" y="46" width="24" height="16" rx="8" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        <rect x="74" y="48" width="22" height="14" rx="7" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* base ring */}
        <ellipse cx="62" cy="90" rx="32" ry="9" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* heart on cushion */}
        <path d="M62 64 q-5 -7 -10 -2 q-3 4 10 12 q13 -8 10 -12 q-5 -5 -10 2 Z" fill={HEART} stroke={HEART_D} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 11 ── Canopy net bed ────────────────────────────────────── */
  {
    kind: 'bed-canopynet-b',
    label: 'Canopy Net Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 134,
    h: 130,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 134 130">
        {/* ceiling ring */}
        <ellipse cx="67" cy="14" rx="16" ry="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* draped net */}
        <path
          d="M67 16 Q40 20 20 110 Q18 122 30 122 L104 122 Q116 122 114 110 Q94 20 67 16 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
          opacity="0.55"
        />
        {/* net mesh lines */}
        <line x1="44" y1="40" x2="40" y2="118" stroke={dark(p.color)} strokeWidth="1" opacity="0.5" />
        <line x1="67" y1="30" x2="67" y2="118" stroke={dark(p.color)} strokeWidth="1" opacity="0.5" />
        <line x1="90" y1="40" x2="94" y2="118" stroke={dark(p.color)} strokeWidth="1" opacity="0.5" />
        {/* tied-back front opening */}
        <path d="M52 50 Q67 64 82 50 L82 118 L52 118 Z" fill={SKY} stroke={dark(p.color)} strokeWidth="2" opacity="0.85" />
        {/* bed base inside */}
        <rect x="34" y="96" width="66" height="22" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="40" y="90" width="54" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="42" y="88" width="22" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* hanging star */}
        <path d="M67 70 l2 4 5 1 -4 3 1 5 -4 -2 -4 2 1 -5 -4 -3 5 -1 Z" fill={STAR} stroke={STAR_D} strokeWidth="1" />
      </svg>
    ),
  },

  /* 12 ── Bassinet ──────────────────────────────────────────── */
  {
    kind: 'bed-bassinetfrill-b',
    label: 'Frilly Bassinet',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 120,
    h: 116,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 120 116">
        {/* hood arch */}
        <path d="M30 56 Q30 20 70 20 Q98 20 98 50 L98 56 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <path d="M40 56 Q40 30 70 30 Q88 30 88 50 L88 56 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* basket body */}
        <path d="M20 56 H100 L94 92 H26 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* frilly skirt */}
        <path
          d="M22 88 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 L94 98 H26 Z"
          fill={lite(p.color)}
          stroke={dark(p.color)}
          strokeWidth="2"
        />
        {/* sheet + tiny pillow + blanket */}
        <rect x="28" y="56" width="64" height="10" rx="4" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <rect x="34" y="58" width="20" height="10" rx="5" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2" />
        {/* legs / stand */}
        <line x1="34" y1="92" x2="28" y2="112" stroke={WOOD_D} strokeWidth="3" />
        <line x1="86" y1="92" x2="92" y2="112" stroke={WOOD_D} strokeWidth="3" />
        <line x1="28" y1="112" x2="92" y2="112" stroke={WOOD_D} strokeWidth="3" />
        {/* bow on hood */}
        <path d="M64 22 l-8 -6 0 12 Z M76 22 l8 -6 0 12 Z" fill={HEART} stroke={HEART_D} strokeWidth="1.2" />
        <circle cx="70" cy="22" r="3" fill={HEART} stroke={HEART_D} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 13 ── Sofa-bed ──────────────────────────────────────────── */
  {
    kind: 'bed-sofabed-b',
    label: 'Sofa Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 152,
    h: 86,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 152 86">
        {/* legs */}
        <rect x="18" y="66" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="125" y="66" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* backrest (half folded down) */}
        <rect x="14" y="24" width="64" height="34" rx="10" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* extended mattress portion (flat) */}
        <rect x="70" y="50" width="74" height="20" rx="8" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="74" y="48" width="24" height="16" rx="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* seat base */}
        <rect x="10" y="50" width="68" height="22" rx="9" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* seat cushion */}
        <rect x="16" y="46" width="56" height="14" rx="7" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* armrest */}
        <rect x="6" y="40" width="14" height="30" rx="7" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* back cushions + button tufts */}
        <rect x="20" y="28" width="24" height="22" rx="8" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="48" y="28" width="24" height="22" rx="8" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <circle cx="32" cy="39" r="2.5" fill={dark(p.color)} />
        <circle cx="60" cy="39" r="2.5" fill={dark(p.color)} />
      </svg>
    ),
  },

  /* 14 ── Sleigh bed (rounded scrolls) ──────────────────────── */
  {
    kind: 'bed-sleighcurl-b',
    label: 'Sleigh Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 148,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 148 92">
        {/* curled headboard */}
        <path
          d="M10 78 V44 Q10 22 34 22 Q46 22 46 34 Q46 40 38 40 Q32 40 32 50 V78 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* curled footboard */}
        <path
          d="M138 78 V44 Q138 22 114 22 Q102 22 102 34 Q102 40 110 40 Q116 40 116 50 V78 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* bed base */}
        <rect x="28" y="54" width="92" height="26" rx="9" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* mattress + blanket + pillow */}
        <rect x="30" y="46" width="88" height="16" rx="7" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="74" y="48" width="44" height="14" rx="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="36" y="44" width="28" height="18" rx="8" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* scroll accents */}
        <circle cx="37" cy="32" r="3" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.2" />
        <circle cx="111" cy="32" r="3" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 15 ── Hot-air-balloon canopy bed ────────────────────────── */
  {
    kind: 'bed-balloon-b',
    label: 'Balloon Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 132,
    h: 132,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 132 132">
        {/* balloon canopy */}
        <path d="M66 14 Q108 14 108 54 Q108 78 66 90 Q24 78 24 54 Q24 14 66 14 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* balloon stripes */}
        <path d="M66 14 Q52 50 66 90 Q80 50 66 14 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.5" opacity="0.8" />
        <path d="M40 20 Q38 54 50 84" stroke={dark(p.color)} strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M92 20 Q94 54 82 84" stroke={dark(p.color)} strokeWidth="1.5" fill="none" opacity="0.5" />
        {/* ropes to basket */}
        <line x1="40" y1="84" x2="44" y2="100" stroke={WOOD_D} strokeWidth="2" />
        <line x1="92" y1="84" x2="88" y2="100" stroke={WOOD_D} strokeWidth="2" />
        {/* basket = bed */}
        <rect x="34" y="98" width="64" height="26" rx="7" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        <path d="M40 104 H92 M40 112 H92 M52 100 V122 M66 100 V122 M80 100 V122" stroke={WOOD_D} strokeWidth="1.2" opacity="0.6" />
        {/* bedding + pillow */}
        <rect x="38" y="94" width="56" height="12" rx="5" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <rect x="40" y="92" width="22" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* top knob */}
        <circle cx="66" cy="14" r="4" fill={STAR} stroke={STAR_D} strokeWidth="1.5" />
      </svg>
    ),
  },

  /* 16 ── Mushroom toadstool bed ────────────────────────────── */
  {
    kind: 'bed-toadstool-b',
    label: 'Toadstool Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 128,
    h: 112,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 128 112">
        {/* canopy cap */}
        <path d="M64 14 Q116 14 116 56 Q90 64 64 64 Q38 64 12 56 Q12 14 64 14 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* polka dots */}
        <circle cx="40" cy="34" r="6" fill={SHEET} stroke={SHEET_D} strokeWidth="1.5" />
        <circle cx="64" cy="26" r="7" fill={SHEET} stroke={SHEET_D} strokeWidth="1.5" />
        <circle cx="90" cy="36" r="6" fill={SHEET} stroke={SHEET_D} strokeWidth="1.5" />
        <circle cx="52" cy="48" r="4" fill={SHEET} stroke={SHEET_D} strokeWidth="1.2" />
        <circle cx="80" cy="50" r="4" fill={SHEET} stroke={SHEET_D} strokeWidth="1.2" />
        {/* cap underside gills */}
        <path d="M14 56 Q64 66 114 56 Q90 70 64 70 Q38 70 14 56 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* white stem = bed base */}
        <rect x="26" y="78" width="76" height="26" rx="10" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* blanket + pillow on stem */}
        <rect x="62" y="80" width="40" height="16" rx="7" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="32" y="78" width="26" height="18" rx="8" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* little grass tufts */}
        <path d="M20 104 q3 -8 6 0 q3 -8 6 0 Z" fill={LEAF} stroke={LEAF_D} strokeWidth="1.2" />
        <path d="M100 104 q3 -8 6 0 q3 -8 6 0 Z" fill={LEAF} stroke={LEAF_D} strokeWidth="1.2" />
      </svg>
    ),
  },
]
