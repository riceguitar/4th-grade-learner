import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * lamps — Bluey-inspired flat-vector light stickers for the dollhouse.
 * Every piece: bold rounded shapes, one flat fill per shape (+ optional gentle
 * second shade), a thin darker outline, warm cheerful colors, and a charming
 * tiny detail. The MAIN body (usually the shade / glow) uses p.color; fixed
 * accents handle secondary bits (poles, bases, flames, wood).
 *
 * Floor/table pieces are drawn BOTTOM-ANCHORED so they sit on the floor; the two
 * wall pieces (fairy lights, neon heart) hang and are marked surface:'wall'.
 */

// Shared fixed accents.
const WOOD = '#c8915e'
const WOOD_DK = '#a4724a'
const METAL = '#9aa4ad'
const METAL_DK = '#7a838b'
const GLOW = '#fff3c4'
const FLAME = '#ffb347'
const FLAME_CORE = '#ffe08a'

export const LAMPS: RoomStickerDef[] = [
  // ---------------------------------------------------------------- floor lamp
  {
    kind: 'lamp-floor',
    label: 'Floor Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 84,
    h: 150,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 84 150">
        {/* base */}
        <ellipse cx="42" cy="143" rx="26" ry="7" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        {/* pole */}
        <rect x="39" y="44" width="6" height="98" rx="3" fill={METAL} stroke={METAL_DK} strokeWidth="2" />
        {/* shade (main color) */}
        <path
          d="M14 44 Q42 8 70 44 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* shade rim + soft inner shade */}
        <rect x="13" y="42" width="58" height="6" rx="3" fill="#000" fillOpacity="0.12" />
        <path d="M42 12 Q26 38 18 43 L42 43 Z" fill="#fff" fillOpacity="0.18" />
        {/* little glow under the shade */}
        <ellipse cx="42" cy="49" rx="16" ry="4" fill={GLOW} />
      </svg>
    ),
  },

  // ---------------------------------------------------------------- table lamp
  {
    kind: 'lamp-table',
    label: 'Table Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 80,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 80 96">
        {/* base */}
        <rect x="26" y="84" width="28" height="8" rx="4" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        {/* body */}
        <path d="M33 84 Q30 60 40 56 Q50 60 47 84 Z" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" strokeLinejoin="round" />
        {/* shade (main color) — trapezoid with big radius */}
        <path
          d="M18 50 Q19 26 40 26 Q61 26 62 50 Q62 53 58 53 L22 53 Q18 53 18 50 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* shade highlight */}
        <path d="M28 30 Q24 44 25 51 L34 51 Q31 40 36 29 Z" fill="#fff" fillOpacity="0.16" />
        {/* finial */}
        <circle cx="40" cy="22" r="4" fill={FLAME} stroke={WOOD_DK} strokeWidth="1.5" />
        {/* warm glow */}
        <ellipse cx="40" cy="55" rx="15" ry="3.5" fill={GLOW} />
      </svg>
    ),
  },

  // ------------------------------------------------------------------ arc lamp
  {
    kind: 'lamp-arc',
    label: 'Arc Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 130,
    h: 150,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 130 150">
        {/* round base */}
        <ellipse cx="24" cy="143" rx="20" ry="7" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        {/* arc pole */}
        <path
          d="M24 142 L24 60 Q24 18 66 18 Q104 18 104 56"
          fill="none"
          stroke={METAL}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M24 142 L24 60 Q24 18 66 18 Q104 18 104 56"
          fill="none"
          stroke={METAL_DK}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="0 4 200"
          opacity="0.35"
        />
        {/* dome shade (main color) */}
        <path
          d="M86 56 Q86 38 104 38 Q122 38 122 56 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="84" y="54" width="40" height="5" rx="2.5" fill="#000" fillOpacity="0.12" />
        <path d="M104 40 Q92 44 90 54 L98 54 Q98 44 104 40 Z" fill="#fff" fillOpacity="0.18" />
        {/* glow */}
        <ellipse cx="104" cy="60" rx="13" ry="3.5" fill={GLOW} />
      </svg>
    ),
  },

  // ----------------------------------------------------------- paper/round lamp
  {
    kind: 'lamp-paper',
    label: 'Paper Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fff3e0',
    w: 96,
    h: 130,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 96 130">
        {/* cord from ceiling-ish top */}
        <line x1="48" y1="0" x2="48" y2="20" stroke={METAL_DK} strokeWidth="2.5" />
        {/* round paper globe (main color) */}
        <circle cx="48" cy="64" r="42" fill={p.color} stroke="#000" strokeOpacity="0.16" strokeWidth="2.5" />
        {/* concertina ribs */}
        <path d="M9 50 Q48 60 87 50" fill="none" stroke="#000" strokeOpacity="0.08" strokeWidth="2" />
        <path d="M6 64 Q48 76 90 64" fill="none" stroke="#000" strokeOpacity="0.08" strokeWidth="2" />
        <path d="M9 78 Q48 88 87 78" fill="none" stroke="#000" strokeOpacity="0.08" strokeWidth="2" />
        {/* top + bottom caps */}
        <ellipse cx="48" cy="22" rx="11" ry="4" fill={METAL} stroke={METAL_DK} strokeWidth="1.5" />
        <ellipse cx="48" cy="106" rx="11" ry="4" fill={METAL} stroke={METAL_DK} strokeWidth="1.5" />
        {/* soft glow */}
        <circle cx="36" cy="52" r="11" fill="#fff" fillOpacity="0.4" />
      </svg>
    ),
  },

  // ------------------------------------------------------------------- lantern
  {
    kind: 'lamp-lantern',
    label: 'Lantern',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 74,
    h: 120,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 74 120">
        {/* hanging ring + handle */}
        <circle cx="37" cy="9" r="6" fill="none" stroke={METAL_DK} strokeWidth="3" />
        <path d="M22 30 Q37 14 52 30" fill="none" stroke={METAL} strokeWidth="4" strokeLinecap="round" />
        {/* top cap */}
        <path d="M20 32 L54 32 L48 22 L26 22 Z" fill={METAL} stroke={METAL_DK} strokeWidth="2" strokeLinejoin="round" />
        {/* body frame (main color) */}
        <rect x="18" y="32" width="38" height="64" rx="9" fill={p.color} stroke="#000" strokeOpacity="0.2" strokeWidth="2.5" />
        {/* glass window with warm light */}
        <rect x="25" y="40" width="24" height="48" rx="6" fill={GLOW} stroke="#000" strokeOpacity="0.12" strokeWidth="1.5" />
        {/* little flame */}
        <ellipse cx="37" cy="68" rx="6" ry="11" fill={FLAME} />
        <ellipse cx="37" cy="70" rx="3" ry="6" fill={FLAME_CORE} />
        {/* cross bar */}
        <rect x="25" y="62" width="24" height="3" rx="1.5" fill="#000" fillOpacity="0.1" />
        {/* base */}
        <path d="M22 96 L52 96 L48 106 L26 106 Z" fill={METAL} stroke={METAL_DK} strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },

  // ----------------------------------------------------------- star night-light
  {
    kind: 'lamp-star',
    label: 'Star Night-Light',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 78,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 78 92">
        {/* little stand */}
        <rect x="30" y="78" width="18" height="9" rx="4" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        <rect x="36" y="62" width="6" height="18" rx="3" fill={METAL} stroke={METAL_DK} strokeWidth="1.5" />
        {/* soft halo */}
        <circle cx="39" cy="36" r="33" fill={p.color} fillOpacity="0.18" />
        {/* chunky rounded star (main color) */}
        <path
          d="M39 6
             Q43 6 45 16 L48 26
             Q66 27 67 31 Q68 35 56 42 L50 48
             Q54 64 51 67 Q47 70 39 60
             Q31 70 27 67 Q24 64 28 48 L22 42
             Q10 35 11 31 Q12 27 30 26 L33 16
             Q35 6 39 6 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* sleepy face */}
        <path d="M31 38 Q34 42 37 38" fill="none" stroke="#7a5a2a" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M41 38 Q44 42 47 38" fill="none" stroke="#7a5a2a" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="28" cy="46" r="3.5" fill="#ffb3a0" fillOpacity="0.7" />
        <circle cx="50" cy="46" r="3.5" fill="#ffb3a0" fillOpacity="0.7" />
        <path d="M35 48 Q39 52 43 48" fill="none" stroke="#7a5a2a" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },

  // -------------------------------------------------------------- mushroom lamp
  {
    kind: 'lamp-mushroom',
    label: 'Mushroom Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 88,
    h: 110,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 88 110">
        {/* base */}
        <ellipse cx="44" cy="103" rx="22" ry="7" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        {/* stem (glowing) */}
        <path d="M32 102 Q31 64 44 60 Q57 64 56 102 Z" fill={GLOW} stroke="#000" strokeOpacity="0.12" strokeWidth="2.5" strokeLinejoin="round" />
        {/* cap (main color) */}
        <path
          d="M10 60 Q10 22 44 22 Q78 22 78 60 Q78 66 70 66 L18 66 Q10 66 10 60 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* cap underside shade */}
        <path d="M14 60 Q14 62 18 62 L70 62 Q74 62 74 60 Q44 70 14 60 Z" fill="#000" fillOpacity="0.1" />
        {/* polka dots */}
        <ellipse cx="30" cy="40" rx="8" ry="7" fill="#fff" fillOpacity="0.9" />
        <ellipse cx="55" cy="36" rx="6" ry="5.5" fill="#fff" fillOpacity="0.9" />
        <ellipse cx="48" cy="52" rx="5" ry="4.5" fill="#fff" fillOpacity="0.9" />
        <ellipse cx="20" cy="54" rx="4" ry="3.5" fill="#fff" fillOpacity="0.85" />
      </svg>
    ),
  },

  // --------------------------------------------------------------------- candle
  {
    kind: 'lamp-candle',
    label: 'Candle',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 56,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 56 96">
        {/* dish */}
        <ellipse cx="28" cy="88" rx="22" ry="6" fill={METAL} stroke={METAL_DK} strokeWidth="2.5" />
        {/* candle body (main color) */}
        <rect x="14" y="34" width="28" height="54" rx="9" fill={p.color} stroke="#000" strokeOpacity="0.16" strokeWidth="2.5" />
        {/* melted top + highlight */}
        <ellipse cx="28" cy="34" rx="14" ry="5" fill="#fff" fillOpacity="0.22" />
        <rect x="19" y="40" width="5" height="40" rx="2.5" fill="#fff" fillOpacity="0.18" />
        {/* wax drip */}
        <path d="M40 40 Q42 50 40 56 Q37 52 38 40 Z" fill="#fff" fillOpacity="0.2" />
        {/* wick */}
        <rect x="26.5" y="24" width="3" height="10" rx="1.5" fill="#5a4632" />
        {/* flame */}
        <ellipse cx="28" cy="16" rx="6" ry="11" fill={FLAME} />
        <ellipse cx="28" cy="18" rx="3" ry="6" fill={FLAME_CORE} />
        <circle cx="28" cy="12" r="2" fill="#fff" fillOpacity="0.7" />
      </svg>
    ),
  },

  // ----------------------------------------------------- fairy-light strand (wall)
  {
    kind: 'lamp-fairy',
    label: 'Fairy Lights',
    category: 'lamps',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 140,
    h: 70,
    render: (p) => {
      // bulbs draped along a gentle double swag
      const bulbs: { x: number; y: number }[] = [
        { x: 10, y: 16 }, { x: 26, y: 28 }, { x: 42, y: 36 }, { x: 58, y: 30 },
        { x: 70, y: 16 }, { x: 82, y: 30 }, { x: 98, y: 36 }, { x: 114, y: 28 },
        { x: 130, y: 16 },
      ]
      const accents = ['#ffffff', '#ffd1dc', '#cfe8ff']
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 70">
          {/* the wire — two swooping swags */}
          <path
            d="M4 8 Q42 56 70 12 Q98 56 136 8"
            fill="none"
            stroke="#6b7a55"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {bulbs.map((b, i) => {
            const c = i % 3 === 0 ? p.color : accents[i % 3]
            return (
              <g key={i}>
                {/* tiny cap */}
                <rect x={b.x - 2} y={b.y - 7} width="4" height="4" rx="1" fill="#8a9a6a" />
                {/* halo */}
                <circle cx={b.x} cy={b.y + 1} r="8" fill={c} fillOpacity="0.25" />
                {/* bulb */}
                <circle cx={b.x} cy={b.y + 1} r="5" fill={c} stroke="#000" strokeOpacity="0.12" strokeWidth="1.5" />
                <circle cx={b.x - 1.5} cy={b.y - 0.5} r="1.6" fill="#fff" fillOpacity="0.8" />
              </g>
            )
          })}
        </svg>
      )
    },
  },

  // ------------------------------------------------------- neon heart sign (wall)
  {
    kind: 'lamp-neon-heart',
    label: 'Neon Heart',
    category: 'lamps',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 86,
    h: 80,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 86 80">
        {/* backboard */}
        <rect x="6" y="6" width="74" height="66" rx="12" fill="#2a2540" stroke="#1c1830" strokeWidth="2.5" />
        {/* mounting screws */}
        <circle cx="14" cy="14" r="2" fill="#5a5470" />
        <circle cx="72" cy="14" r="2" fill="#5a5470" />
        <circle cx="14" cy="64" r="2" fill="#5a5470" />
        <circle cx="72" cy="64" r="2" fill="#5a5470" />
        {/* soft glow halo behind the tube */}
        <path
          d="M43 64 C20 46 16 33 24 25 C31 18 41 22 43 30 C45 22 55 18 62 25 C70 33 66 46 43 64 Z"
          fill={p.color}
          fillOpacity="0.28"
          transform="scale(1.12) translate(-2.3 -2.6)"
        />
        {/* neon tube (main color) */}
        <path
          d="M43 62 C22 45 18 33 25 26 C32 19 41 23 43 31 C45 23 54 19 61 26 C68 33 64 45 43 62 Z"
          fill="none"
          stroke={p.color}
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* bright inner core */}
        <path
          d="M43 62 C22 45 18 33 25 26 C32 19 41 23 43 31 C45 23 54 19 61 26 C68 33 64 45 43 62 Z"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    ),
  },

  // ------------------------------------------------------------ desk/task lamp
  {
    kind: 'lamp-desk',
    label: 'Desk Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 110,
    h: 116,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 110 116">
        {/* heavy round base */}
        <ellipse cx="30" cy="108" rx="24" ry="8" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        {/* lower arm */}
        <rect x="27" y="58" width="6" height="50" rx="3" fill={METAL} stroke={METAL_DK} strokeWidth="2" />
        {/* elbow joint */}
        <circle cx="30" cy="58" r="6" fill={METAL} stroke={METAL_DK} strokeWidth="2" />
        {/* upper arm (angled) */}
        <rect x="29" y="22" width="6" height="42" rx="3" fill={METAL} stroke={METAL_DK} strokeWidth="2" transform="rotate(40 32 58)" />
        {/* head joint */}
        <circle cx="64" cy="36" r="5.5" fill={METAL} stroke={METAL_DK} strokeWidth="2" />
        {/* cone shade (main color) */}
        <path
          d="M62 30 Q92 20 100 44 Q102 52 92 53 Q72 50 62 42 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M66 33 Q84 28 94 42 Q84 40 66 38 Z" fill="#fff" fillOpacity="0.16" />
        {/* glow */}
        <ellipse cx="93" cy="55" rx="11" ry="3.5" fill={GLOW} />
      </svg>
    ),
  },

  // ---------------------------------------------------------------- moon lamp
  {
    kind: 'lamp-moon',
    label: 'Moon Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 80,
    h: 104,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 80 104">
        {/* wooden cradle stand */}
        <path d="M16 96 Q40 84 64 96" fill="none" stroke={WOOD} strokeWidth="6" strokeLinecap="round" />
        <path d="M16 96 Q40 84 64 96" fill="none" stroke={WOOD_DK} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
        <ellipse cx="40" cy="100" rx="20" ry="4" fill={WOOD_DK} fillOpacity="0.35" />
        {/* moon globe (main color) */}
        <circle cx="40" cy="48" r="36" fill={p.color} stroke="#000" strokeOpacity="0.14" strokeWidth="2.5" />
        {/* craters (subtle second shade) */}
        <circle cx="30" cy="34" r="6" fill="#000" fillOpacity="0.07" />
        <circle cx="52" cy="44" r="8" fill="#000" fillOpacity="0.07" />
        <circle cx="38" cy="60" r="5" fill="#000" fillOpacity="0.07" />
        <circle cx="56" cy="62" r="3.5" fill="#000" fillOpacity="0.07" />
        {/* glossy highlight */}
        <ellipse cx="28" cy="32" rx="9" ry="6" fill="#fff" fillOpacity="0.35" transform="rotate(-25 28 32)" />
      </svg>
    ),
  },

  // -------------------------------------------------------------- pendant lamp
  {
    kind: 'lamp-pendant',
    label: 'Pendant Lamp',
    category: 'lamps',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 88,
    h: 120,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 88 120">
        {/* ceiling mount + cord */}
        <rect x="36" y="0" width="16" height="6" rx="3" fill={METAL_DK} />
        <line x1="44" y1="6" x2="44" y2="40" stroke={METAL_DK} strokeWidth="2.5" />
        {/* dome shade (main color) */}
        <path
          d="M10 78 Q10 40 44 40 Q78 40 78 78 Q78 80 74 80 L14 80 Q10 80 10 78 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* inner rim */}
        <ellipse cx="44" cy="80" rx="34" ry="6" fill="#000" fillOpacity="0.12" />
        <ellipse cx="44" cy="79" rx="26" ry="4.5" fill={GLOW} />
        {/* shade highlight */}
        <path d="M22 70 Q22 48 44 46 Q34 50 32 70 Z" fill="#fff" fillOpacity="0.18" />
        {/* hanging bulb glow */}
        <circle cx="44" cy="88" r="7" fill={GLOW} fillOpacity="0.85" />
        <ellipse cx="44" cy="100" rx="22" ry="7" fill={GLOW} fillOpacity="0.18" />
      </svg>
    ),
  },

  // ---------------------------------------------------------------- string bulb
  {
    kind: 'lamp-edison',
    label: 'Edison Bulb',
    category: 'lamps',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 60,
    h: 110,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 60 110">
        {/* cord */}
        <line x1="30" y1="0" x2="30" y2="40" stroke="#5a4632" strokeWidth="2.5" />
        {/* brass screw cap */}
        <path d="M22 40 L38 40 L36 52 L24 52 Z" fill={WOOD} stroke={WOOD_DK} strokeWidth="2" strokeLinejoin="round" />
        <line x1="23" y1="44" x2="37" y2="44" stroke={WOOD_DK} strokeWidth="1" opacity="0.6" />
        <line x1="23.5" y1="48" x2="36.5" y2="48" stroke={WOOD_DK} strokeWidth="1" opacity="0.6" />
        {/* halo */}
        <circle cx="30" cy="76" r="26" fill={p.color} fillOpacity="0.2" />
        {/* glass bulb (main color) */}
        <path
          d="M24 52 Q8 60 8 78 Q8 100 30 100 Q52 100 52 78 Q52 60 36 52 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.14"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* curly filament */}
        <path d="M24 62 Q30 70 24 78 Q30 86 24 92" fill="none" stroke={FLAME} strokeWidth="2" strokeLinecap="round" />
        <path d="M36 62 Q30 70 36 78 Q30 86 36 92" fill="none" stroke={FLAME} strokeWidth="2" strokeLinecap="round" />
        {/* glossy highlight */}
        <ellipse cx="20" cy="68" rx="5" ry="9" fill="#fff" fillOpacity="0.3" transform="rotate(-15 20 68)" />
      </svg>
    ),
  },

  // ---------------------------------------------------------- cloud night-light
  {
    kind: 'lamp-cloud',
    label: 'Cloud Light',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fff3e0',
    w: 100,
    h: 84,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 100 84">
        {/* soft glow */}
        <ellipse cx="50" cy="40" rx="46" ry="30" fill={p.color} fillOpacity="0.2" />
        {/* puffy cloud body (main color) */}
        <g stroke="#000" strokeOpacity="0.12" strokeWidth="2.5">
          <circle cx="30" cy="40" r="20" fill={p.color} />
          <circle cx="52" cy="32" r="24" fill={p.color} />
          <circle cx="74" cy="42" r="18" fill={p.color} />
          <rect x="16" y="44" width="68" height="22" rx="11" fill={p.color} />
        </g>
        {/* sleepy face */}
        <path d="M40 44 Q44 49 48 44" fill="none" stroke="#9a8a6a" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M56 44 Q60 49 64 44" fill="none" stroke="#9a8a6a" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="38" cy="54" r="4" fill="#ffc1b0" fillOpacity="0.7" />
        <circle cx="66" cy="54" r="4" fill="#ffc1b0" fillOpacity="0.7" />
        {/* falling raindrops of light */}
        <ellipse cx="34" cy="74" rx="3" ry="5" fill="#bfe3ff" />
        <ellipse cx="52" cy="78" rx="3" ry="5" fill="#bfe3ff" />
        <ellipse cx="70" cy="72" rx="3" ry="5" fill="#bfe3ff" />
      </svg>
    ),
  },

  // ----------------------------------------------------------- tripod floor lamp
  {
    kind: 'lamp-tripod',
    label: 'Tripod Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 100,
    h: 150,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 100 150">
        {/* three wooden legs */}
        <line x1="50" y1="58" x2="22" y2="142" stroke={WOOD} strokeWidth="6" strokeLinecap="round" />
        <line x1="50" y1="58" x2="78" y2="142" stroke={WOOD} strokeWidth="6" strokeLinecap="round" />
        <line x1="50" y1="58" x2="50" y2="146" stroke={WOOD_DK} strokeWidth="6" strokeLinecap="round" />
        {/* little floor feet */}
        <circle cx="22" cy="143" r="3.5" fill={WOOD_DK} />
        <circle cx="78" cy="143" r="3.5" fill={WOOD_DK} />
        <circle cx="50" cy="146" r="3.5" fill={WOOD_DK} />
        {/* drum shade (main color) */}
        <path
          d="M22 22 Q22 14 30 14 L70 14 Q78 14 78 22 L74 56 Q74 60 68 60 L32 60 Q26 60 26 56 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* shade rim shade + highlight */}
        <rect x="25" y="55" width="50" height="6" rx="3" fill="#000" fillOpacity="0.12" />
        <path d="M34 16 L30 56 L40 56 L42 16 Z" fill="#fff" fillOpacity="0.16" />
        {/* glow */}
        <ellipse cx="50" cy="61" rx="20" ry="4" fill={GLOW} />
      </svg>
    ),
  },

  // ---------------------------------------------------------------- lava lamp
  {
    kind: 'lamp-lava',
    label: 'Lava Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 64,
    h: 138,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 64 138">
        {/* base cone */}
        <path d="M14 132 L50 132 L44 104 L20 104 Z" fill={METAL} stroke={METAL_DK} strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="32" cy="132" rx="18" ry="4" fill={METAL_DK} fillOpacity="0.4" />
        {/* glass vessel (main color, translucent feel) */}
        <path
          d="M22 104 Q18 60 32 26 Q46 60 42 104 Z"
          fill={p.color}
          stroke="#000"
          strokeOpacity="0.14"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* floating blobs (warm accent) */}
        <ellipse cx="32" cy="84" rx="9" ry="11" fill={FLAME} fillOpacity="0.85" />
        <ellipse cx="28" cy="62" rx="6" ry="7" fill={FLAME_CORE} fillOpacity="0.9" />
        <ellipse cx="36" cy="48" rx="4" ry="5" fill={FLAME} fillOpacity="0.8" />
        <circle cx="30" cy="96" r="3" fill={FLAME_CORE} fillOpacity="0.9" />
        {/* glass highlight */}
        <path d="M26 96 Q23 60 30 32" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
        {/* cap */}
        <path d="M24 26 L40 26 L37 16 L27 16 Z" fill={METAL} stroke={METAL_DK} strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
]
