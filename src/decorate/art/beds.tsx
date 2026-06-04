import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * BEDS — recolorable "Bluey-ish" flat-vector bed stickers.
 * The MAIN body (frame / mattress / canopy) uses p.color; secondary accents
 * (pillows, blankets, wood, hearts) are fixed warm tones. Each piece is drawn
 * bottom-anchored in its viewBox so floor beds "sit" on the floor. A thin darker
 * outline (a darker shade of the fill) gives gentle definition.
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

export const BEDS: RoomStickerDef[] = [
  /* 1 ── Single bed ─────────────────────────────────────────── */
  {
    kind: 'bed-single',
    label: 'Single Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 130,
    h: 90,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 130 90">
        {/* legs */}
        <rect x="14" y="74" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="107" y="74" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* headboard */}
        <rect x="8" y="28" width="16" height="50" rx="7" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* mattress base */}
        <rect x="8" y="52" width="114" height="28" rx="9" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* mattress / sheet */}
        <rect x="20" y="40" width="100" height="22" rx="9" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* blanket */}
        <rect x="58" y="44" width="62" height="18" rx="8" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <line x1="58" y1="50" x2="120" y2="50" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        {/* pillow */}
        <rect x="26" y="38" width="30" height="20" rx="8" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 2 ── Cozy quilted bed ───────────────────────────────────── */
  {
    kind: 'bed-cozy',
    label: 'Cozy Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 138,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 138 96">
        <rect x="16" y="80" width="10" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="112" y="80" width="10" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* tall padded headboard */}
        <rect x="6" y="22" width="22" height="62" rx="10" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <line x1="17" y1="30" x2="17" y2="78" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.45" />
        {/* base */}
        <rect x="8" y="54" width="124" height="30" rx="10" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* puffy quilt */}
        <path
          d="M22 60 Q24 44 40 44 H120 Q132 44 132 58 V70 Q132 84 118 84 H30 Q22 84 22 72 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* quilt stitch grid */}
        <line x1="50" y1="48" x2="50" y2="82" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        <line x1="78" y1="48" x2="78" y2="82" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        <line x1="106" y1="48" x2="106" y2="82" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        <line x1="24" y1="64" x2="130" y2="64" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        {/* two pillows */}
        <rect x="28" y="40" width="30" height="20" rx="9" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        <rect x="58" y="42" width="26" height="18" rx="8" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 3 ── Bunk bed ───────────────────────────────────────────── */
  {
    kind: 'bed-bunk',
    label: 'Bunk Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 120,
    h: 150,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 120 150">
        {/* posts */}
        <rect x="10" y="14" width="10" height="130" rx="4" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="100" y="14" width="10" height="130" rx="4" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* top knobs */}
        <circle cx="15" cy="12" r="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2" />
        <circle cx="105" cy="12" r="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2" />
        {/* upper bunk */}
        <rect x="14" y="30" width="92" height="22" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="18" y="22" width="84" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="22" y="20" width="22" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* guard rail */}
        <rect x="46" y="20" width="40" height="6" rx="3" fill={dark(p.color)} />
        {/* ladder */}
        <rect x="52" y="52" width="6" height="58" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="1.5" />
        <rect x="70" y="52" width="6" height="58" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="1.5" />
        <rect x="52" y="66" width="24" height="5" rx="2" fill={WOOD} stroke={WOOD_D} strokeWidth="1.5" />
        <rect x="52" y="86" width="24" height="5" rx="2" fill={WOOD} stroke={WOOD_D} strokeWidth="1.5" />
        {/* lower bunk */}
        <rect x="14" y="112" width="92" height="24" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="18" y="104" width="84" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="78" y="102" width="22" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* legs */}
        <rect x="12" y="138" width="8" height="10" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="100" y="138" width="8" height="10" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 4 ── Canopy / princess bed ──────────────────────────────── */
  {
    kind: 'bed-canopy',
    label: 'Canopy Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 132,
    h: 150,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 132 150">
        {/* posts */}
        <rect x="14" y="22" width="8" height="120" rx="4" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="110" y="22" width="8" height="120" rx="4" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* canopy crossbar */}
        <rect x="10" y="18" width="112" height="9" rx="4" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* draped canopy fabric */}
        <path
          d="M14 22 Q66 2 118 22 L118 30 Q66 18 14 30 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        <path d="M50 26 Q40 48 52 60 Q58 46 50 26 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2" />
        <path d="M82 26 Q92 48 80 60 Q74 46 82 26 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2" />
        {/* tiny finials */}
        <circle cx="18" cy="16" r="5" fill={HEART} stroke={HEART_D} strokeWidth="2" />
        <circle cx="114" cy="16" r="5" fill={HEART} stroke={HEART_D} strokeWidth="2" />
        {/* bed base */}
        <rect x="12" y="108" width="108" height="26" rx="9" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="22" y="96" width="88" height="18" rx="8" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* heart blanket */}
        <rect x="60" y="100" width="50" height="14" rx="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="26" y="94" width="26" height="16" rx="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* legs */}
        <rect x="16" y="136" width="8" height="10" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="108" y="136" width="8" height="10" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 5 ── Crib ───────────────────────────────────────────────── */
  {
    kind: 'bed-crib',
    label: 'Crib',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 110,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 110 96">
        {/* legs */}
        <rect x="14" y="80" width="8" height="14" rx="3" fill={p.color} stroke={dark(p.color)} strokeWidth="2" />
        <rect x="88" y="80" width="8" height="14" rx="3" fill={p.color} stroke={dark(p.color)} strokeWidth="2" />
        {/* mattress box */}
        <rect x="10" y="52" width="90" height="30" rx="9" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="16" y="48" width="78" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* end rails */}
        <rect x="8" y="20" width="12" height="42" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="90" y="20" width="12" height="42" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* spindles */}
        {[28, 40, 52, 64, 76].map((x) => (
          <rect key={x} x={x} y="24" width="6" height="34" rx="3" fill={p.color} stroke={dark(p.color)} strokeWidth="1.5" />
        ))}
        {/* top rail */}
        <rect x="8" y="18" width="94" height="8" rx="4" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* peeking blanket + plush */}
        <rect x="56" y="50" width="36" height="12" rx="5" fill={HEART} stroke={HEART_D} strokeWidth="2" />
        <circle cx="34" cy="50" r="9" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 6 ── Daybed ─────────────────────────────────────────────── */
  {
    kind: 'bed-daybed',
    label: 'Daybed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 140,
    h: 86,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 140 86">
        {/* legs */}
        <rect x="16" y="70" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="115" y="70" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* back rail */}
        <rect x="10" y="20" width="120" height="10" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* arms */}
        <rect x="8" y="22" width="14" height="46" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="118" y="22" width="14" height="46" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* back spindles */}
        {[34, 52, 70, 88, 106].map((x) => (
          <rect key={x} x={x} y="24" width="6" height="26" rx="3" fill={p.color} stroke={dark(p.color)} strokeWidth="1.5" />
        ))}
        {/* mattress */}
        <rect x="18" y="50" width="104" height="22" rx="10" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* bolster cushions */}
        <rect x="24" y="44" width="22" height="20" rx="10" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="94" y="44" width="22" height="20" rx="10" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        <circle cx="68" cy="55" r="9" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
      </svg>
    ),
  },

  /* 7 ── Four-poster bed ────────────────────────────────────── */
  {
    kind: 'bed-four-poster',
    label: 'Four-Poster',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 138,
    h: 150,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 138 150">
        {/* posts */}
        <rect x="12" y="20" width="11" height="124" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="115" y="20" width="11" height="124" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* ball finials */}
        <circle cx="17.5" cy="16" r="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <circle cx="120.5" cy="16" r="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* headboard panel */}
        <rect x="20" y="40" width="98" height="34" rx="10" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="30" y="48" width="78" height="18" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2" opacity="0.5" />
        {/* base */}
        <rect x="14" y="96" width="110" height="32" rx="10" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="22" y="84" width="94" height="18" rx="8" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* blanket fold */}
        <rect x="62" y="88" width="54" height="14" rx="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* pillows */}
        <rect x="26" y="82" width="28" height="18" rx="8" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* legs */}
        <rect x="14" y="138" width="9" height="10" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="115" y="138" width="9" height="10" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 8 ── Toddler bed (car style) ────────────────────────────── */
  {
    kind: 'bed-toddler',
    label: 'Toddler Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 130,
    h: 80,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 130 80">
        {/* car body / frame */}
        <path
          d="M10 64 V44 Q10 36 20 36 H40 Q46 22 60 22 H92 Q104 22 108 36 H114 Q122 36 122 46 V64 Q122 70 114 70 H18 Q10 70 10 64 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* mattress inside */}
        <rect x="20" y="52" width="90" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        <rect x="24" y="48" width="22" height="14" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* window */}
        <rect x="58" y="30" width="34" height="14" rx="5" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* wheels */}
        <circle cx="36" cy="68" r="11" fill="#3a3a3a" stroke="#222" strokeWidth="2.5" />
        <circle cx="36" cy="68" r="4" fill={PILLOW} />
        <circle cx="96" cy="68" r="11" fill="#3a3a3a" stroke="#222" strokeWidth="2.5" />
        <circle cx="96" cy="68" r="4" fill={PILLOW} />
        {/* headlight */}
        <circle cx="116" cy="46" r="4" fill="#f5d76e" stroke={WOOD_D} strokeWidth="1.5" />
      </svg>
    ),
  },

  /* 9 ── Cloud-shaped bed ───────────────────────────────────── */
  {
    kind: 'bed-cloud',
    label: 'Cloud Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#9bd3e0',
    w: 132,
    h: 84,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 132 84">
        {/* legs */}
        <rect x="26" y="64" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="97" y="64" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* fluffy cloud body */}
        <path
          d="M18 66 Q4 66 6 52 Q4 38 20 38 Q22 22 42 26 Q50 12 70 20 Q88 12 96 28 Q116 26 114 44 Q128 46 124 60 Q126 70 110 68 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* dreamy mattress dip */}
        <rect x="26" y="50" width="80" height="14" rx="7" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* pillow + star */}
        <rect x="30" y="46" width="24" height="14" rx="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        <polygon
          points="92,40 95,47 102,47 96,52 98,59 92,55 86,59 88,52 82,47 89,47"
          fill="#f5d76e"
          stroke={WOOD_D}
          strokeWidth="1.5"
        />
      </svg>
    ),
  },

  /* 10 ── Heart-headboard bed ───────────────────────────────── */
  {
    kind: 'bed-heart',
    label: 'Heart Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7779b',
    w: 130,
    h: 110,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 130 110">
        {/* legs */}
        <rect x="16" y="94" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="105" y="94" width="9" height="14" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* heart headboard */}
        <path
          d="M14 38 C14 24 34 22 34 38 C34 24 54 24 54 40 C54 54 34 64 34 64 C34 64 14 54 14 38 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* base */}
        <rect x="10" y="68" width="110" height="28" rx="10" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="20" y="56" width="92" height="18" rx="8" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* blanket */}
        <rect x="56" y="60" width="56" height="14" rx="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <line x1="56" y1="67" x2="112" y2="67" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        {/* pillow */}
        <rect x="58" y="52" width="26" height="16" rx="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 11 ── Hammock (wall-hung between posts) ─────────────────── */
  {
    kind: 'bed-hammock',
    label: 'Hammock',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 140,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 140 96">
        {/* posts */}
        <rect x="10" y="18" width="11" height="74" rx="5" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        <rect x="119" y="18" width="11" height="74" rx="5" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        <circle cx="15.5" cy="16" r="6" fill={LEAF} stroke={LEAF_D} strokeWidth="2" />
        <circle cx="124.5" cy="16" r="6" fill={LEAF} stroke={LEAF_D} strokeWidth="2" />
        {/* support ropes */}
        <path d="M20 26 Q40 50 40 56" stroke={WOOD_D} strokeWidth="2.5" fill="none" />
        <path d="M120 26 Q100 50 100 56" stroke={WOOD_D} strokeWidth="2.5" fill="none" />
        {/* slung hammock */}
        <path
          d="M40 50 Q70 96 100 50 Q70 70 40 50 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* stripes */}
        <path d="M48 53 Q70 78 92 53" stroke={dark(p.color)} strokeWidth="1.8" fill="none" opacity="0.5" />
        <path d="M44 51 Q70 84 96 51" stroke={dark(p.color)} strokeWidth="1.8" fill="none" opacity="0.4" />
        {/* little pillow */}
        <rect x="44" y="48" width="22" height="13" rx="6" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" transform="rotate(-14 55 54)" />
      </svg>
    ),
  },

  /* 12 ── Futon / floor mattress ────────────────────────────── */
  {
    kind: 'bed-futon',
    label: 'Futon',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 134,
    h: 64,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 134 64">
        {/* tatami / base mat */}
        <rect x="8" y="46" width="118" height="14" rx="6" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* folded futon mattress */}
        <rect x="14" y="30" width="106" height="20" rx="9" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* tuft buttons */}
        {[34, 56, 78, 100].map((x) => (
          <circle key={x} cx={x} cy="40" r="2.6" fill={dark(p.color)} />
        ))}
        {/* folded quilt at foot */}
        <rect x="86" y="26" width="34" height="16" rx="7" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <line x1="86" y1="34" x2="120" y2="34" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        {/* pillow */}
        <rect x="18" y="24" width="30" height="18" rx="8" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 13 ── Cat cot (pet-sized) ───────────────────────────────── */
  {
    kind: 'bed-cat-cot',
    label: 'Pet Cot',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 76,
    h: 56,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 76 56">
        {/* splayed legs */}
        <line x1="14" y1="34" x2="6" y2="52" stroke={WOOD} strokeWidth="5" strokeLinecap="round" />
        <line x1="62" y1="34" x2="70" y2="52" stroke={WOOD} strokeWidth="5" strokeLinecap="round" />
        <line x1="20" y1="34" x2="16" y2="52" stroke={WOOD_D} strokeWidth="5" strokeLinecap="round" />
        <line x1="56" y1="34" x2="60" y2="52" stroke={WOOD_D} strokeWidth="5" strokeLinecap="round" />
        {/* stretched canvas bed */}
        <rect x="8" y="22" width="60" height="16" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* cushion */}
        <ellipse cx="38" cy="28" rx="22" ry="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* tiny paw + bone */}
        <circle cx="50" cy="28" r="2.4" fill={HEART} />
        <circle cx="48" cy="25" r="1.4" fill={HEART} />
        <circle cx="52" cy="25" r="1.4" fill={HEART} />
      </svg>
    ),
  },

  /* 14 ── Round nest bed ────────────────────────────────────── */
  {
    kind: 'bed-nest',
    label: 'Nest Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 96,
    h: 60,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 96 60">
        {/* outer bolster ring */}
        <ellipse cx="48" cy="40" rx="44" ry="18" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* inner cushion well */}
        <ellipse cx="48" cy="40" rx="30" ry="11" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* ring tufts */}
        {[12, 30, 48, 66, 84].map((x) => (
          <circle key={x} cx={x} cy="30" r="2.6" fill={dark(p.color)} opacity="0.6" />
        ))}
        {/* curled blanket + leaf */}
        <path d="M34 40 Q48 30 62 40 Q48 46 34 40 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <path d="M70 26 Q80 18 84 28 Q76 32 70 26 Z" fill={LEAF} stroke={LEAF_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 15 ── Sleigh bed ────────────────────────────────────────── */
  {
    kind: 'bed-sleigh',
    label: 'Sleigh Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 140,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 140 92">
        {/* curved headboard */}
        <path
          d="M8 78 V46 Q8 26 30 26 Q44 26 44 40 V78 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* curved footboard */}
        <path
          d="M132 78 V52 Q132 36 114 36 Q104 36 104 48 V78 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* base */}
        <rect x="30" y="56" width="80" height="26" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* mattress */}
        <rect x="34" y="48" width="72" height="16" rx="7" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* blanket */}
        <rect x="70" y="52" width="36" height="14" rx="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* pillow */}
        <rect x="38" y="44" width="26" height="16" rx="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        {/* legs */}
        <rect x="20" y="78" width="8" height="12" rx="3" fill={WOOD_D} />
        <rect x="112" y="78" width="8" height="12" rx="3" fill={WOOD_D} />
      </svg>
    ),
  },

  /* 16 ── Bassinet (wheeled) ────────────────────────────────── */
  {
    kind: 'bed-bassinet',
    label: 'Bassinet',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 100,
    h: 100,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 100 100">
        {/* stand legs */}
        <line x1="30" y1="60" x2="18" y2="86" stroke={WOOD} strokeWidth="5" strokeLinecap="round" />
        <line x1="70" y1="60" x2="82" y2="86" stroke={WOOD} strokeWidth="5" strokeLinecap="round" />
        {/* wheels */}
        <circle cx="18" cy="88" r="6" fill="#3a3a3a" stroke="#222" strokeWidth="2" />
        <circle cx="82" cy="88" r="6" fill="#3a3a3a" stroke="#222" strokeWidth="2" />
        {/* basket body */}
        <path
          d="M18 44 Q50 34 82 44 L76 66 Q50 74 24 66 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* weave stitches */}
        <line x1="36" y1="42" x2="33" y2="66" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        <line x1="50" y1="40" x2="50" y2="68" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        <line x1="64" y1="42" x2="67" y2="66" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        {/* hood */}
        <path d="M18 44 Q24 18 50 22 Q44 34 42 42 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* bedding */}
        <ellipse cx="56" cy="46" rx="22" ry="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2" />
        <rect x="60" y="40" width="18" height="10" rx="5" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 17 ── Mushroom toadstool bed ────────────────────────────── */
  {
    kind: 'bed-mushroom',
    label: 'Toadstool Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 110,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 110 96">
        {/* legs */}
        <rect x="22" y="74" width="9" height="16" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <rect x="79" y="74" width="9" height="16" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* white stalk base / mattress */}
        <rect x="16" y="58" width="78" height="24" rx="10" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* red cap headboard */}
        <path
          d="M10 56 Q10 18 55 18 Q100 18 100 56 Q55 46 10 56 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
        />
        {/* white spots */}
        <circle cx="34" cy="34" r="6" fill={SHEET} />
        <circle cx="55" cy="28" r="7" fill={SHEET} />
        <circle cx="76" cy="34" r="6" fill={SHEET} />
        {/* blanket */}
        <rect x="50" y="60" width="42" height="16" rx="7" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* pillow */}
        <rect x="22" y="56" width="26" height="16" rx="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 18 ── Trundle / low platform bed ────────────────────────── */
  {
    kind: 'bed-trundle',
    label: 'Platform Bed',
    category: 'beds',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#6b5740',
    w: 138,
    h: 72,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 138 72">
        {/* low platform frame */}
        <rect x="8" y="46" width="122" height="20" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* overhang lip */}
        <rect x="6" y="44" width="126" height="6" rx="3" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* low headboard */}
        <rect x="10" y="22" width="14" height="28" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* mattress */}
        <rect x="22" y="34" width="104" height="16" rx="7" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
        {/* duvet */}
        <rect x="64" y="38" width="62" height="14" rx="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        <line x1="84" y1="38" x2="84" y2="52" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        <line x1="104" y1="38" x2="104" y2="52" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.5" />
        {/* two pillows */}
        <rect x="26" y="30" width="26" height="16" rx="7" fill={PILLOW} stroke={PILLOW_D} strokeWidth="2.5" />
        <rect x="50" y="32" width="22" height="14" rx="6" fill={SHEET} stroke={SHEET_D} strokeWidth="2.5" />
      </svg>
    ),
  },
]
