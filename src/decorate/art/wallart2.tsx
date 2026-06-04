import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * WALLART2 — a SECOND set of recolorable "Bluey-ish" flat-vector wall decor for a
 * cozy 10-year-old's dollhouse: gallery wall, oval portrait, sunburst mirror,
 * macrame, pennant banner, book shelf, cuckoo clock, world map, floral wreath,
 * neon-style heart, star cluster, washi-tape frame, photo line and more. The MAIN
 * body of each piece uses p.color; secondary accents (wood, paper, leaves, gold,
 * string) are fixed warm tones. These HANG on the wall, so they're top-anchored /
 * centered in their viewBox. A thin darker outline (a darker shade of the fill)
 * gives gentle definition. Every kind ends with '-b' so it stays globally unique.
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
const lite = (hex: string) => shade(hex, 1.16) // soft highlight

/* fixed warm accents shared across pieces */
const WOOD = '#c98a5e'
const WOOD_D = '#a06a44'
const MAT = '#fff7ec' // inner mat / paper
const MAT_D = '#e7d8c2'
const SKY = '#bfe3f2'
const LEAF = '#86c06a'
const LEAF_D = '#6aa34f'
const PETAL = '#f4b8cf'
const PETAL_D = '#e08fad'
const SUN = '#ffe07a'
const SUN_D = '#e6b93f'
const GOLD = '#e8b84b'
const GOLD_D = '#c9962f'
const STRING = '#b79a78'
const STRING_D = '#9a7d5c'
const INK = '#4a3f33'

/* star polygon helper */
function starPts(cx: number, cy: number, r: number, inner = 0.45): string {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * inner
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`)
  }
  return pts.join(' ')
}

export const WALLART2: RoomStickerDef[] = [
  // -------------------------------------------------------- gallery wall set (5)
  {
    kind: 'art-gallery-wall-b',
    label: 'Gallery Wall',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 116,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 116 96">
        {/* big landscape frame */}
        <rect x="8" y="10" width="50" height="40" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="13" y="15" width="40" height="30" rx="3" fill={SKY} />
        <circle cx="44" cy="24" r="5" fill={SUN} />
        <path d="M13 40 Q24 30 33 38 Q42 45 53 36 L53 45 L13 45 Z" fill={LEAF} stroke={LEAF_D} strokeWidth="1.2" strokeLinejoin="round" />
        {/* small heart frame */}
        <rect x="66" y="8" width="40" height="34" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="71" y="13" width="30" height="24" rx="3" fill={MAT} stroke={MAT_D} strokeWidth="1.2" />
        <path d="M86 33 C76 26 76 18 82 18 C85 18 86 21 86 23 C86 21 87 18 90 18 C96 18 96 26 86 33 Z" fill={PETAL} stroke={PETAL_D} strokeWidth="1.2" strokeLinejoin="round" />
        {/* tall portrait frame */}
        <rect x="8" y="54" width="34" height="38" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="13" y="59" width="24" height="28" rx="3" fill="#f7d9e3" />
        <circle cx="25" cy="72" r="6" fill="#f4c89a" stroke="#d9a878" strokeWidth="1.2" />
        <circle cx="22.5" cy="71" r="1.1" fill={INK} />
        <circle cx="27.5" cy="71" r="1.1" fill={INK} />
        <path d="M22 75 Q25 77 28 75" fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
        {/* wide star frame */}
        <rect x="50" y="50" width="56" height="42" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="55" y="55" width="46" height="32" rx="3" fill={MAT} stroke={MAT_D} strokeWidth="1.2" />
        <polygon points={starPts(78, 71, 12)} fill={SUN} stroke={SUN_D} strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="74" cy="67" r="2" fill="#fff" fillOpacity="0.7" />
      </svg>
    ),
  },

  // ------------------------------------------------------------- oval portrait
  {
    kind: 'art-oval-portrait-b',
    label: 'Oval Portrait',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 70,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 70 92">
        {/* top bow detail */}
        <path d="M35 8 q-8 -6 -10 2 q8 2 10 4 q2 -2 10 -4 q-2 -8 -10 -2 Z" fill={PETAL} stroke={PETAL_D} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="35" cy="13" r="2.5" fill={GOLD} stroke={GOLD_D} strokeWidth="1" />
        {/* ornate oval frame (main color) */}
        <ellipse cx="35" cy="52" rx="30" ry="36" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        <ellipse cx="35" cy="52" rx="24" ry="30" fill={lite(p.color)} />
        {/* portrait scene */}
        <ellipse cx="35" cy="52" rx="20" ry="26" fill="#fbe3ec" stroke={MAT_D} strokeWidth="1.2" />
        {/* a sweet bunny portrait */}
        <ellipse cx="29" cy="40" rx="3.5" ry="9" fill="#fff" stroke="#e7d8c2" strokeWidth="1.2" />
        <ellipse cx="41" cy="40" rx="3.5" ry="9" fill="#fff" stroke="#e7d8c2" strokeWidth="1.2" />
        <ellipse cx="29" cy="41" rx="1.6" ry="5" fill={PETAL} />
        <ellipse cx="41" cy="41" rx="1.6" ry="5" fill={PETAL} />
        <circle cx="35" cy="56" r="13" fill="#fff" stroke="#e7d8c2" strokeWidth="1.5" />
        <circle cx="30" cy="54" r="1.8" fill={INK} />
        <circle cx="40" cy="54" r="1.8" fill={INK} />
        <ellipse cx="35" cy="59" rx="2" ry="1.5" fill={PETAL_D} />
        <path d="M31 62 Q35 65 39 62" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="25" cy="59" r="2.5" fill="#f4b3c4" fillOpacity="0.6" />
        <circle cx="45" cy="59" r="2.5" fill="#f4b3c4" fillOpacity="0.6" />
        {/* frame sheen */}
        <path d="M18 36 A30 36 0 0 1 35 16" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },

  // ------------------------------------------------------------ sunburst mirror
  {
    kind: 'art-sunburst-mirror-b',
    label: 'Sunburst Mirror',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 92,
    h: 92,
    render: (p) => {
      const rays = Array.from({ length: 24 }, (_, i) => (Math.PI / 12) * i)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 92">
          {/* spiky rays (main color) */}
          <g fill={p.color} stroke={dark(p.color)} strokeWidth="1.2" strokeLinejoin="round">
            {rays.map((a, i) => {
              const long = i % 2 === 0 ? 44 : 36
              const bx = 46 + Math.cos(a) * 24
              const by = 46 + Math.sin(a) * 24
              const tx = 46 + Math.cos(a) * long
              const ty = 46 + Math.sin(a) * long
              const pa = a + 0.10
              const pb = a - 0.10
              return (
                <polygon
                  key={i}
                  points={`${(46 + Math.cos(pa) * 24).toFixed(1)},${(46 + Math.sin(pa) * 24).toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)} ${(46 + Math.cos(pb) * 24).toFixed(1)},${(46 + Math.sin(pb) * 24).toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`}
                />
              )
            })}
          </g>
          {/* gold ring */}
          <circle cx="46" cy="46" r="25" fill={GOLD} stroke={GOLD_D} strokeWidth="3" />
          {/* mirror glass */}
          <circle cx="46" cy="46" r="19" fill="#d7eef2" stroke="#bcd9de" strokeWidth="1.5" />
          {/* sheen streaks */}
          <path d="M38 32 L30 50" stroke="#fff" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M46 30 L40 44" stroke="#fff" strokeOpacity="0.4" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // -------------------------------------------------------------- macrame hanging
  {
    kind: 'art-macrame-b',
    label: 'Macrame Hanging',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 76,
    h: 104,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 76 104">
        {/* dowel */}
        <rect x="10" y="8" width="56" height="7" rx="3.5" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <circle cx="38" cy="6" r="3" fill={WOOD_D} />
        {/* knotted body (main color) — a downward triangle of weave */}
        <path d="M12 15 L64 15 L52 56 L38 70 L24 56 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" strokeLinejoin="round" />
        {/* woven diamond pattern */}
        <g stroke={dark(p.color)} strokeWidth="1.6" fill="none" strokeLinecap="round">
          <path d="M20 22 L38 34 L56 22" />
          <path d="M24 30 L38 40 L52 30" />
          <path d="M28 40 L38 47 L48 40" />
          <path d="M32 49 L38 53 L44 49" />
        </g>
        {/* center knot bead */}
        <circle cx="38" cy="30" r="4" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* hanging fringe cords */}
        <g stroke={p.color} strokeWidth="3" strokeLinecap="round">
          <line x1="20" y1="56" x2="18" y2="86" />
          <line x1="27" y1="60" x2="26" y2="92" />
          <line x1="34" y1="66" x2="34" y2="96" />
          <line x1="42" y1="66" x2="42" y2="96" />
          <line x1="49" y1="60" x2="50" y2="92" />
          <line x1="56" y1="56" x2="58" y2="86" />
        </g>
        {/* fringe ends a touch lighter */}
        <g stroke={lite(p.color)} strokeWidth="3" strokeLinecap="round">
          <line x1="18" y1="82" x2="18" y2="86" />
          <line x1="34" y1="92" x2="34" y2="96" />
          <line x1="42" y1="92" x2="42" y2="96" />
          <line x1="58" y1="82" x2="58" y2="86" />
        </g>
      </svg>
    ),
  },

  // ------------------------------------------------------------- pennant banner
  {
    kind: 'art-pennant-banner-b',
    label: 'Pennant Banner',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 122,
    h: 66,
    render: (p) => {
      const c2 = '#7ec5bd'
      const c3 = SUN
      const flag = (x: number, fill: string, dipY: number, key: number) => (
        <g key={key}>
          <path
            d={`M${x} ${dipY} L${x + 22} ${dipY + 4} L${x + 11} ${dipY + 30} Z`}
            fill={fill}
            stroke={dark(fill)}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx={x + 11} cy={dipY + 9} r="3" fill="#fff" fillOpacity="0.55" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 122 66">
          {/* swag string */}
          <path d="M5 12 Q61 30 117 12" fill="none" stroke={STRING_D} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="5" cy="12" r="3" fill={WOOD_D} />
          <circle cx="117" cy="12" r="3" fill={WOOD_D} />
          {/* flags following the dip */}
          {flag(8, p.color, 14, 0)}
          {flag(30, c2, 19, 1)}
          {flag(52, c3, 21, 2)}
          {flag(74, p.color, 19, 3)}
          {flag(96, c2, 14, 4)}
        </svg>
      )
    },
  },

  // --------------------------------------------------------- shelf with books
  {
    kind: 'art-book-shelf-b',
    label: 'Book Shelf',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 104,
    h: 72,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 104 72">
        {/* leaning books */}
        <rect x="14" y="20" width="9" height="34" rx="2" fill="#e8806b" stroke={shade('#e8806b', 0.78)} strokeWidth="1.5" />
        <rect x="24" y="16" width="9" height="38" rx="2" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.78)} strokeWidth="1.5" />
        <rect x="34" y="22" width="9" height="32" rx="2" fill="#86c06a" stroke={shade('#86c06a', 0.78)} strokeWidth="1.5" />
        {/* a couple leaning over */}
        <g transform="rotate(12 50 54)">
          <rect x="46" y="22" width="8" height="32" rx="2" fill="#f0b429" stroke={shade('#f0b429', 0.78)} strokeWidth="1.5" />
        </g>
        <g transform="rotate(12 58 54)">
          <rect x="54" y="26" width="8" height="28" rx="2" fill="#b99fd6" stroke={shade('#b99fd6', 0.78)} strokeWidth="1.5" />
        </g>
        {/* tiny potted plant bookend */}
        <rect x="80" y="40" width="14" height="14" rx="3" fill="#e7a6c4" stroke={PETAL_D} strokeWidth="1.5" />
        <path d="M87 40 Q80 28 76 33 M87 40 Q94 27 98 33 M87 40 Q87 26 87 32" fill="none" stroke={LEAF_D} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="77" cy="32" r="3.5" fill={LEAF} />
        <circle cx="97" cy="32" r="3.5" fill={LEAF} />
        <circle cx="87" cy="29" r="4" fill={LEAF} />
        {/* shelf board (main color) */}
        <rect x="6" y="54" width="92" height="10" rx="4" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* brackets */}
        <path d="M16 64 L16 70 L23 64 Z" fill={dark(p.color)} strokeLinejoin="round" />
        <path d="M88 64 L88 70 L81 64 Z" fill={dark(p.color)} strokeLinejoin="round" />
        {/* edge highlight */}
        <rect x="9" y="56" width="42" height="3" rx="1.5" fill="#fff" fillOpacity="0.22" />
      </svg>
    ),
  },

  // ---------------------------------------------------------------- cuckoo clock
  {
    kind: 'art-cuckoo-clock-b',
    label: 'Cuckoo Clock',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 72,
    h: 104,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 72 104">
        {/* peaked roof house (main color) */}
        <path d="M36 6 L62 30 L62 70 Q62 74 58 74 L14 74 Q10 74 10 70 L10 30 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" strokeLinejoin="round" />
        {/* roof eave trim */}
        <path d="M36 6 L62 30 L10 30 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" strokeLinejoin="round" />
        {/* scalloped eave */}
        <path d="M12 32 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0" fill="none" stroke={dark(p.color)} strokeWidth="1.6" strokeLinecap="round" />
        {/* little bird door */}
        <rect x="28" y="34" width="16" height="11" rx="3" fill={MAT} stroke={MAT_D} strokeWidth="1.2" />
        <circle cx="36" cy="40" r="2.5" fill={SUN} stroke={SUN_D} strokeWidth="0.8" />
        <path d="M38 40 l3 -1 l-3 -1 Z" fill={GOLD_D} />
        {/* clock face */}
        <circle cx="36" cy="58" r="13" fill={MAT} stroke={WOOD_D} strokeWidth="2" />
        <line x1="36" y1="50" x2="36" y2="52" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="36" y1="64" x2="36" y2="66" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="28" y1="58" x2="30" y2="58" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="42" y1="58" x2="44" y2="58" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="36" y1="58" x2="36" y2="51" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="36" y1="58" x2="42" y2="61" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="36" cy="58" r="2" fill={GOLD} stroke={GOLD_D} strokeWidth="0.8" />
        {/* pendulum + weights */}
        <line x1="36" y1="74" x2="36" y2="90" stroke={WOOD_D} strokeWidth="2" strokeLinecap="round" />
        <circle cx="36" cy="93" r="5" fill={GOLD} stroke={GOLD_D} strokeWidth="1.5" />
        <line x1="22" y1="74" x2="22" y2="86" stroke={STRING_D} strokeWidth="1.5" />
        <line x1="50" y1="74" x2="50" y2="86" stroke={STRING_D} strokeWidth="1.5" />
        <ellipse cx="22" cy="90" rx="3.5" ry="5" fill={WOOD} stroke={WOOD_D} strokeWidth="1.2" />
        <ellipse cx="50" cy="90" rx="3.5" ry="5" fill={WOOD} stroke={WOOD_D} strokeWidth="1.2" />
      </svg>
    ),
  },

  // -------------------------------------------------------------- world-map print
  {
    kind: 'art-world-map-b',
    label: 'World Map',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7ec5bd',
    w: 108,
    h: 80,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 108 80">
        {/* frame */}
        <rect x="4" y="6" width="100" height="68" rx="6" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* sea (main color) */}
        <rect x="11" y="13" width="86" height="54" rx="4" fill={p.color} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* friendly blobby continents */}
        <g fill={LEAF} stroke={LEAF_D} strokeWidth="1.4" strokeLinejoin="round">
          <path d="M20 24 Q30 18 38 24 Q44 30 36 36 Q26 40 20 34 Q16 28 20 24 Z" />
          <path d="M46 30 Q56 24 60 32 Q62 42 54 48 Q46 52 44 44 Q42 36 46 30 Z" />
          <path d="M70 20 Q82 18 86 26 Q88 34 80 36 Q70 36 68 28 Q67 22 70 20 Z" />
          <path d="M74 44 Q84 42 86 50 Q84 58 76 58 Q70 54 74 44 Z" />
        </g>
        {/* dotted travel route + a star pin */}
        <path d="M30 30 Q50 50 80 28" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.8" strokeDasharray="2 4" strokeLinecap="round" />
        <polygon points={starPts(80, 26, 5)} fill={SUN} stroke={SUN_D} strokeWidth="1" strokeLinejoin="round" />
        {/* compass rose */}
        <circle cx="24" cy="56" r="6" fill={MAT} stroke={MAT_D} strokeWidth="1.2" />
        <polygon points="24,50 26,56 24,62 22,56" fill="#e8806b" stroke={shade('#e8806b', 0.78)} strokeWidth="0.8" />
      </svg>
    ),
  },

  // --------------------------------------------------------------- floral wreath
  {
    kind: 'art-floral-wreath-b',
    label: 'Floral Wreath',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 84,
    h: 88,
    render: (p) => {
      const flower = (cx: number, cy: number, r: number, fill: string, key: number) => (
        <g key={key}>
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (Math.PI * 2 * i) / 5 - Math.PI / 2
            return <circle key={i} cx={(cx + Math.cos(a) * r).toFixed(1)} cy={(cy + Math.sin(a) * r).toFixed(1)} r={r * 0.62} fill={fill} stroke={dark(fill)} strokeWidth="1" />
          })}
          <circle cx={cx} cy={cy} r={r * 0.6} fill={SUN} stroke={SUN_D} strokeWidth="1" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 88">
          {/* hang loop */}
          <path d="M42 4 q-5 -2 -5 3 q0 4 5 5 q5 -1 5 -5 q0 -5 -5 -3 Z" fill="none" stroke={STRING_D} strokeWidth="2" />
          {/* leafy ring base */}
          <circle cx="42" cy="50" r="30" fill="none" stroke={LEAF} strokeWidth="11" />
          <circle cx="42" cy="50" r="30" fill="none" stroke={LEAF_D} strokeWidth="2.5" strokeDasharray="3 7" strokeLinecap="round" />
          {/* leaf sprigs poking out */}
          <g fill={LEAF} stroke={LEAF_D} strokeWidth="1">
            <ellipse cx="42" cy="16" rx="3" ry="6" />
            <ellipse cx="74" cy="44" rx="6" ry="3" />
            <ellipse cx="12" cy="58" rx="6" ry="3" />
            <ellipse cx="50" cy="82" rx="3" ry="6" />
          </g>
          {/* blossoms (main color leads the cluster) */}
          {flower(42, 22, 8, p.color, 0)}
          {flower(66, 42, 7, '#f7c8a0', 1)}
          {flower(22, 64, 7, p.color, 2)}
          {flower(60, 70, 6, '#cbb6e6', 3)}
          {/* tied ribbon at the bottom */}
          <path d="M42 78 q-8 8 -12 4 q4 -6 10 -8 Z" fill={PETAL} stroke={PETAL_D} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M42 78 q8 8 12 4 q-4 -6 -10 -8 Z" fill={PETAL} stroke={PETAL_D} strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="42" cy="78" r="2.5" fill={PETAL_D} />
        </svg>
      )
    },
  },

  // --------------------------------------------------------- neon-style heart sign
  {
    kind: 'art-neon-heart-b',
    label: 'Neon Heart',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7779b',
    w: 84,
    h: 80,
    render: (p) => {
      const heart = 'M42 70 C10 47 12 18 30 18 C39 18 42 27 42 31 C42 27 45 18 54 18 C72 18 74 47 42 70 Z'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 80">
          {/* dark backboard for glow contrast */}
          <rect x="6" y="6" width="72" height="68" rx="12" fill="#3a2e44" stroke="#2c2235" strokeWidth="2" />
          {/* soft glow halos (layered, no gradients) */}
          <path d={heart} fill="none" stroke={p.color} strokeOpacity="0.18" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <path d={heart} fill="none" stroke={p.color} strokeOpacity="0.30" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          {/* bright neon tube */}
          <path d={heart} fill="none" stroke={p.color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* hot white core */}
          <path d={heart} fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* sparkle accents */}
          <path d="M18 14 v6 M15 17 h6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.8" />
          <path d="M66 60 v5 M63.5 62.5 h5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      )
    },
  },

  // ----------------------------------------------------------- star cluster decals
  {
    kind: 'art-star-cluster-b',
    label: 'Star Cluster',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 92,
    h: 84,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 92 84">
        {/* dotted constellation lines */}
        <path d="M26 26 L52 16 L70 34 L58 56 L30 52 Z" fill="none" stroke={dark(p.color)} strokeOpacity="0.4" strokeWidth="1.6" strokeDasharray="2 5" strokeLinecap="round" strokeLinejoin="round" />
        {/* big star (main color) */}
        <polygon points={starPts(26, 26, 16)} fill={p.color} stroke={dark(p.color)} strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="22" cy="22" r="2.5" fill="#fff" fillOpacity="0.7" />
        {/* supporting stars */}
        <polygon points={starPts(52, 16, 9)} fill="#f0b429" stroke={GOLD_D} strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points={starPts(70, 34, 11)} fill={p.color} stroke={dark(p.color)} strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points={starPts(58, 56, 8)} fill="#f0b429" stroke={GOLD_D} strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points={starPts(30, 52, 7)} fill={p.color} stroke={dark(p.color)} strokeWidth="1.4" strokeLinejoin="round" />
        {/* twinkle plusses */}
        <path d="M80 14 v8 M76 18 h8" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M14 64 v6 M11 67 h6" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
        <circle cx="78" cy="62" r="2.5" fill={SUN} />
      </svg>
    ),
  },

  // ----------------------------------------------------------- washi-tape frame
  {
    kind: 'art-washi-frame-b',
    label: 'Washi Frame',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#f7d9e3',
    w: 72,
    h: 84,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 72 84">
        {/* the photo / paper (main color) */}
        <rect x="12" y="12" width="48" height="60" rx="3" fill={p.color} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* a doodle scene printed on it */}
        <circle cx="46" cy="28" r="6" fill={SUN} stroke={SUN_D} strokeWidth="1.2" />
        <path d="M16 56 Q26 46 34 54 Q42 60 56 50 L56 66 L16 66 Z" fill={LEAF} stroke={LEAF_D} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M22 34 q-4 5 0 7 q4 -2 0 -7 Z" fill={SKY} stroke="#9fcfe0" strokeWidth="1" strokeLinejoin="round" />
        {/* washi tape corners (fixed cheerful patterns) */}
        <g>
          <rect x="2" y="4" width="22" height="11" rx="1.5" fill="#7ec5bd" fillOpacity="0.85" transform="rotate(-18 13 9)" />
          <g transform="rotate(-18 13 9)"><line x1="4" y1="10" x2="22" y2="10" stroke="#fff" strokeWidth="1.4" strokeOpacity="0.7" strokeDasharray="2 3" /></g>
        </g>
        <g>
          <rect x="48" y="4" width="22" height="11" rx="1.5" fill="#f0b429" fillOpacity="0.85" transform="rotate(16 59 9)" />
          <g transform="rotate(16 59 9)"><circle cx="52" cy="10" r="1.4" fill="#fff" fillOpacity="0.8" /><circle cx="59" cy="10" r="1.4" fill="#fff" fillOpacity="0.8" /><circle cx="66" cy="10" r="1.4" fill="#fff" fillOpacity="0.8" /></g>
        </g>
        <g>
          <rect x="2" y="68" width="22" height="11" rx="1.5" fill="#e7a6c4" fillOpacity="0.85" transform="rotate(15 13 73)" />
          <g transform="rotate(15 13 73)"><path d="M4 73 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0" fill="none" stroke="#fff" strokeWidth="1.3" strokeOpacity="0.7" /></g>
        </g>
        <g>
          <rect x="48" y="68" width="22" height="11" rx="1.5" fill="#86c06a" fillOpacity="0.85" transform="rotate(-15 59 73)" />
          <g transform="rotate(-15 59 73)"><line x1="50" y1="73" x2="68" y2="73" stroke="#fff" strokeWidth="1.4" strokeOpacity="0.7" strokeDasharray="3 2" /></g>
        </g>
      </svg>
    ),
  },

  // --------------------------------------------------------- hanging photos on a line
  {
    kind: 'art-photo-line-b',
    label: 'Photo Line',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 124,
    h: 78,
    render: (p) => {
      const photo = (x: number, dipY: number, scene: 'sun' | 'heart' | 'star', key: number) => (
        <g key={key}>
          {/* clip */}
          <rect x={x + 6} y={dipY - 4} width="6" height="6" rx="1.5" fill={WOOD} stroke={WOOD_D} strokeWidth="1" />
          {/* photo (main color border) */}
          <rect x={x} y={dipY} width="26" height="30" rx="2.5" fill={p.color} stroke={dark(p.color)} strokeWidth="2" />
          <rect x={x + 3} y={dipY + 3} width="20" height="18" rx="1.5" fill={MAT} />
          {scene === 'sun' && <circle cx={x + 13} cy={dipY + 12} r="6" fill={SUN} stroke={SUN_D} strokeWidth="1" />}
          {scene === 'heart' && (
            <path
              d={`M${x + 13} ${dipY + 19} C${x + 5} ${dipY + 13} ${x + 5} ${dipY + 6} ${x + 10} ${dipY + 6} C${x + 12} ${dipY + 6} ${x + 13} ${dipY + 9} ${x + 13} ${dipY + 10} C${x + 13} ${dipY + 9} ${x + 14} ${dipY + 6} ${x + 16} ${dipY + 6} C${x + 21} ${dipY + 6} ${x + 21} ${dipY + 13} ${x + 13} ${dipY + 19} Z`}
              fill={PETAL}
              stroke={PETAL_D}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          )}
          {scene === 'star' && <polygon points={starPts(x + 13, dipY + 12, 6)} fill={SUN} stroke={SUN_D} strokeWidth="1" strokeLinejoin="round" />}
          {/* caption line */}
          <rect x={x + 5} y={dipY + 24} width="16" height="2.5" rx="1.25" fill={MAT_D} />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 124 78">
          {/* the line, gently swagging */}
          <path d="M4 12 Q62 30 120 12" fill="none" stroke={STRING_D} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="4" cy="12" r="3" fill={WOOD_D} />
          <circle cx="120" cy="12" r="3" fill={WOOD_D} />
          {photo(10, 18, 'sun', 0)}
          {photo(49, 24, 'heart', 1)}
          {photo(88, 18, 'star', 2)}
        </svg>
      )
    },
  },

  // --------------------------------------------- letter board / inspirational sign
  {
    kind: 'art-letter-board-b',
    label: 'Letter Board',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#6b8f5e',
    w: 88,
    h: 70,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 88 70">
        {/* wood frame */}
        <rect x="6" y="8" width="76" height="54" rx="6" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
        {/* felt board (main color) */}
        <rect x="13" y="15" width="62" height="40" rx="3" fill={p.color} stroke={dark(p.color)} strokeWidth="1.5" />
        {/* grooved rows */}
        <g stroke={dark(p.color)} strokeWidth="1" strokeOpacity="0.6">
          <line x1="15" y1="25" x2="73" y2="25" />
          <line x1="15" y1="34" x2="73" y2="34" />
          <line x1="15" y1="43" x2="73" y2="43" />
        </g>
        {/* abstract "letter" tiles (cream chips, no real text) */}
        <g fill={MAT} stroke={MAT_D} strokeWidth="0.8">
          <rect x="18" y="18" width="7" height="6" rx="1" />
          <rect x="27" y="18" width="7" height="6" rx="1" />
          <rect x="36" y="18" width="7" height="6" rx="1" />
          <rect x="45" y="18" width="7" height="6" rx="1" />
          <rect x="22" y="27" width="7" height="6" rx="1" />
          <rect x="31" y="27" width="7" height="6" rx="1" />
          <rect x="40" y="27" width="7" height="6" rx="1" />
          <rect x="49" y="27" width="7" height="6" rx="1" />
          <rect x="58" y="27" width="7" height="6" rx="1" />
        </g>
        {/* a little heart chip for charm */}
        <path d="M64 21 C61 18.5 61 16 63 16 C64 16 64.5 17 64.5 17.5 C64.5 17 65 16 66 16 C68 16 68 18.5 64 21 Z" fill={PETAL} stroke={PETAL_D} strokeWidth="0.8" strokeLinejoin="round" />
      </svg>
    ),
  },

  // ----------------------------------------------------- dreamcatcher hanging
  {
    kind: 'art-dreamcatcher-b',
    label: 'Dreamcatcher',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 72,
    h: 110,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 72 110">
        {/* hang loop */}
        <path d="M36 4 q-5 -2 -5 3 q0 4 5 5 q5 -1 5 -5 q0 -5 -5 -3 Z" fill="none" stroke={STRING_D} strokeWidth="2" />
        {/* hoop (main color) */}
        <circle cx="36" cy="40" r="28" fill="none" stroke={p.color} strokeWidth="6" />
        <circle cx="36" cy="40" r="28" fill="none" stroke={dark(p.color)} strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
        {/* inner web */}
        <g stroke={lite(p.color)} strokeWidth="1.4" fill="none" strokeOpacity="0.9">
          <polygon points={starPts(36, 40, 20, 0.5)} />
          <polygon points={starPts(36, 40, 13, 0.5)} />
          <circle cx="36" cy="40" r="6" />
        </g>
        {/* center bead */}
        <circle cx="36" cy="40" r="3" fill={GOLD} stroke={GOLD_D} strokeWidth="1" />
        {/* feather strands */}
        <g stroke={p.color} strokeWidth="2" strokeLinecap="round">
          <line x1="24" y1="66" x2="22" y2="96" />
          <line x1="36" y1="68" x2="36" y2="102" />
          <line x1="48" y1="66" x2="50" y2="96" />
        </g>
        {/* beads on strands */}
        <circle cx="23" cy="78" r="2.5" fill={SUN} stroke={SUN_D} strokeWidth="0.8" />
        <circle cx="36" cy="82" r="2.5" fill={PETAL} stroke={PETAL_D} strokeWidth="0.8" />
        <circle cx="49" cy="78" r="2.5" fill={SUN} stroke={SUN_D} strokeWidth="0.8" />
        {/* feathers */}
        {[
          [22, 96],
          [36, 102],
          [50, 96],
        ].map(([fx, fy], i) => (
          <g key={i}>
            <ellipse cx={fx} cy={fy} rx="4" ry="9" fill={PETAL} stroke={PETAL_D} strokeWidth="1" />
            <line x1={fx} y1={fy - 8} x2={fx} y2={fy + 8} stroke={PETAL_D} strokeWidth="1" />
          </g>
        ))}
      </svg>
    ),
  },

  // ------------------------------------------------------- monogram plate sign
  {
    kind: 'art-monogram-plate-b',
    label: 'Monogram Plate',
    category: 'wallart',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7ec5bd',
    w: 74,
    h: 80,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 74 80">
        {/* ribbon hanger */}
        <path d="M37 6 L26 18 M37 6 L48 18" stroke={PETAL} strokeWidth="3" strokeLinecap="round" />
        <circle cx="37" cy="6" r="3" fill={GOLD} stroke={GOLD_D} strokeWidth="1" />
        {/* scalloped round plate (main color) */}
        <g fill={p.color} stroke={dark(p.color)} strokeWidth="2">
          <circle cx="37" cy="46" r="28" />
        </g>
        {/* scallop edge dots */}
        <g fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="1">
          {Array.from({ length: 16 }, (_, i) => {
            const a = (Math.PI * 2 * i) / 16
            return <circle key={i} cx={(37 + Math.cos(a) * 28).toFixed(1)} cy={(46 + Math.sin(a) * 28).toFixed(1)} r="3.4" />
          })}
        </g>
        {/* inner cream medallion */}
        <circle cx="37" cy="46" r="20" fill={MAT} stroke={MAT_D} strokeWidth="1.5" />
        {/* floral monogram motif (abstract bloom, no letters) */}
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (Math.PI * 2 * i) / 6 - Math.PI / 2
            return (
              <ellipse
                key={i}
                cx={(37 + Math.cos(a) * 8).toFixed(1)}
                cy={(46 + Math.sin(a) * 8).toFixed(1)}
                rx="5"
                ry="3.4"
                fill={PETAL}
                stroke={PETAL_D}
                strokeWidth="1"
                transform={`rotate(${(a * 180) / Math.PI + 90} ${(37 + Math.cos(a) * 8).toFixed(1)} ${(46 + Math.sin(a) * 8).toFixed(1)})`}
              />
            )
          })}
          <circle cx="37" cy="46" r="4.5" fill={SUN} stroke={SUN_D} strokeWidth="1" />
        </g>
      </svg>
    ),
  },
]
