import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * wallart — Bluey-inspired flat-vector wall decorations for the dollhouse.
 * Every piece: bold rounded shapes, one flat fill per shape (+ optional gentle
 * second shade), a thin darker outline, warm cheerful colors, and a charming
 * tiny detail (a tassel, a knob, a little face, stitching).
 *
 * These all HANG on the wall, so they're drawn top-anchored / centered in the
 * viewBox rather than sitting on a floor. The MAIN body (frame, banner, clock
 * face, etc.) uses p.color; fixed accents handle the secondary bits.
 */

// Shared fixed accents.
const WOOD = '#c8915e'
const WOOD_DK = '#a4724a'
const MAT = '#fff7ec' // inner mat / paper
const SKY = '#bfe3f2'
const LEAF = '#86c06a'
const LEAF_DK = '#6aa452'
const SUN = '#f5d76e'
const STRING = '#8a7a66'
const GOLD = '#e8b84b'
const GOLD_DK = '#c9962f'

// Slightly darken a hex for outlines / second shades.
function shade(hex: string, amt = 0.82): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h
  const r = Math.round(parseInt(n.slice(0, 2), 16) * amt)
  const g = Math.round(parseInt(n.slice(2, 4), 16) * amt)
  const b = Math.round(parseInt(n.slice(4, 6), 16) * amt)
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

export const WALLART: RoomStickerDef[] = [
  // ------------------------------------------------------------ framed picture
  {
    kind: 'art-framed-picture',
    label: 'Framed Picture',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 78,
    h: 86,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 78 86">
        {/* hanger */}
        <circle cx="39" cy="6" r="3" fill={WOOD_DK} />
        <path d="M39 8 L31 18 M39 8 L47 18" stroke={STRING} strokeWidth="2" strokeLinecap="round" />
        {/* frame (main color) */}
        <rect x="8" y="16" width="62" height="62" rx="8" fill={p.color} stroke={shade(p.color)} strokeWidth="3" />
        {/* mat */}
        <rect x="16" y="24" width="46" height="46" rx="4" fill={MAT} stroke="#e7d8c2" strokeWidth="1.5" />
        {/* a sunny little landscape */}
        <rect x="18" y="26" width="42" height="42" rx="3" fill={SKY} />
        <circle cx="50" cy="36" r="6" fill={SUN} />
        <path d="M18 60 Q30 48 40 58 Q50 66 60 56 L60 68 L18 68 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" strokeLinejoin="round" />
        {/* corner highlight */}
        <rect x="11" y="19" width="14" height="5" rx="2.5" fill="#fff" fillOpacity="0.25" />
      </svg>
    ),
  },

  // -------------------------------------------------------------------- poster
  {
    kind: 'art-poster',
    label: 'Poster',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 66,
    h: 88,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 66 88">
        {/* tape corners */}
        <rect x="6" y="4" width="16" height="9" rx="2" fill="#fff" fillOpacity="0.6" transform="rotate(-14 14 8)" />
        <rect x="44" y="4" width="16" height="9" rx="2" fill="#fff" fillOpacity="0.6" transform="rotate(14 52 8)" />
        {/* poster sheet (main color) */}
        <rect x="6" y="8" width="54" height="74" rx="6" fill={p.color} stroke={shade(p.color)} strokeWidth="2.5" />
        {/* big friendly star motif */}
        <path
          d="M33 24 L38 38 L53 38 L41 47 L46 61 L33 52 L20 61 L25 47 L13 38 L28 38 Z"
          fill={SUN}
          stroke={GOLD_DK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* caption bars */}
        <rect x="16" y="68" width="34" height="4" rx="2" fill="#fff" fillOpacity="0.7" />
        <rect x="22" y="75" width="22" height="3" rx="1.5" fill="#fff" fillOpacity="0.5" />
      </svg>
    ),
  },

  // ---------------------------------------------------------- round wall clock
  {
    kind: 'art-wall-clock',
    label: 'Wall Clock',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 72,
    h: 72,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 72 72">
        {/* outer ring (main color) */}
        <circle cx="36" cy="36" r="32" fill={p.color} stroke={shade(p.color)} strokeWidth="3" />
        {/* face */}
        <circle cx="36" cy="36" r="24" fill={MAT} stroke="#e7d8c2" strokeWidth="1.5" />
        {/* tick marks */}
        <line x1="36" y1="15" x2="36" y2="19" stroke={WOOD_DK} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="36" y1="53" x2="36" y2="57" stroke={WOOD_DK} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="15" y1="36" x2="19" y2="36" stroke={WOOD_DK} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="53" y1="36" x2="57" y2="36" stroke={WOOD_DK} strokeWidth="2.5" strokeLinecap="round" />
        {/* hands */}
        <line x1="36" y1="36" x2="36" y2="22" stroke="#4a3f33" strokeWidth="3" strokeLinecap="round" />
        <line x1="36" y1="36" x2="48" y2="42" stroke="#4a3f33" strokeWidth="3" strokeLinecap="round" />
        {/* hub */}
        <circle cx="36" cy="36" r="3.5" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.5" />
        {/* highlight */}
        <path d="M16 28 A24 24 0 0 1 36 13" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },

  // -------------------------------------------------------------------- mirror
  {
    kind: 'art-mirror',
    label: 'Mirror',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 62,
    h: 88,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 62 88">
        {/* top knob */}
        <circle cx="31" cy="6" r="4" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.5" />
        {/* arched frame (main color) */}
        <path
          d="M8 40 Q8 10 31 10 Q54 10 54 40 L54 80 Q54 84 50 84 L12 84 Q8 84 8 80 Z"
          fill={p.color}
          stroke={shade(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* glass */}
        <path
          d="M15 40 Q15 17 31 17 Q47 17 47 40 L47 75 Q47 77 45 77 L17 77 Q15 77 15 75 Z"
          fill="#d7eef2"
          stroke="#bcd9de"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* sheen streaks */}
        <path d="M22 24 L18 46" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
        <path d="M28 22 L24 40" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },

  // ------------------------------------------------------------- pennant flag
  {
    kind: 'art-pennant',
    label: 'Pennant Flag',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 84,
    h: 64,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 84 64">
        {/* pole */}
        <rect x="10" y="6" width="5" height="54" rx="2.5" fill={WOOD} stroke={WOOD_DK} strokeWidth="2" />
        <circle cx="12.5" cy="6" r="4" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.5" />
        {/* pennant (main color) */}
        <path d="M15 12 L78 22 L40 38 L15 34 Z" fill={p.color} stroke={shade(p.color)} strokeWidth="2.5" strokeLinejoin="round" />
        {/* stripe */}
        <path d="M15 22 L70 30 L52 38 L15 32 Z" fill="#fff" fillOpacity="0.28" />
        {/* a little star badge */}
        <path
          d="M30 18 L32 23 L37 23 L33 26 L34 31 L30 28 L26 31 L27 26 L23 23 L28 23 Z"
          fill={SUN}
          stroke={GOLD_DK}
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },

  // --------------------------------------------------------- bunting / garland
  {
    kind: 'art-bunting',
    label: 'Bunting',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 120,
    h: 56,
    render: (p) => {
      const c2 = '#86c06a'
      const c3 = '#f5d76e'
      const flag = (x: number, fill: string, key: number) => (
        <g key={key}>
          <path
            d={`M${x} 20 L${x + 18} 20 L${x + 9} 40 Z`}
            fill={fill}
            stroke={shade(fill)}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx={x + 9} cy="25" r="2.5" fill="#fff" fillOpacity="0.5" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 56">
          {/* swag string */}
          <path d="M4 14 Q60 34 116 14" fill="none" stroke={STRING} strokeWidth="2.5" strokeLinecap="round" />
          {/* end pins */}
          <circle cx="4" cy="14" r="3" fill={WOOD_DK} />
          <circle cx="116" cy="14" r="3" fill={WOOD_DK} />
          {/* flags following the dip */}
          {flag(8, p.color, 0)}
          {flag(30, c2, 1)}
          {flag(51, c3, 2)}
          {flag(72, p.color, 3)}
          {flag(94, c2, 4)}
        </svg>
      )
    },
  },

  // ----------------------------------------------- wall shelf with trinkets
  {
    kind: 'art-wall-shelf',
    label: 'Wall Shelf',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c8915e',
    w: 100,
    h: 66,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 100 66">
        {/* little potted plant */}
        <rect x="16" y="30" width="14" height="14" rx="3" fill="#e8806b" stroke={shade('#e8806b')} strokeWidth="2" />
        <path d="M23 30 Q16 16 12 22 M23 30 Q30 14 34 22 M23 30 Q23 12 23 20" fill="none" stroke={LEAF_DK} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="13" cy="21" r="4" fill={LEAF} />
        <circle cx="33" cy="21" r="4" fill={LEAF} />
        <circle cx="23" cy="18" r="4.5" fill={LEAF} />
        {/* a small book stack */}
        <rect x="44" y="38" width="22" height="5" rx="2" fill="#5aa6c4" />
        <rect x="46" y="33" width="22" height="5" rx="2" fill="#f0b429" />
        <rect x="43" y="28" width="22" height="5" rx="2" fill="#86c06a" />
        {/* a candle */}
        <rect x="76" y="30" width="10" height="14" rx="3" fill="#fbe7cf" stroke="#e7d2b6" strokeWidth="1.5" />
        <path d="M81 30 Q83 26 81 24 Q79 26 81 30 Z" fill={SUN} />
        {/* shelf board (main color) */}
        <rect x="6" y="44" width="88" height="10" rx="4" fill={p.color} stroke={shade(p.color)} strokeWidth="2.5" />
        {/* brackets */}
        <path d="M16 54 L16 62 L24 54 Z" fill={shade(p.color, 0.9)} stroke={shade(p.color)} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M84 54 L84 62 L76 54 Z" fill={shade(p.color, 0.9)} stroke={shade(p.color)} strokeWidth="1.5" strokeLinejoin="round" />
        {/* edge highlight */}
        <rect x="9" y="46" width="40" height="3" rx="1.5" fill="#fff" fillOpacity="0.22" />
      </svg>
    ),
  },

  // ---------------------------------------------------------- name letters sign
  {
    kind: 'art-name-letters',
    label: 'Letters Sign',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 96,
    h: 60,
    render: (p) => {
      const tile = (x: number, fill: string, dot: string, key: number) => (
        <g key={key}>
          <rect x={x} y="14" width="26" height="32" rx="6" fill={fill} stroke={shade(fill)} strokeWidth="2.5" />
          {/* peg + string above each tile */}
          <line x1={x + 13} y1="14" x2={x + 13} y2="6" stroke={STRING} strokeWidth="2" />
          <circle cx={x + 13} cy="6" r="2.5" fill={WOOD_DK} />
          {/* a friendly bubble "dot" detail */}
          <circle cx={x + 13} cy="30" r="6" fill={dot} stroke="#fff" strokeWidth="2" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 60">
          {/* string across the top */}
          <path d="M6 6 Q48 12 90 6" fill="none" stroke={STRING} strokeWidth="2" strokeLinecap="round" />
          {tile(8, p.color, '#fff', 0)}
          {tile(36, '#e8806b', '#fff7ec', 1)}
          {tile(64, '#f0b429', '#fff', 2)}
        </svg>
      )
    },
  },

  // ---------------------------------------------------- butterfly wall decals
  {
    kind: 'art-butterflies',
    label: 'Butterflies',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 90,
    h: 80,
    render: (p) => {
      const fly = (cx: number, cy: number, s: number, fill: string, key: number) => (
        <g key={key} transform={`translate(${cx} ${cy}) scale(${s})`}>
          {/* wings */}
          <ellipse cx="-7" cy="-5" rx="8" ry="10" fill={fill} stroke={shade(fill)} strokeWidth="1.8" />
          <ellipse cx="7" cy="-5" rx="8" ry="10" fill={fill} stroke={shade(fill)} strokeWidth="1.8" />
          <ellipse cx="-6" cy="8" rx="6" ry="7" fill={fill} stroke={shade(fill)} strokeWidth="1.8" />
          <ellipse cx="6" cy="8" rx="6" ry="7" fill={fill} stroke={shade(fill)} strokeWidth="1.8" />
          {/* wing dots */}
          <circle cx="-7" cy="-5" r="2.5" fill="#fff" fillOpacity="0.6" />
          <circle cx="7" cy="-5" r="2.5" fill="#fff" fillOpacity="0.6" />
          {/* body + antennae */}
          <rect x="-1.5" y="-10" width="3" height="20" rx="1.5" fill="#4a3f33" />
          <path d="M-1 -10 Q-5 -16 -8 -15 M1 -10 Q5 -16 8 -15" fill="none" stroke="#4a3f33" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 80">
          {/* faint flight trails */}
          <path d="M20 60 Q40 40 64 22" fill="none" stroke={shade(p.color)} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
          {fly(24, 56, 1.1, p.color, 0)}
          {fly(58, 38, 1.3, '#e7a6c4', 1)}
          {fly(70, 20, 0.9, '#f5d76e', 2)}
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- star decals
  {
    kind: 'art-stars',
    label: 'Star Decals',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 90,
    h: 84,
    render: (p) => {
      const star = (cx: number, cy: number, r: number, fill: string, key: number) => {
        const pts: string[] = []
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 === 0 ? r : r * 0.45
          const a = (Math.PI / 5) * i - Math.PI / 2
          pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`)
        }
        return <polygon key={key} points={pts.join(' ')} fill={fill} stroke={shade(fill)} strokeWidth="1.8" strokeLinejoin="round" />
      }
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 84">
          {star(30, 30, 18, p.color, 0)}
          {star(64, 22, 11, '#f0b429', 1)}
          {star(58, 56, 14, p.color, 2)}
          {star(24, 64, 9, '#f0b429', 3)}
          {/* tiny sparkle plus */}
          <path d="M78 50 v10 M73 55 h10" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
          {/* twinkle highlight on main star */}
          <circle cx="25" cy="25" r="3" fill="#fff" fillOpacity="0.6" />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------- rainbow decal
  {
    kind: 'art-rainbow',
    label: 'Rainbow',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 96,
    h: 64,
    render: (p) => {
      const band = (r: number, color: string, key: number) => (
        <path
          key={key}
          d={`M${48 - r} 54 A${r} ${r} 0 0 1 ${48 + r} 54`}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
        />
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 64">
          {band(40, p.color, 0)}
          {band(32, '#f0b429', 1)}
          {band(24, '#86c06a', 2)}
          {band(16, '#7a9bd6', 3)}
          {/* fluffy clouds at the feet */}
          <g>
            <ellipse cx="12" cy="54" rx="14" ry="9" fill="#fff" stroke="#e3ecf2" strokeWidth="2" />
            <circle cx="20" cy="48" r="7" fill="#fff" stroke="#e3ecf2" strokeWidth="2" />
            <ellipse cx="84" cy="54" rx="14" ry="9" fill="#fff" stroke="#e3ecf2" strokeWidth="2" />
            <circle cx="76" cy="48" r="7" fill="#fff" stroke="#e3ecf2" strokeWidth="2" />
          </g>
        </svg>
      )
    },
  },

  // ----------------------------------------------------------------- heart frame
  {
    kind: 'art-heart-frame',
    label: 'Heart Frame',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 74,
    h: 74,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 74 74">
        {/* hang loop */}
        <path d="M37 6 q-6 -4 -6 2 q0 4 6 6 q6 -2 6 -6 q0 -6 -6 -2 Z" fill="#fff" stroke={shade(p.color)} strokeWidth="1.5" />
        {/* heart body (main color) */}
        <path
          d="M37 70 C8 48 8 20 26 20 C34 20 37 28 37 32 C37 28 40 20 48 20 C66 20 66 48 37 70 Z"
          fill={p.color}
          stroke={shade(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* inset photo heart */}
        <path
          d="M37 58 C20 45 20 30 30 30 C35 30 37 35 37 37 C37 35 39 30 44 30 C54 30 54 45 37 58 Z"
          fill={MAT}
          stroke="#e7d8c2"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* a tiny smiling face inside */}
        <circle cx="32" cy="41" r="1.6" fill="#4a3f33" />
        <circle cx="42" cy="41" r="1.6" fill="#4a3f33" />
        <path d="M32 46 Q37 50 42 46" fill="none" stroke="#4a3f33" strokeWidth="1.8" strokeLinecap="round" />
        {/* shine */}
        <ellipse cx="24" cy="30" rx="4" ry="6" fill="#fff" fillOpacity="0.3" transform="rotate(-25 24 30)" />
      </svg>
    ),
  },

  // ----------------------------------------------------------------- gallery trio
  {
    kind: 'art-gallery-trio',
    label: 'Gallery Trio',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 110,
    h: 78,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 110 78">
        {/* left tall frame */}
        <rect x="8" y="10" width="30" height="58" rx="5" fill={p.color} stroke={shade(p.color)} strokeWidth="2.5" />
        <rect x="13" y="15" width="20" height="48" rx="3" fill={SKY} />
        <path d="M13 52 Q23 42 33 52 L33 63 L13 63 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="27" cy="24" r="4" fill={SUN} />
        {/* middle square frame */}
        <rect x="42" y="22" width="26" height="26" rx="5" fill={p.color} stroke={shade(p.color)} strokeWidth="2.5" />
        <rect x="47" y="27" width="16" height="16" rx="3" fill="#fff7ec" />
        <path d="M55 30 l2.4 5 l5 0 l-4 3.4 l1.5 5 l-4.4 -3 l-4.4 3 l1.5 -5 l-4 -3.4 l5 0 Z" fill={SUN} stroke={GOLD_DK} strokeWidth="0.8" strokeLinejoin="round" />
        {/* right portrait frame */}
        <rect x="72" y="14" width="30" height="44" rx="5" fill={p.color} stroke={shade(p.color)} strokeWidth="2.5" />
        <rect x="77" y="19" width="20" height="34" rx="3" fill="#f7d9e3" />
        {/* a little face portrait */}
        <circle cx="87" cy="34" r="7" fill="#f4c89a" stroke="#d9a878" strokeWidth="1.2" />
        <circle cx="84.5" cy="33" r="1.2" fill="#4a3f33" />
        <circle cx="89.5" cy="33" r="1.2" fill="#4a3f33" />
        <path d="M84 37 Q87 39 90 37" fill="none" stroke="#4a3f33" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },

  // -------------------------------------------------------------------- tapestry
  {
    kind: 'art-tapestry',
    label: 'Tapestry',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 76,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 76 96">
        {/* wooden hang rod */}
        <rect x="6" y="6" width="64" height="7" rx="3.5" fill={WOOD} stroke={WOOD_DK} strokeWidth="2" />
        <circle cx="6" cy="9.5" r="4.5" fill={WOOD_DK} />
        <circle cx="70" cy="9.5" r="4.5" fill={WOOD_DK} />
        {/* cloth (main color) */}
        <path d="M12 13 L64 13 L64 78 Q38 90 12 78 Z" fill={p.color} stroke={shade(p.color)} strokeWidth="2.5" strokeLinejoin="round" />
        {/* woven pattern: chevrons + a sun motif */}
        <path d="M16 28 L38 40 L60 28 M16 36 L38 48 L60 36" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38" cy="60" r="9" fill={SUN} stroke={GOLD_DK} strokeWidth="1.5" />
        <path d="M38 47 v-4 M38 73 v4 M25 60 h-4 M51 60 h4 M28 50 l-3 -3 M48 50 l3 -3" stroke={SUN} strokeWidth="2.5" strokeLinecap="round" />
        {/* fringe tassels */}
        <g stroke={shade(p.color)} strokeWidth="2" strokeLinecap="round">
          <line x1="18" y1="82" x2="17" y2="90" />
          <line x1="26" y1="84" x2="25" y2="92" />
          <line x1="34" y1="85" x2="34" y2="93" />
          <line x1="42" y1="85" x2="42" y2="93" />
          <line x1="50" y1="84" x2="51" y2="92" />
          <line x1="58" y1="82" x2="59" y2="90" />
        </g>
      </svg>
    ),
  },

  // ------------------------------------------------------------ fairy-light heart
  {
    kind: 'art-fairy-light-heart',
    label: 'Fairy Heart',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 86,
    h: 80,
    render: (p) => {
      const heart = 'M43 72 C10 48 12 18 30 18 C39 18 43 27 43 31 C43 27 47 18 56 18 C74 18 76 48 43 72 Z'
      const bulbs: [number, number][] = [
        [30, 19], [22, 26], [16, 36], [16, 47], [22, 56], [30, 63], [38, 69],
        [56, 19], [64, 26], [70, 36], [70, 47], [64, 56], [56, 63], [48, 69], [43, 71],
      ]
      const bulbColors = ['#fff3c4', '#ffe08a', '#ffd1e8', '#cfeffd']
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 80">
          {/* soft glow behind */}
          <path d={heart} fill={p.color} fillOpacity="0.22" />
          {/* the wire (main color, as the cord) */}
          <path d={heart} fill="none" stroke={p.color} strokeWidth="2.5" strokeLinecap="round" />
          {/* little hanging tail of wire */}
          <path d="M30 19 Q24 10 30 6" fill="none" stroke={p.color} strokeWidth="2" strokeLinecap="round" />
          {/* glowing bulbs */}
          {bulbs.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="4.5" fill={bulbColors[i % bulbColors.length]} fillOpacity="0.35" />
              <circle cx={x} cy={y} r="2.6" fill={bulbColors[i % bulbColors.length]} stroke={GOLD} strokeWidth="0.6" />
            </g>
          ))}
        </svg>
      )
    },
  },

  // --------------------------------------------------------------- sunburst clock
  {
    kind: 'art-sunburst',
    label: 'Sunburst Wall Art',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 86,
    h: 86,
    render: (p) => {
      const rays: number[] = Array.from({ length: 16 }, (_, i) => (Math.PI / 8) * i)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 86">
          {/* rays (main color) */}
          <g stroke={p.color} strokeWidth="5" strokeLinecap="round">
            {rays.map((a, i) => (
              <line
                key={i}
                x1={(43 + Math.cos(a) * 22).toFixed(1)}
                y1={(43 + Math.sin(a) * 22).toFixed(1)}
                x2={(43 + Math.cos(a) * (i % 2 === 0 ? 40 : 33)).toFixed(1)}
                y2={(43 + Math.sin(a) * (i % 2 === 0 ? 40 : 33)).toFixed(1)}
              />
            ))}
          </g>
          {/* center disc */}
          <circle cx="43" cy="43" r="20" fill={SUN} stroke={GOLD_DK} strokeWidth="2.5" />
          {/* sleepy sun face */}
          <path d="M35 41 Q38 44 41 41" fill="none" stroke="#a9742a" strokeWidth="2" strokeLinecap="round" />
          <path d="M45 41 Q48 44 51 41" fill="none" stroke="#a9742a" strokeWidth="2" strokeLinecap="round" />
          <path d="M38 49 Q43 54 48 49" fill="none" stroke="#a9742a" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="33" cy="47" r="2.5" fill="#f4a3a3" fillOpacity="0.6" />
          <circle cx="53" cy="47" r="2.5" fill="#f4a3a3" fillOpacity="0.6" />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------- cloud + drops decal
  {
    kind: 'art-cloud-decal',
    label: 'Happy Cloud',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#bfe3f2',
    w: 88,
    h: 74,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 88 74">
        {/* cloud (main color) */}
        <g stroke={shade(p.color)} strokeWidth="2.5">
          <ellipse cx="30" cy="34" rx="20" ry="15" fill={p.color} />
          <ellipse cx="56" cy="34" rx="22" ry="17" fill={p.color} />
          <ellipse cx="44" cy="24" rx="16" ry="13" fill={p.color} />
          <rect x="14" y="34" width="60" height="14" rx="7" fill={p.color} stroke="none" />
        </g>
        {/* sleepy happy face */}
        <path d="M34 32 Q38 36 42 32" fill="none" stroke="#5a7a88" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M50 32 Q54 36 58 32" fill="none" stroke="#5a7a88" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M40 40 Q46 46 52 40" fill="none" stroke="#5a7a88" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="34" cy="38" r="3" fill="#f4b3c4" fillOpacity="0.6" />
        <circle cx="58" cy="38" r="3" fill="#f4b3c4" fillOpacity="0.6" />
        {/* friendly raindrops */}
        <path d="M28 54 q-4 6 0 8 q4 -2 0 -8 Z" fill="#7ec4e0" stroke="#5aa6c4" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M46 58 q-4 6 0 8 q4 -2 0 -8 Z" fill="#7ec4e0" stroke="#5aa6c4" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M64 54 q-4 6 0 8 q4 -2 0 -8 Z" fill="#7ec4e0" stroke="#5aa6c4" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
]
