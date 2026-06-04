import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * food2 — a SECOND, sweeter tray of treats & tableware for a cozy dollhouse:
 * tiered cake stands, macaron boxes, milkshakes, a gingerbread house, candy
 * jars, tea sets, pies, tarts, lollipop bouquets and a wee picnic spread.
 *
 * Same Bluey-ish flat style as food.tsx: one flat fill per shape (+ a deeper
 * shade for depth), bold rounded silhouettes, a thin darker outline (a darker
 * shade of the fill), and tiny charming details — a cherry, a drip, a bow.
 *
 * The MAIN body uses props.color (recolorable) — usually the hero sweet (cake,
 * shake, frosting, jam) — while plates, glass, crusts and stands stay cheerful
 * fixed accents. Every kind is suffixed '-b' so it is globally unique. Nothing
 * here hangs, so all pieces are surface:'floor' (bottom-anchored).
 */

/** Darken a hex color toward black by `amt` (0..1) — for outlines & shading. */
function shade(hex: string, amt: number): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h
  const r = Math.round(parseInt(n.slice(0, 2), 16) * (1 - amt))
  const g = Math.round(parseInt(n.slice(2, 4), 16) * (1 - amt))
  const b = Math.round(parseInt(n.slice(4, 6), 16) * (1 - amt))
  const to = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

/** Lighten a hex color toward white by `amt` (0..1) — for soft highlights. */
function tint(hex: string, amt: number): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h
  const r = Math.round(parseInt(n.slice(0, 2), 16) + (255 - parseInt(n.slice(0, 2), 16)) * amt)
  const g = Math.round(parseInt(n.slice(2, 4), 16) + (255 - parseInt(n.slice(2, 4), 16)) * amt)
  const b = Math.round(parseInt(n.slice(4, 6), 16) + (255 - parseInt(n.slice(4, 6), 16)) * amt)
  const to = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

// Shared fixed accents (cozy pastel kit).
const PLATE = '#f5eee2'
const PLATE_DK = '#dccdb6'
const CREAM = '#fff6e6'
const CREAM_DK = '#ecd9b8'
const CHERRY = '#e0473e'
const CHERRY_DK = '#b8322b'
const LEAF = '#7cbf5a'
const LEAF_DK = '#5a9a3e'
const CHOC = '#7a4a2b'
const CHOC_DK = '#5c3620'
const CRUST = '#e0a85f'
const CRUST_DK = '#bd8338'
const GLASS = '#d6eff5'
const GLASS_DK = '#aedbe5'
const GOLD = '#f0c14b'
const GOLD_DK = '#c79a2f'
const MINT = '#bfe6cf'
const MINT_DK = '#92c9aa'
const SPRINK_A = '#ff7eb0'
const SPRINK_B = '#5ec6e8'
const SPRINK_C = '#ffd24d'
const SPRINK_D = '#8ad17a'
const SPRINK_E = '#b99fd6'

export const FOOD2: RoomStickerDef[] = [
  // ----------------------------------------------------------- tiered cake stand
  {
    kind: 'food-tiered-cake-stand-b',
    label: 'Cake Stand',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 120,
    h: 132,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 132">
          {/* foot */}
          <ellipse cx="60" cy="126" rx="34" ry="6" fill={PLATE_DK} />
          <path d="M48 110 Q60 130 72 110 Z" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* lower plate */}
          <ellipse cx="60" cy="108" rx="52" ry="9" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* lower treats: macarons */}
          <circle cx="34" cy="100" r="9" fill={SPRINK_A} stroke={shade(SPRINK_A, 0.25)} strokeWidth="2" />
          <circle cx="60" cy="100" r="9" fill={SPRINK_C} stroke={shade(SPRINK_C, 0.25)} strokeWidth="2" />
          <circle cx="86" cy="100" r="9" fill={SPRINK_B} stroke={shade(SPRINK_B, 0.25)} strokeWidth="2" />
          {/* pole */}
          <rect x="56" y="58" width="8" height="52" rx="4" fill={GOLD} stroke={GOLD_DK} strokeWidth="2" />
          {/* upper plate */}
          <ellipse cx="60" cy="58" rx="34" ry="7" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* hero cake slice (main color) */}
          <path d="M44 54 L60 16 L76 54 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M48 42 Q60 50 72 42 L76 54 L44 54 Z" fill={tint(p.color, 0.2)} stroke={dk} strokeWidth="1.5" strokeLinejoin="round" />
          {/* frosting swirl on top */}
          <circle cx="60" cy="20" r="6" fill={CREAM} stroke={CREAM_DK} strokeWidth="2" />
          <circle cx="60" cy="16" r="4" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" />
          {/* dome shimmer */}
          <path d="M40 56 Q60 36 80 56" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.5" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------------ macaron box
  {
    kind: 'food-macaron-box-b',
    label: 'Macaron Box',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 124,
    h: 84,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      const mac = (x: number, c: string) => (
        <g>
          <circle cx={x} cy="50" r="11" fill={c} stroke={shade(c, 0.25)} strokeWidth="2" />
          <rect x={x - 11} y="47" width="22" height="6" rx="3" fill={CREAM} stroke={CREAM_DK} strokeWidth="1" />
          <circle cx={x - 4} cy="45" r="2" fill="#ffffff" fillOpacity="0.6" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 124 84">
          {/* box base (main color) */}
          <rect x="10" y="40" width="104" height="40" rx="10" fill={p.color} stroke={dk} strokeWidth="2.5" />
          {/* inner liner */}
          <rect x="16" y="42" width="92" height="18" rx="6" fill={tint(p.color, 0.35)} stroke={dk} strokeWidth="1.5" />
          {/* macarons in a row */}
          {mac(34, SPRINK_A)}
          {mac(62, SPRINK_C)}
          {mac(90, SPRINK_D)}
          {/* lid leaning behind */}
          <rect x="22" y="14" width="80" height="22" rx="9" fill={tint(p.color, 0.18)} stroke={dk} strokeWidth="2.5" />
          {/* ribbon on lid */}
          <rect x="56" y="14" width="12" height="22" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.5" />
          <path d="M62 14 L52 4 L60 14 Z" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M62 14 L72 4 L64 14 Z" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    },
  },

  // ----------------------------------------------------------------- fruit platter
  {
    kind: 'food-fruit-platter-b',
    label: 'Fruit Platter',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 130,
    h: 80,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 80">
          {/* platter (main color) */}
          <ellipse cx="65" cy="62" rx="60" ry="14" fill={p.color} stroke={dk} strokeWidth="2.5" />
          <ellipse cx="65" cy="58" rx="52" ry="11" fill={tint(p.color, 0.3)} stroke={dk} strokeWidth="1.5" />
          {/* strawberry */}
          <path d="M28 56 Q22 44 34 44 Q44 44 38 56 Z" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M28 45 L33 41 L38 45 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" />
          {/* orange slice */}
          <circle cx="56" cy="50" r="9" fill="#ff9f4d" stroke="#d97c2c" strokeWidth="2" />
          <circle cx="56" cy="50" r="5" fill="#ffd9a8" />
          {/* grapes */}
          <circle cx="80" cy="52" r="5" fill={SPRINK_E} stroke={shade(SPRINK_E, 0.25)} strokeWidth="1.5" />
          <circle cx="88" cy="52" r="5" fill={SPRINK_E} stroke={shade(SPRINK_E, 0.25)} strokeWidth="1.5" />
          <circle cx="84" cy="46" r="5" fill={SPRINK_E} stroke={shade(SPRINK_E, 0.25)} strokeWidth="1.5" />
          {/* kiwi */}
          <circle cx="106" cy="52" r="8" fill={LEAF} stroke={LEAF_DK} strokeWidth="2" />
          <circle cx="106" cy="52" r="4" fill="#eaf7d6" />
          {/* tiny seeds */}
          <circle cx="103" cy="50" r="0.8" fill={CHOC_DK} />
          <circle cx="109" cy="50" r="0.8" fill={CHOC_DK} />
          <circle cx="106" cy="55" r="0.8" fill={CHOC_DK} />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------------- milkshake
  {
    kind: 'food-milkshake-b',
    label: 'Milkshake',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 78,
    h: 124,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 124">
          {/* glass body */}
          <path d="M18 56 L60 56 L54 116 L24 116 Z" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* shake fill (main color) */}
          <path d="M20 64 L58 64 L54 116 L24 116 Z" fill={p.color} stroke={dk} strokeWidth="2" strokeLinejoin="round" />
          {/* glass shine */}
          <rect x="26" y="70" width="5" height="38" rx="2.5" fill="#ffffff" fillOpacity="0.45" />
          {/* whipped cream mound */}
          <path d="M16 56 Q20 36 30 44 Q34 26 44 40 Q56 30 60 50 Q62 56 58 56 Z" fill={CREAM} stroke={CREAM_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* cherry */}
          <circle cx="39" cy="24" r="6" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="2" />
          <path d="M39 18 Q44 8 50 12" fill="none" stroke={LEAF_DK} strokeWidth="2" strokeLinecap="round" />
          {/* straw */}
          <rect x="48" y="14" width="6" height="50" rx="3" fill={SPRINK_A} stroke={shade(SPRINK_A, 0.3)} strokeWidth="1.5" transform="rotate(10 51 39)" />
          {/* sprinkles on cream */}
          <circle cx="28" cy="50" r="1.8" fill={SPRINK_B} />
          <circle cx="46" cy="48" r="1.8" fill={SPRINK_C} />
          <circle cx="36" cy="44" r="1.8" fill={SPRINK_D} />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------- gingerbread house
  {
    kind: 'food-gingerbread-house-b',
    label: 'Gingerbread House',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d89a55',
    w: 120,
    h: 128,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 128">
          {/* snowy ground */}
          <ellipse cx="60" cy="120" rx="52" ry="8" fill={CREAM} stroke={CREAM_DK} strokeWidth="2" />
          {/* house body (main color) */}
          <rect x="26" y="62" width="68" height="56" rx="8" fill={p.color} stroke={dk} strokeWidth="2.5" />
          {/* roof */}
          <path d="M18 64 L60 28 L102 64 Z" fill={tint(p.color, 0.18)} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* icing on roof eaves */}
          <path d="M18 64 Q30 74 42 64 Q54 74 66 64 Q78 74 90 64 Q96 68 102 64 L102 60 L18 60 Z" fill={CREAM} stroke={CREAM_DK} strokeWidth="2" strokeLinejoin="round" />
          {/* icing roof ridge */}
          <path d="M22 60 L60 28 L98 60" fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
          {/* door */}
          <rect x="50" y="86" width="20" height="32" rx="9" fill={CHOC} stroke={CHOC_DK} strokeWidth="2.5" />
          <circle cx="65" cy="102" r="2" fill={GOLD} />
          {/* gumdrop windows */}
          <circle cx="38" cy="84" r="7" fill={SPRINK_B} stroke={shade(SPRINK_B, 0.3)} strokeWidth="2" />
          <circle cx="82" cy="84" r="7" fill={SPRINK_A} stroke={shade(SPRINK_A, 0.3)} strokeWidth="2" />
          {/* candy buttons */}
          <circle cx="38" cy="104" r="3" fill={SPRINK_C} />
          <circle cx="82" cy="104" r="3" fill={SPRINK_D} />
          {/* candy cane by door */}
          <path d="M44 118 L44 100 Q44 94 50 94" fill="none" stroke={CHERRY} strokeWidth="3.5" strokeLinecap="round" />
          {/* snow dots on roof */}
          <circle cx="44" cy="48" r="2" fill="#ffffff" />
          <circle cx="68" cy="44" r="2" fill="#ffffff" />
          <circle cx="58" cy="52" r="2" fill="#ffffff" />
        </svg>
      )
    },
  },

  // ----------------------------------------------------------------- candy jar trio
  {
    kind: 'food-candy-jar-trio-b',
    label: 'Candy Jars',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 132,
    h: 96,
    render: (p) => {
      const jar = (x: number, candyA: string, candyB: string) => (
        <g>
          {/* glass */}
          <rect x={x} y="34" width="34" height="52" rx="12" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.5" />
          {/* lid (main color) */}
          <rect x={x - 2} y="24" width="38" height="14" rx="6" fill={p.color} stroke={shade(p.color, 0.28)} strokeWidth="2.5" />
          <rect x={x + 12} y="18" width="10" height="8" rx="3" fill={p.color} stroke={shade(p.color, 0.28)} strokeWidth="2" />
          {/* candies inside */}
          <circle cx={x + 11} cy="56" r="5" fill={candyA} />
          <circle cx={x + 23} cy="58" r="5" fill={candyB} />
          <circle cx={x + 16} cy="68" r="5" fill={candyB} />
          <circle cx={x + 24} cy="72" r="5" fill={candyA} />
          <circle cx={x + 11} cy="72" r="5" fill={candyA} />
          {/* shine */}
          <rect x={x + 4} y="42" width="4" height="30" rx="2" fill="#ffffff" fillOpacity="0.45" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 96">
          {/* shelf */}
          <rect x="6" y="86" width="120" height="8" rx="4" fill={CRUST} stroke={CRUST_DK} strokeWidth="2" />
          {jar(8, SPRINK_A, SPRINK_C)}
          {jar(49, SPRINK_B, SPRINK_D)}
          {jar(90, SPRINK_E, SPRINK_A)}
        </svg>
      )
    },
  },

  // --------------------------------------------------------------- tea pot + cups
  {
    kind: 'food-teapot-cups-b',
    label: 'Tea & Cups',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 134,
    h: 92,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 134 92">
          {/* tray */}
          <ellipse cx="67" cy="84" rx="64" ry="7" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* teapot body (main color) */}
          <path d="M16 78 Q12 48 44 48 Q76 48 72 78 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* lid */}
          <path d="M26 50 Q44 38 62 50 Z" fill={tint(p.color, 0.2)} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="44" cy="38" r="4" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.5" />
          {/* spout */}
          <path d="M16 60 Q2 56 4 44 Q10 50 18 54 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* handle */}
          <path d="M72 56 Q88 54 84 74" fill="none" stroke={dk} strokeWidth="5" strokeLinecap="round" />
          {/* polka dots */}
          <circle cx="34" cy="64" r="2.5" fill={CREAM} />
          <circle cx="50" cy="60" r="2.5" fill={CREAM} />
          <circle cx="44" cy="72" r="2.5" fill={CREAM} />
          {/* cup 1 */}
          <path d="M92 78 Q90 62 106 62 Q122 62 120 78 Z" fill={tint(p.color, 0.25)} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="106" cy="64" rx="14" ry="3.5" fill={CHOC} stroke={CHOC_DK} strokeWidth="1.5" />
          <path d="M120 66 Q130 66 126 76" fill="none" stroke={dk} strokeWidth="4" strokeLinecap="round" />
          {/* saucer */}
          <ellipse cx="106" cy="80" rx="22" ry="4" fill={PLATE} stroke={PLATE_DK} strokeWidth="2" />
          {/* steam */}
          <path d="M44 34 Q40 28 44 22 Q48 16 44 10" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------------------- pie
  {
    kind: 'food-pie-b',
    label: 'Berry Pie',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b5446e',
    w: 122,
    h: 78,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 122 78">
          {/* plate */}
          <ellipse cx="61" cy="70" rx="58" ry="8" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* crust dish */}
          <path d="M14 50 Q14 70 61 70 Q108 70 108 50 Z" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* crust rim */}
          <ellipse cx="61" cy="50" rx="47" ry="12" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" />
          {/* scalloped rim bumps */}
          <circle cx="20" cy="50" r="5" fill={CRUST} stroke={CRUST_DK} strokeWidth="1.5" />
          <circle cx="36" cy="46" r="5" fill={CRUST} stroke={CRUST_DK} strokeWidth="1.5" />
          <circle cx="61" cy="44" r="5" fill={CRUST} stroke={CRUST_DK} strokeWidth="1.5" />
          <circle cx="86" cy="46" r="5" fill={CRUST} stroke={CRUST_DK} strokeWidth="1.5" />
          <circle cx="102" cy="50" r="5" fill={CRUST} stroke={CRUST_DK} strokeWidth="1.5" />
          {/* berry filling (main color) */}
          <ellipse cx="61" cy="48" rx="38" ry="8" fill={p.color} stroke={dk} strokeWidth="2" />
          {/* lattice strips */}
          <path d="M34 48 L88 48" stroke={CRUST} strokeWidth="4" strokeLinecap="round" />
          <path d="M40 42 Q61 54 82 42" fill="none" stroke={CRUST} strokeWidth="4" strokeLinecap="round" />
          <path d="M40 54 Q61 42 82 54" fill="none" stroke={CRUST} strokeWidth="4" strokeLinecap="round" />
          {/* bubbling berries */}
          <circle cx="48" cy="46" r="2.5" fill={tint(p.color, 0.3)} />
          <circle cx="74" cy="46" r="2.5" fill={tint(p.color, 0.3)} />
          {/* steam */}
          <path d="M61 40 Q57 34 61 28" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      )
    },
  },

  // ------------------------------------------------------- watermelon slice plate
  {
    kind: 'food-watermelon-plate-b',
    label: 'Melon Plate',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8607a',
    w: 116,
    h: 86,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 86">
          {/* plate */}
          <ellipse cx="58" cy="76" rx="54" ry="8" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* rind (green dome down) */}
          <path d="M16 36 A42 42 0 0 0 100 36 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* white rind */}
          <path d="M22 38 A36 36 0 0 0 94 38 Z" fill="#eef9e4" stroke={LEAF_DK} strokeWidth="1.5" />
          {/* pink flesh (main color) */}
          <path d="M28 40 A30 30 0 0 0 88 40 Z" fill={p.color} stroke={dk} strokeWidth="2" strokeLinejoin="round" />
          {/* seeds */}
          <ellipse cx="44" cy="50" rx="2.4" ry="4" fill={CHOC_DK} transform="rotate(20 44 50)" />
          <ellipse cx="58" cy="56" rx="2.4" ry="4" fill={CHOC_DK} />
          <ellipse cx="72" cy="50" rx="2.4" ry="4" fill={CHOC_DK} transform="rotate(-20 72 50)" />
          <ellipse cx="51" cy="44" rx="2.4" ry="4" fill={CHOC_DK} transform="rotate(10 51 44)" />
          <ellipse cx="65" cy="44" rx="2.4" ry="4" fill={CHOC_DK} transform="rotate(-10 65 44)" />
          {/* a cheery second wedge behind */}
          <path d="M70 70 A26 26 0 0 1 104 70 Z" fill={tint(p.color, 0.12)} stroke={dk} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------------- cookie tray
  {
    kind: 'food-cookie-tray-b',
    label: 'Cookie Tray',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d8a657',
    w: 130,
    h: 70,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      const cookie = (cx: number, cy: number) => (
        <g>
          <circle cx={cx} cy={cy} r="11" fill={tint(p.color, 0.15)} stroke={dk} strokeWidth="2" />
          <circle cx={cx - 4} cy={cy - 3} r="1.8" fill={CHOC} />
          <circle cx={cx + 4} cy={cy - 1} r="1.8" fill={CHOC} />
          <circle cx={cx} cy={cy + 4} r="1.8" fill={CHOC} />
          <circle cx={cx + 5} cy={cy + 5} r="1.8" fill={CHOC} />
          <circle cx={cx - 5} cy={cy + 3} r="1.8" fill={CHOC} />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 70">
          {/* baking tray (main color) */}
          <rect x="6" y="34" width="118" height="28" rx="10" fill={p.color} stroke={dk} strokeWidth="2.5" />
          <rect x="12" y="36" width="106" height="14" rx="6" fill={tint(p.color, 0.3)} stroke={dk} strokeWidth="1.5" />
          {/* handles */}
          <rect x="0" y="40" width="8" height="14" rx="4" fill={p.color} stroke={dk} strokeWidth="2" />
          <rect x="122" y="40" width="8" height="14" rx="4" fill={p.color} stroke={dk} strokeWidth="2" />
          {/* cookies */}
          {cookie(28, 38)}
          {cookie(53, 38)}
          {cookie(78, 38)}
          {cookie(103, 38)}
        </svg>
      )
    },
  },

  // ----------------------------------------------------------------- hot cocoa mug
  {
    kind: 'food-hot-cocoa-mug-b',
    label: 'Hot Cocoa',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 92,
    h: 100,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 100">
          {/* saucer */}
          <ellipse cx="42" cy="92" rx="40" ry="6" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* mug body (main color) */}
          <path d="M14 50 L66 50 L62 90 L18 90 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* cocoa surface */}
          <ellipse cx="40" cy="50" rx="26" ry="5" fill={CHOC} stroke={CHOC_DK} strokeWidth="2" />
          {/* whipped cream + marshmallows */}
          <path d="M18 50 Q22 36 32 44 Q40 32 48 44 Q60 38 62 50 Z" fill={CREAM} stroke={CREAM_DK} strokeWidth="2" strokeLinejoin="round" />
          <rect x="30" y="40" width="9" height="7" rx="3" fill="#fff" stroke={CREAM_DK} strokeWidth="1" />
          <rect x="42" y="42" width="9" height="7" rx="3" fill="#fff" stroke={CREAM_DK} strokeWidth="1" />
          {/* handle */}
          <path d="M66 58 Q84 56 80 78" fill="none" stroke={dk} strokeWidth="6" strokeLinecap="round" />
          {/* heart on mug */}
          <path d="M40 70 Q36 64 32 68 Q28 72 40 80 Q52 72 48 68 Q44 64 40 70 Z" fill={CREAM} stroke={CREAM_DK} strokeWidth="1.5" strokeLinejoin="round" />
          {/* steam */}
          <path d="M34 30 Q30 24 34 18" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
          <path d="M48 30 Q52 24 48 18" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------------- fruit tart
  {
    kind: 'food-fruit-tart-b',
    label: 'Fruit Tart',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f3d27a',
    w: 110,
    h: 70,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 70">
          {/* plate */}
          <ellipse cx="55" cy="62" rx="52" ry="7" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* tart crust shell */}
          <path d="M12 42 Q12 60 55 60 Q98 60 98 42 Z" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* fluted crust rim */}
          <ellipse cx="55" cy="42" rx="43" ry="10" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" />
          {/* custard (main color) */}
          <ellipse cx="55" cy="40" rx="35" ry="8" fill={p.color} stroke={dk} strokeWidth="2" />
          {/* fruit ring: kiwi, strawberry, blueberry */}
          <circle cx="34" cy="40" r="6" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" />
          <circle cx="34" cy="40" r="2.5" fill="#eaf7d6" />
          <path d="M50 44 Q46 36 54 36 Q62 36 58 44 Z" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="74" cy="40" r="4" fill={SPRINK_E} stroke={shade(SPRINK_E, 0.3)} strokeWidth="1.5" />
          <circle cx="44" cy="38" r="3" fill={SPRINK_B} />
          <circle cx="66" cy="38" r="3.5" fill="#ff9f4d" stroke="#d97c2c" strokeWidth="1" />
          {/* glaze shine */}
          <path d="M30 36 Q55 30 80 36" fill="none" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------- lollipop bouquet
  {
    kind: 'food-lollipop-bouquet-b',
    label: 'Lollipops',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 96,
    h: 128,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      const swirl = (cx: number, cy: number, base: string) => (
        <g>
          <circle cx={cx} cy={cy} r="13" fill={base} stroke={shade(base, 0.28)} strokeWidth="2.5" />
          <path d={`M${cx} ${cy} m0 -13 a13 13 0 0 1 0 26 a9 9 0 0 1 0 -18 a5 5 0 0 1 0 10`} fill="none" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.8" strokeLinecap="round" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 128">
          {/* pot (main color) */}
          <path d="M26 88 L70 88 L66 120 L30 120 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="22" y="82" width="52" height="12" rx="6" fill={tint(p.color, 0.2)} stroke={dk} strokeWidth="2.5" />
          {/* sticks */}
          <rect x="46" y="40" width="4" height="50" rx="2" fill="#fff" stroke={PLATE_DK} strokeWidth="1.2" />
          <rect x="30" y="52" width="4" height="40" rx="2" fill="#fff" stroke={PLATE_DK} strokeWidth="1.2" transform="rotate(-16 32 70)" />
          <rect x="62" y="52" width="4" height="40" rx="2" fill="#fff" stroke={PLATE_DK} strokeWidth="1.2" transform="rotate(16 64 70)" />
          {/* lollipop heads */}
          {swirl(30, 44, SPRINK_A)}
          {swirl(66, 44, SPRINK_B)}
          {swirl(48, 30, SPRINK_C)}
          {/* bow on pot */}
          <path d="M48 82 L40 76 L44 82 Z" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M48 82 L56 76 L52 82 Z" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="48" cy="82" r="2.5" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1" />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------------ picnic spread
  {
    kind: 'food-picnic-spread-b',
    label: 'Picnic Spread',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 140,
    h: 92,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 92">
          {/* picnic blanket (main color) */}
          <path d="M8 60 L132 60 L138 84 L2 84 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* gingham lines */}
          <path d="M34 60 L30 84 M62 60 L60 84 M90 60 L92 84 M118 60 L122 84" stroke={tint(p.color, 0.35)} strokeWidth="3" strokeLinecap="round" />
          <path d="M6 70 L134 70" stroke={tint(p.color, 0.35)} strokeWidth="3" strokeLinecap="round" />
          {/* basket */}
          <path d="M14 56 Q14 40 36 40 Q58 40 58 56 Z" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M14 48 L58 48" stroke={CRUST_DK} strokeWidth="1.5" />
          <path d="M22 40 Q36 28 50 40" fill="none" stroke={CRUST_DK} strokeWidth="3" strokeLinecap="round" />
          {/* baguette */}
          <ellipse cx="44" cy="50" rx="6" ry="14" fill="#e8c178" stroke="#c79a48" strokeWidth="1.5" transform="rotate(20 44 50)" />
          {/* a wee sandwich */}
          <path d="M74 56 L98 56 L86 42 Z" fill="#f1d79b" stroke="#cdb070" strokeWidth="2" strokeLinejoin="round" />
          <path d="M78 52 L94 52" stroke={LEAF} strokeWidth="3" strokeLinecap="round" />
          {/* apple */}
          <circle cx="116" cy="48" r="11" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="2.5" />
          <path d="M116 38 Q120 32 124 36" fill="none" stroke={CHOC_DK} strokeWidth="2" strokeLinecap="round" />
          <path d="M118 38 Q124 34 126 40 Q120 40 118 38 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" strokeLinejoin="round" />
          <ellipse cx="112" cy="45" rx="3" ry="4" fill="#ffffff" fillOpacity="0.4" />
        </svg>
      )
    },
  },

  // ----------------------------------------------------------------- cupcake tower
  {
    kind: 'food-cupcake-tower-b',
    label: 'Cupcake Tower',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 100,
    h: 122,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      const cake = (cx: number, cy: number, s: number) => (
        <g>
          {/* wrapper */}
          <path d={`M${cx - 11 * s} ${cy} L${cx + 11 * s} ${cy} L${cx + 8 * s} ${cy + 16 * s} L${cx - 8 * s} ${cy + 16 * s} Z`} fill={CREAM} stroke={CREAM_DK} strokeWidth="2" strokeLinejoin="round" />
          <path d={`M${cx - 9 * s} ${cy + 4 * s} L${cx - 7 * s} ${cy + 16 * s} M${cx} ${cy + 2 * s} L${cx} ${cy + 16 * s} M${cx + 9 * s} ${cy + 4 * s} L${cx + 7 * s} ${cy + 16 * s}`} stroke={CREAM_DK} strokeWidth="1.5" />
          {/* frosting (main color) */}
          <path d={`M${cx - 12 * s} ${cy} Q${cx - 12 * s} ${cy - 14 * s} ${cx} ${cy - 16 * s} Q${cx + 12 * s} ${cy - 14 * s} ${cx + 12 * s} ${cy} Z`} fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* cherry */}
          <circle cx={cx} cy={cy - 16 * s} r={4 * s} fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 122">
          {/* stand foot */}
          <ellipse cx="50" cy="116" rx="30" ry="6" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          <rect x="46" y="92" width="8" height="24" rx="4" fill={GOLD} stroke={GOLD_DK} strokeWidth="2" />
          {/* lower plate */}
          <ellipse cx="50" cy="92" rx="44" ry="8" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {cake(26, 80, 1)}
          {cake(74, 80, 1)}
          {/* pole */}
          <rect x="46" y="50" width="8" height="42" rx="4" fill={GOLD} stroke={GOLD_DK} strokeWidth="2" />
          {/* upper plate */}
          <ellipse cx="50" cy="50" rx="28" ry="6" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {cake(50, 42, 1.1)}
          {/* sprinkles */}
          <circle cx="20" cy="70" r="1.8" fill={SPRINK_B} />
          <circle cx="80" cy="70" r="1.8" fill={SPRINK_C} />
          <circle cx="50" cy="30" r="1.8" fill={SPRINK_D} />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------------- jam jar set
  {
    kind: 'food-jam-jars-b',
    label: 'Jam Jars',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 110,
    h: 92,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      const jar = (x: number, jam: string) => (
        <g>
          {/* glass */}
          <rect x={x} y="40" width="34" height="46" rx="9" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.5" />
          {/* jam fill */}
          <rect x={x + 3} y="52" width="28" height="31" rx="6" fill={jam} stroke={shade(jam, 0.28)} strokeWidth="1.5" />
          {/* gingham lid (main color) */}
          <ellipse cx={x + 17} cy="40" rx="19" ry="6" fill={p.color} stroke={dk} strokeWidth="2.5" />
          <path d={`M${x + 6} 38 L${x + 28} 38 M${x + 10} 42 L${x + 24} 42`} stroke={tint(p.color, 0.35)} strokeWidth="2" strokeLinecap="round" />
          {/* label heart */}
          <rect x={x + 8} y="60" width="18" height="14" rx="4" fill={CREAM} stroke={CREAM_DK} strokeWidth="1.5" />
          <path d={`M${x + 17} 67 Q${x + 14} 63 ${x + 12} 66 Q${x + 11} 68 ${x + 17} 72 Q${x + 23} 68 ${x + 22} 66 Q${x + 20} 63 ${x + 17} 67 Z`} fill={CHERRY} />
          {/* shine */}
          <rect x={x + 4} y="48" width="3" height="30" rx="1.5" fill="#ffffff" fillOpacity="0.4" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 92">
          {/* board */}
          <ellipse cx="55" cy="88" rx="52" ry="6" fill={CRUST} stroke={CRUST_DK} strokeWidth="2" />
          {jar(12, SPRINK_A)}
          {jar(58, SPRINK_E)}
          {/* spoon */}
          <rect x="48" y="30" width="4" height="40" rx="2" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.2" transform="rotate(18 50 50)" />
          <ellipse cx="42" cy="34" rx="5" ry="7" fill={GOLD} stroke={GOLD_DK} strokeWidth="1.5" transform="rotate(18 42 34)" />
        </svg>
      )
    },
  },

  // --------------------------------------------------------------- ice cream cones
  {
    kind: 'food-ice-cream-cones-b',
    label: 'Ice Cream',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f4b8d0',
    w: 104,
    h: 124,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      const cone = (cx: number, top: string, lean: number) => (
        <g transform={`rotate(${lean} ${cx} 90)`}>
          {/* waffle cone */}
          <path d={`M${cx - 12} 70 L${cx + 12} 70 L${cx} 114 Z`} fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d={`M${cx - 8} 78 L${cx + 4} 102 M${cx + 6} 78 L${cx - 4} 100 M${cx - 10} 86 L${cx + 2} 110`} stroke={CRUST_DK} strokeWidth="1.2" strokeOpacity="0.6" />
          {/* scoop */}
          <circle cx={cx} cy="60" r="16" fill={top} stroke={shade(top, 0.28)} strokeWidth="2.5" />
          {/* drip */}
          <path d={`M${cx - 10} 66 Q${cx - 10} 74 ${cx - 6} 74 Q${cx - 2} 74 ${cx - 2} 66`} fill={top} stroke={shade(top, 0.28)} strokeWidth="1.5" />
          {/* cherry */}
          <circle cx={cx} cy="46" r="4" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" />
          <path d={`M${cx} 42 Q${cx + 4} 36 ${cx + 8} 38`} fill="none" stroke={LEAF_DK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 124">
          {/* holder cup */}
          <path d="M20 92 L84 92 L78 118 L26 118 Z" fill="#d9e6f2" stroke="#aac0d8" strokeWidth="2.5" strokeLinejoin="round" />
          {cone(34, p.color, -10)}
          {cone(70, tint(p.color, 0.35), 10)}
          {/* sprinkles on holder */}
          <circle cx="40" cy="104" r="1.8" fill={SPRINK_C} />
          <circle cx="64" cy="106" r="1.8" fill={SPRINK_D} />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------------- donut tower
  {
    kind: 'food-donut-stack-b',
    label: 'Donut Stack',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f4a0c0',
    w: 96,
    h: 96,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      const donut = (cy: number, glaze: string) => (
        <g>
          <ellipse cx="48" cy={cy} rx="34" ry="14" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" />
          <path d={`M14 ${cy - 2} A34 14 0 0 1 82 ${cy - 2} Q70 ${cy - 14} 48 ${cy - 14} Q26 ${cy - 14} 14 ${cy - 2} Z`} fill={glaze} stroke={shade(glaze, 0.28)} strokeWidth="2" />
          {/* hole */}
          <ellipse cx="48" cy={cy} rx="10" ry="4" fill={CRUST_DK} />
          {/* sprinkles */}
          <rect x="30" y={cy - 8} width="5" height="2.4" rx="1.2" fill={SPRINK_B} transform={`rotate(30 32 ${cy - 7})`} />
          <rect x="58" y={cy - 9} width="5" height="2.4" rx="1.2" fill={SPRINK_C} transform={`rotate(-20 60 ${cy - 8})`} />
          <rect x="44" y={cy - 11} width="5" height="2.4" rx="1.2" fill={SPRINK_D} transform={`rotate(10 46 ${cy - 10})`} />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 96">
          {/* plate */}
          <ellipse cx="48" cy="90" rx="44" ry="6" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {donut(78, tint(p.color, 0.3))}
          {donut(58, p.color)}
          {donut(38, SPRINK_E)}
        </svg>
      )
    },
  },
]
