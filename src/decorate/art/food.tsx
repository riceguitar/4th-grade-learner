import type { RoomStickerDef, RoomStickerProps } from '@/decorate/roomKit'

/**
 * food — yummy, friendly, bottom-anchored treats & tableware for the dollhouse.
 * Bluey-ish flat vector: one flat fill per shape (+ a subtle deeper shade for
 * depth), bold rounded silhouettes, a thin darker outline for gentle definition,
 * and tiny charming details (a cherry, a drip, a face on the jelly, sprinkles).
 *
 * The MAIN body uses props.color (recolorable) — usually the hero treat (cake,
 * cupcake frosting, donut glaze, ice cream) — while plates, cups, crusts and
 * baskets stay cheerful fixed accents. Floor pieces sit on the floor; nothing
 * here hangs, so every item is surface:'floor'.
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

// Shared fixed accents.
const PLATE = '#f3ece0'
const PLATE_DK = '#d8ccb8'
const CREAM = '#fff6e4'
const CREAM_DK = '#ecdcbd'
const CHERRY = '#e0473e'
const CHERRY_DK = '#b8322b'
const LEAF = '#7cbf5a'
const LEAF_DK = '#5a9a3e'
const CHOC = '#7a4a2b'
const CHOC_DK = '#5c3620'
const CRUST = '#d49a55'
const CRUST_DK = '#b27a3a'
const WICKER = '#c8915e'
const WICKER_DK = '#9d6c3f'
const GLASS = '#cfeef5'
const GLASS_DK = '#a9d8e2'
const SPRINK_A = '#ff7eb0'
const SPRINK_B = '#5ec6e8'
const SPRINK_C = '#ffd24d'
const SPRINK_D = '#8ad17a'

export const FOOD: RoomStickerDef[] = [
  // ------------------------------------------------------------- birthday cake
  {
    kind: 'food-birthday-cake',
    label: 'Birthday Cake',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 120,
    h: 130,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 120 130">
        {/* plate */}
        <ellipse cx="60" cy="122" rx="50" ry="8" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
        {/* lower tier (main color) */}
        <rect x="20" y="74" width="80" height="44" rx="12" fill={p.color} stroke={shade(p.color, 0.28)} strokeWidth="2.5" />
        {/* frosting drips on lower tier */}
        <path d="M20 82 Q30 96 40 82 Q50 96 60 82 Q70 96 80 82 Q90 96 100 82 L100 76 L20 76 Z" fill={CREAM} stroke={CREAM_DK} strokeWidth="2" strokeLinejoin="round" />
        {/* upper tier */}
        <rect x="34" y="44" width="52" height="34" rx="10" fill={tint(p.color, 0.18)} stroke={shade(p.color, 0.28)} strokeWidth="2.5" />
        <path d="M34 50 Q44 62 54 50 Q64 62 74 50 Q82 60 86 50 L86 46 L34 46 Z" fill={CREAM} stroke={CREAM_DK} strokeWidth="2" strokeLinejoin="round" />
        {/* candles */}
        <rect x="46" y="22" width="5" height="22" rx="2.5" fill="#f5d76e" stroke="#caa93f" strokeWidth="1.5" />
        <rect x="58" y="22" width="5" height="22" rx="2.5" fill="#86c06a" stroke="#5a9a3e" strokeWidth="1.5" />
        <rect x="70" y="22" width="5" height="22" rx="2.5" fill="#7a9bd6" stroke="#5673b0" strokeWidth="1.5" />
        {/* flames */}
        <ellipse cx="48.5" cy="17" rx="3.5" ry="5.5" fill="#ffb347" />
        <ellipse cx="60.5" cy="17" rx="3.5" ry="5.5" fill="#ffb347" />
        <ellipse cx="72.5" cy="17" rx="3.5" ry="5.5" fill="#ffb347" />
        <circle cx="48.5" cy="18" r="1.8" fill="#ffe08a" />
        <circle cx="60.5" cy="18" r="1.8" fill="#ffe08a" />
        <circle cx="72.5" cy="18" r="1.8" fill="#ffe08a" />
        {/* sprinkles */}
        <circle cx="40" cy="96" r="2.4" fill={SPRINK_B} />
        <circle cx="60" cy="100" r="2.4" fill={SPRINK_C} />
        <circle cx="80" cy="94" r="2.4" fill={SPRINK_A} />
      </svg>
    ),
  },

  // ----------------------------------------------------------------- fruit bowl
  {
    kind: 'food-fruit-bowl',
    label: 'Fruit Bowl',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 120,
    h: 100,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 100">
          {/* fruit behind the bowl rim */}
          <circle cx="44" cy="50" r="18" fill="#e8806b" stroke="#c2543f" strokeWidth="2.5" />
          <circle cx="76" cy="50" r="18" fill="#f0b429" stroke="#c89019" strokeWidth="2.5" />
          <circle cx="60" cy="40" r="17" fill="#86c06a" stroke={LEAF_DK} strokeWidth="2.5" />
          {/* a bunch of grapes */}
          <circle cx="32" cy="44" r="6" fill="#b99fd6" stroke="#8e75ad" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="6" fill="#b99fd6" stroke="#8e75ad" strokeWidth="1.5" />
          {/* leaf on apple */}
          <path d="M60 24 Q70 18 72 27 Q63 30 60 24 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" />
          <line x1="60" y1="30" x2="60" y2="23" stroke={CHOC_DK} strokeWidth="2.5" strokeLinecap="round" />
          {/* bowl (main color) */}
          <path d="M14 56 L106 56 Q102 92 60 92 Q18 92 14 56 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* rim */}
          <ellipse cx="60" cy="56" rx="46" ry="9" fill={tint(p.color, 0.2)} stroke={dk} strokeWidth="2.5" />
          {/* highlight */}
          <path d="M26 70 Q34 84 50 88" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------ plate of cookies
  {
    kind: 'food-cookie-plate',
    label: 'Plate of Cookies',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d49a55',
    w: 110,
    h: 78,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      const Cookie = ({ cx, cy }: { cx: number; cy: number }) => (
        <g>
          <circle cx={cx} cy={cy} r="16" fill={p.color} stroke={dk} strokeWidth="2.5" />
          <circle cx={cx - 6} cy={cy - 4} r="2.6" fill={CHOC} />
          <circle cx={cx + 5} cy={cy - 6} r="2.6" fill={CHOC} />
          <circle cx={cx + 6} cy={cy + 5} r="2.6" fill={CHOC} />
          <circle cx={cx - 5} cy={cy + 6} r="2.6" fill={CHOC} />
          <circle cx={cx + 1} cy={cy + 1} r="2.6" fill={CHOC} />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 78">
          {/* plate */}
          <ellipse cx="55" cy="62" rx="52" ry="13" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          <ellipse cx="55" cy="58" rx="44" ry="10" fill={tint(PLATE, 0.3)} stroke={PLATE_DK} strokeWidth="1.5" />
          {/* back row */}
          <Cookie cx={36} cy={42} />
          <Cookie cx={74} cy={42} />
          {/* front cookie */}
          <Cookie cx={55} cy={50} />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------------- tea set
  {
    kind: 'food-tea-set',
    label: 'Tea Set',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 130,
    h: 90,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      const lt = tint(p.color, 0.22)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 90">
          {/* tray */}
          <ellipse cx="65" cy="82" rx="60" ry="7" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* teapot (main color) */}
          <path d="M18 78 Q14 50 40 48 Q66 50 62 78 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* spout */}
          <path d="M16 58 Q4 54 6 64 Q12 62 18 66 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* handle */}
          <path d="M60 56 Q74 54 70 72" fill="none" stroke={dk} strokeWidth="5" strokeLinecap="round" />
          {/* lid + knob */}
          <ellipse cx="40" cy="48" rx="22" ry="6" fill={lt} stroke={dk} strokeWidth="2.5" />
          <circle cx="40" cy="40" r="5" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="2" />
          {/* polka dots on pot */}
          <circle cx="32" cy="64" r="3" fill="#fff" fillOpacity="0.7" />
          <circle cx="46" cy="68" r="3" fill="#fff" fillOpacity="0.7" />
          <circle cx="40" cy="58" r="3" fill="#fff" fillOpacity="0.7" />
          {/* teacup */}
          <path d="M80 78 Q78 62 98 62 Q118 62 116 78 Z" fill={lt} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="98" cy="62" rx="19" ry="5" fill={p.color} stroke={dk} strokeWidth="2" />
          <path d="M116 66 Q126 66 122 76" fill="none" stroke={dk} strokeWidth="4" strokeLinecap="round" />
          {/* saucer */}
          <ellipse cx="98" cy="80" rx="26" ry="5" fill={PLATE} stroke={PLATE_DK} strokeWidth="2" />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------------- cupcake
  {
    kind: 'food-cupcake',
    label: 'Cupcake',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 72,
    h: 96,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 96">
          {/* wrapper */}
          <path d="M14 56 L58 56 L52 90 Q36 94 20 90 Z" fill="#f3ece0" stroke={PLATE_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* wrapper pleats */}
          <line x1="24" y1="58" x2="22" y2="88" stroke={PLATE_DK} strokeWidth="2" />
          <line x1="36" y1="58" x2="36" y2="90" stroke={PLATE_DK} strokeWidth="2" />
          <line x1="48" y1="58" x2="50" y2="88" stroke={PLATE_DK} strokeWidth="2" />
          {/* frosting swirl (main color) */}
          <path d="M12 56 Q12 40 36 40 Q60 40 60 56 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M18 44 Q18 30 36 30 Q54 30 54 44 Q54 48 48 48 L24 48 Q18 48 18 44 Z" fill={tint(p.color, 0.14)} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 34 Q24 22 36 22 Q48 22 48 34 Q48 38 42 38 L30 38 Q24 38 24 34 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* cherry on top */}
          <circle cx="36" cy="16" r="6" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="2" />
          <path d="M36 11 Q42 4 44 9" fill="none" stroke={LEAF_DK} strokeWidth="2" strokeLinecap="round" />
          {/* sprinkles */}
          <circle cx="26" cy="48" r="2" fill={SPRINK_B} />
          <circle cx="44" cy="46" r="2" fill={SPRINK_C} />
          <circle cx="36" cy="52" r="2" fill={SPRINK_D} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------------- pizza
  {
    kind: 'food-pizza',
    label: 'Pizza',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 120,
    h: 96,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 96">
          {/* board */}
          <ellipse cx="60" cy="84" rx="54" ry="9" fill={WICKER} stroke={WICKER_DK} strokeWidth="2.5" />
          {/* pizza base / crust (main color is the cheese) */}
          <path d="M14 70 Q60 18 106 70 Q60 86 14 70 Z" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* cheese (main color) */}
          <path d="M22 67 Q60 26 98 67 Q60 80 22 67 Z" fill={p.color} stroke={dk} strokeWidth="2" strokeLinejoin="round" />
          {/* slice cuts */}
          <line x1="60" y1="30" x2="60" y2="76" stroke={dk} strokeWidth="1.6" strokeOpacity="0.5" />
          <line x1="40" y1="40" x2="48" y2="74" stroke={dk} strokeWidth="1.6" strokeOpacity="0.5" />
          <line x1="80" y1="40" x2="72" y2="74" stroke={dk} strokeWidth="1.6" strokeOpacity="0.5" />
          {/* pepperoni */}
          <circle cx="46" cy="56" r="6" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" />
          <circle cx="72" cy="54" r="6" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" />
          <circle cx="60" cy="64" r="6" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" />
          <circle cx="60" cy="44" r="5" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" />
          {/* basil */}
          <ellipse cx="52" cy="48" rx="3.5" ry="5" fill={LEAF} stroke={LEAF_DK} strokeWidth="1" transform="rotate(-20 52 48)" />
          <ellipse cx="78" cy="64" rx="3.5" ry="5" fill={LEAF} stroke={LEAF_DK} strokeWidth="1" transform="rotate(25 78 64)" />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------- ice cream sundae
  {
    kind: 'food-sundae',
    label: 'Ice Cream Sundae',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 78,
    h: 120,
    render: (p) => {
      const dk = shade(p.color, 0.26)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 120">
          {/* glass (footed sundae cup) */}
          <ellipse cx="39" cy="114" rx="22" ry="5" fill={GLASS_DK} stroke={shade(GLASS_DK, 0.2)} strokeWidth="2" />
          <rect x="35" y="86" width="8" height="26" rx="3" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.5" />
          <path d="M16 56 L62 56 Q58 90 39 90 Q20 90 16 56 Z" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="39" cy="56" rx="23" ry="6" fill={tint(GLASS, 0.3)} stroke={GLASS_DK} strokeWidth="2" />
          {/* scoops */}
          <circle cx="28" cy="50" r="13" fill={CREAM} stroke={CREAM_DK} strokeWidth="2.5" />
          <circle cx="50" cy="50" r="13" fill={tint(p.color, 0.18)} stroke={dk} strokeWidth="2.5" />
          <circle cx="39" cy="36" r="14" fill={p.color} stroke={dk} strokeWidth="2.5" />
          {/* whipped cream peak */}
          <path d="M30 28 Q39 8 48 28 Q44 22 39 26 Q34 22 30 28 Z" fill={CREAM} stroke={CREAM_DK} strokeWidth="2" strokeLinejoin="round" />
          {/* cherry */}
          <circle cx="39" cy="14" r="6" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="2" />
          <path d="M39 9 Q46 2 48 8" fill="none" stroke={LEAF_DK} strokeWidth="2" strokeLinecap="round" />
          {/* sprinkles + drip */}
          <circle cx="32" cy="34" r="2" fill={SPRINK_B} />
          <circle cx="46" cy="40" r="2" fill={SPRINK_C} />
          <path d="M24 60 Q22 70 26 72 Q30 70 28 60" fill={p.color} stroke={dk} strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // --------------------------------------------------------------- picnic basket
  {
    kind: 'food-picnic-basket',
    label: 'Picnic Basket',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 120,
    h: 96,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 96">
          {/* basket body */}
          <path d="M16 50 L104 50 L98 88 Q60 94 22 88 Z" fill={WICKER} stroke={WICKER_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* weave lines */}
          <line x1="32" y1="52" x2="30" y2="88" stroke={WICKER_DK} strokeWidth="2" strokeOpacity="0.6" />
          <line x1="50" y1="52" x2="49" y2="90" stroke={WICKER_DK} strokeWidth="2" strokeOpacity="0.6" />
          <line x1="70" y1="52" x2="71" y2="90" stroke={WICKER_DK} strokeWidth="2" strokeOpacity="0.6" />
          <line x1="88" y1="52" x2="90" y2="88" stroke={WICKER_DK} strokeWidth="2" strokeOpacity="0.6" />
          <line x1="18" y1="64" x2="102" y2="64" stroke={WICKER_DK} strokeWidth="2" strokeOpacity="0.5" />
          <line x1="20" y1="76" x2="100" y2="76" stroke={WICKER_DK} strokeWidth="2" strokeOpacity="0.5" />
          {/* checkered cloth (main color) draped over rim */}
          <path d="M12 50 L108 50 L104 62 Q60 68 16 62 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="32" y1="50" x2="32" y2="63" stroke="#fff" strokeWidth="3" strokeOpacity="0.55" />
          <line x1="56" y1="50" x2="56" y2="65" stroke="#fff" strokeWidth="3" strokeOpacity="0.55" />
          <line x1="80" y1="50" x2="80" y2="63" stroke="#fff" strokeWidth="3" strokeOpacity="0.55" />
          {/* handles */}
          <path d="M34 50 Q34 18 60 18 Q86 18 86 50" fill="none" stroke={WICKER} strokeWidth="7" strokeLinecap="round" />
          <path d="M34 50 Q34 18 60 18 Q86 18 86 50" fill="none" stroke={WICKER_DK} strokeWidth="2" strokeLinecap="round" />
          {/* a baguette poking out */}
          <rect x="64" y="22" width="10" height="30" rx="5" fill={CRUST} stroke={CRUST_DK} strokeWidth="2" transform="rotate(18 69 37)" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------------- donut
  {
    kind: 'food-donut',
    label: 'Donut',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 86,
    h: 86,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 86">
          {/* dough */}
          <circle cx="43" cy="46" r="36" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" />
          {/* glaze (main color) with drippy lower edge */}
          <path
            d="M43 12
               A34 34 0 0 1 77 46
               Q72 54 77 58
               A34 34 0 0 1 9 46
               Q14 40 9 36
               A34 34 0 0 1 43 12 Z"
            fill={p.color}
            stroke={dk}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* hole */}
          <circle cx="43" cy="46" r="12" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" />
          {/* sprinkles */}
          <rect x="30" y="26" width="7" height="3.4" rx="1.7" fill={SPRINK_B} transform="rotate(30 33 28)" />
          <rect x="52" y="28" width="7" height="3.4" rx="1.7" fill={SPRINK_C} transform="rotate(-40 55 30)" />
          <rect x="62" y="44" width="7" height="3.4" rx="1.7" fill={SPRINK_D} transform="rotate(60 65 46)" />
          <rect x="20" y="46" width="7" height="3.4" rx="1.7" fill={SPRINK_A} transform="rotate(-25 23 48)" />
          <rect x="44" y="62" width="7" height="3.4" rx="1.7" fill={SPRINK_B} transform="rotate(15 47 64)" />
          <rect x="30" y="60" width="7" height="3.4" rx="1.7" fill={SPRINK_C} transform="rotate(-55 33 62)" />
          {/* highlight */}
          <path d="M22 30 Q30 22 40 20" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------------- sandwich
  {
    kind: 'food-sandwich',
    label: 'Sandwich',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 100,
    h: 84,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 84">
          {/* plate */}
          <ellipse cx="50" cy="74" rx="46" ry="8" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* back triangle half */}
          <path d="M54 66 L92 66 L84 26 Z" fill={CRUST} stroke={CRUST_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* front triangle half (bread = main color) */}
          <path d="M10 66 L58 66 Q60 24 34 24 Q14 24 10 66 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* toasted top crust */}
          <path d="M14 40 Q14 26 34 26 Q56 26 56 42 Q40 36 14 40 Z" fill={tint(p.color, 0.2)} stroke={dk} strokeWidth="1.5" />
          {/* fillings: lettuce, tomato, cheese along the cut */}
          <path d="M10 64 Q34 56 58 64 Q34 70 10 64 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" />
          <path d="M12 58 Q34 52 56 58 L56 62 Q34 56 12 62 Z" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="1.5" />
          <path d="M12 52 L56 52 L54 56 L14 56 Z" fill="#ffd24d" stroke="#caa028" strokeWidth="1.5" />
          {/* seeds on top */}
          <circle cx="26" cy="34" r="1.6" fill="#fff" fillOpacity="0.7" />
          <circle cx="38" cy="31" r="1.6" fill="#fff" fillOpacity="0.7" />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------------ jelly/jello
  {
    kind: 'food-jelly',
    label: 'Jelly',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 90,
    h: 92,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 92">
          {/* plate */}
          <ellipse cx="45" cy="84" rx="42" ry="7" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* wobbly bundt-mold jelly (main color) */}
          <path
            d="M14 36
               Q14 24 45 24
               Q76 24 76 36
               Q76 52 68 64
               Q60 80 45 80
               Q30 80 22 64
               Q14 52 14 36 Z"
            fill={p.color}
            stroke={dk}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* glossy top ring */}
          <ellipse cx="45" cy="34" rx="30" ry="10" fill={tint(p.color, 0.22)} stroke={dk} strokeWidth="2.5" />
          {/* center dimple */}
          <ellipse cx="45" cy="34" rx="9" ry="3.5" fill={dk} fillOpacity="0.4" />
          {/* big wobble highlight */}
          <path d="M24 42 Q28 60 40 68" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
          {/* cute face */}
          <circle cx="36" cy="50" r="2.6" fill={dk} />
          <circle cx="54" cy="50" r="2.6" fill={dk} />
          <path d="M40 58 Q45 63 50 58" fill="none" stroke={dk} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="56" r="3" fill="#fff" fillOpacity="0.35" />
          <circle cx="58" cy="56" r="3" fill="#fff" fillOpacity="0.35" />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------- popcorn bucket
  {
    kind: 'food-popcorn',
    label: 'Popcorn Bucket',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 90,
    h: 116,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      const lt = tint(p.color, 0.85)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 116">
          {/* bucket (main color, tapered) */}
          <path d="M18 56 L72 56 L66 108 Q45 112 24 108 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* vertical stripes */}
          <path d="M30 56 L27 109" stroke={lt} strokeWidth="7" strokeLinecap="round" />
          <path d="M45 56 L45 110" stroke={lt} strokeWidth="7" strokeLinecap="round" />
          <path d="M60 56 L63 109" stroke={lt} strokeWidth="7" strokeLinecap="round" />
          {/* rim */}
          <ellipse cx="45" cy="56" rx="27" ry="7" fill={tint(p.color, 0.18)} stroke={dk} strokeWidth="2.5" />
          {/* popcorn mound */}
          {[
            [30, 44], [45, 40], [60, 44], [24, 52], [66, 52],
            [38, 36], [52, 36], [45, 50], [33, 48], [57, 48],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="8" fill={CREAM} stroke={CREAM_DK} strokeWidth="2" />
              <circle cx={cx - 3} cy={cy - 3} r="3.4" fill={CREAM} stroke={CREAM_DK} strokeWidth="1.5" />
              <circle cx={cx + 3} cy={cy + 1} r="3" fill={tint(CREAM, 0.4)} />
            </g>
          ))}
        </svg>
      )
    },
  },

  // --------------------------------------------------------------- lemonade jug
  {
    kind: 'food-lemonade-jug',
    label: 'Lemonade Jug',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 88,
    h: 120,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 88 120">
          {/* glass jug outline */}
          <path d="M18 40 Q16 36 22 36 L66 36 Q72 36 70 40 L66 104 Q64 112 44 112 Q24 112 22 104 Z" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* lemonade fill (main color) */}
          <path d="M22 56 L66 56 L63 102 Q62 109 44 109 Q26 109 25 102 Z" fill={p.color} stroke={dk} strokeWidth="2" strokeLinejoin="round" />
          {/* lemon slices floating */}
          <circle cx="36" cy="72" r="8" fill="#fff6c2" stroke="#e0c34a" strokeWidth="2" />
          <circle cx="36" cy="72" r="4.5" fill={tint(p.color, 0.3)} />
          <circle cx="56" cy="88" r="7" fill="#fff6c2" stroke="#e0c34a" strokeWidth="2" />
          <circle cx="56" cy="88" r="4" fill={tint(p.color, 0.3)} />
          {/* handle */}
          <path d="M70 50 Q84 52 80 78 Q78 90 68 90" fill="none" stroke={GLASS_DK} strokeWidth="5" strokeLinecap="round" />
          {/* rim + straw */}
          <ellipse cx="44" cy="38" rx="26" ry="6" fill={tint(GLASS, 0.4)} stroke={GLASS_DK} strokeWidth="2" />
          <rect x="50" y="14" width="6" height="40" rx="3" fill={CHERRY} stroke={CHERRY_DK} strokeWidth="2" transform="rotate(12 53 34)" />
          {/* shine */}
          <path d="M28 50 L26 100" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ------------------------------------------------------------------ candy jar
  {
    kind: 'food-candy-jar',
    label: 'Candy Jar',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 84,
    h: 122,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 122">
          {/* glass jar */}
          <path d="M16 44 L68 44 Q72 80 64 104 Q60 114 42 114 Q24 114 20 104 Q12 80 16 44 Z" fill={GLASS} stroke={GLASS_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* candy fill — clip to jar shape */}
          <clipPath id="jarClip">
            <path d="M16 46 L68 46 Q72 80 64 104 Q60 114 42 114 Q24 114 20 104 Q12 80 16 46 Z" />
          </clipPath>
          <g clipPath="url(#jarClip)">
            {[
              [26, 96, CHERRY], [44, 100, p.color], [60, 96, '#f5d76e'],
              [34, 86, '#7a9bd6'], [52, 86, p.color], [24, 78, '#f0b429'],
              [42, 78, CHERRY], [60, 80, '#b99fd6'], [32, 68, p.color],
              [50, 66, '#e7a6c4'], [40, 58, '#5ec6e8'], [58, 60, CHERRY],
            ].map(([cx, cy, c], i) => (
              <circle key={i} cx={cx as number} cy={cy as number} r="8" fill={c as string} stroke={shade(c as string, 0.25)} strokeWidth="1.5" />
            ))}
          </g>
          {/* jar rim */}
          <rect x="14" y="38" width="56" height="10" rx="5" fill={tint(GLASS, 0.3)} stroke={GLASS_DK} strokeWidth="2.5" />
          {/* lid (main color) */}
          <rect x="18" y="22" width="48" height="20" rx="9" fill={p.color} stroke={dk} strokeWidth="2.5" />
          <ellipse cx="42" cy="16" rx="9" ry="6" fill={p.color} stroke={dk} strokeWidth="2.5" />
          {/* shine */}
          <path d="M24 52 Q20 80 26 100" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ----------------------------------------------------------- stack of pancakes
  {
    kind: 'food-pancakes',
    label: 'Pancakes',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 100,
    h: 84,
    render: (p) => {
      const dk = shade(p.color, 0.32)
      const Cake = ({ cy }: { cy: number }) => (
        <ellipse cx="50" cy={cy} rx="38" ry="11" fill={p.color} stroke={dk} strokeWidth="2.5" />
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 84">
          {/* plate */}
          <ellipse cx="50" cy="74" rx="46" ry="8" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          <Cake cy={64} />
          <Cake cy={54} />
          <Cake cy={44} />
          <Cake cy={34} />
          {/* syrup drips over the top */}
          <path d="M16 30 Q26 22 50 22 Q74 22 84 30 Q80 42 74 36 Q70 48 62 38 Q56 50 50 38 Q44 50 38 38 Q30 48 26 36 Q20 42 16 30 Z" fill={CRUST} stroke={CRUST_DK} strokeWidth="2" strokeLinejoin="round" />
          {/* butter pat */}
          <rect x="40" y="22" width="20" height="12" rx="3" fill="#ffe79a" stroke="#e0c34a" strokeWidth="2" />
          {/* a blueberry */}
          <circle cx="66" cy="30" r="4" fill="#7a9bd6" stroke="#5673b0" strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------- bowl of soup
  {
    kind: 'food-soup',
    label: 'Bowl of Soup',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 104,
    h: 76,
    render: (p) => {
      const dk = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 76">
          {/* saucer */}
          <ellipse cx="52" cy="66" rx="50" ry="9" fill={PLATE} stroke={PLATE_DK} strokeWidth="2.5" />
          {/* bowl (main color) */}
          <path d="M14 44 L90 44 Q86 70 52 70 Q18 70 14 44 Z" fill={p.color} stroke={dk} strokeWidth="2.5" strokeLinejoin="round" />
          {/* soup surface */}
          <ellipse cx="52" cy="44" rx="38" ry="9" fill="#f4a64c" stroke={dk} strokeWidth="2" />
          <ellipse cx="52" cy="43" rx="30" ry="6" fill="#ffc06a" />
          {/* veggie bits */}
          <circle cx="44" cy="43" r="3" fill={LEAF} />
          <circle cx="58" cy="45" r="3" fill={CHERRY} />
          <circle cx="52" cy="41" r="2.6" fill={LEAF} />
          {/* steam */}
          <path d="M40 38 Q36 30 40 24 Q44 18 40 12" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 38 Q66 30 62 24 Q58 18 62 12" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
          {/* spoon resting on rim */}
          <ellipse cx="88" cy="50" rx="7" ry="9" fill={GLASS} stroke={GLASS_DK} strokeWidth="2" />
          <rect x="85" y="34" width="5" height="18" rx="2.5" fill={GLASS} stroke={GLASS_DK} strokeWidth="2" transform="rotate(14 87 43)" />
        </svg>
      )
    },
  },

  // ----------------------------------------------------------------- watermelon
  {
    kind: 'food-watermelon',
    label: 'Watermelon',
    category: 'food',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 110,
    h: 78,
    render: (p) => {
      const dk = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 78">
          {/* board */}
          <ellipse cx="55" cy="70" rx="52" ry="7" fill={WICKER} stroke={WICKER_DK} strokeWidth="2.5" />
          {/* rind */}
          <path d="M8 66 A47 47 0 0 1 102 66 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2.5" strokeLinejoin="round" />
          {/* inner white rind */}
          <path d="M14 66 A41 41 0 0 1 96 66 Z" fill="#eaf7e0" stroke={LEAF_DK} strokeWidth="1.5" />
          {/* pink flesh (main color) */}
          <path d="M20 66 A35 35 0 0 1 90 66 Z" fill={p.color} stroke={dk} strokeWidth="2" strokeLinejoin="round" />
          {/* seeds */}
          <ellipse cx="40" cy="52" rx="2.4" ry="4" fill={CHOC_DK} transform="rotate(-15 40 52)" />
          <ellipse cx="55" cy="46" rx="2.4" ry="4" fill={CHOC_DK} />
          <ellipse cx="70" cy="52" rx="2.4" ry="4" fill={CHOC_DK} transform="rotate(15 70 52)" />
          <ellipse cx="48" cy="60" rx="2.4" ry="4" fill={CHOC_DK} transform="rotate(-10 48 60)" />
          <ellipse cx="63" cy="60" rx="2.4" ry="4" fill={CHOC_DK} transform="rotate(10 63 60)" />
          {/* stripes on rind */}
          <path d="M26 64 A30 30 0 0 1 38 40" fill="none" stroke={LEAF_DK} strokeWidth="3" strokeLinecap="round" strokeOpacity="0.7" />
          <path d="M84 64 A30 30 0 0 0 72 40" fill="none" stroke={LEAF_DK} strokeWidth="3" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      )
    },
  },
]
