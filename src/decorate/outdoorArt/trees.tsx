import type { OutdoorSticker } from '@/decorate/outdoorKit'

const OUT = '#3a2e1f'

export const TREES_OUT: OutdoorSticker[] = [
  // Big round storybook oak — recolor the leafy crown.
  {
    kind: 'tr-oak',
    label: 'Oak Tree',
    category: 'trees',
    recolorable: true,
    defaultColor: '#4d8c4a',
    base: 60,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="44" y="58" width="12" height="38" rx="5" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
        <path d="M50 70 Q44 64 40 60" stroke="#7d5a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M50 66 Q56 60 60 56" stroke="#7d5a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="32" cy="42" r="18" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="68" cy="42" r="18" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="50" cy="28" r="22" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="44" cy="34" r="7" fill="#ffffff" opacity="0.18" />
      </svg>
    ),
  },

  // Slender white birch — fixed colors so the bark reads.
  {
    kind: 'tr-birch',
    label: 'Birch Tree',
    category: 'trees',
    recolorable: false,
    base: 54,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="45" y="40" width="10" height="56" rx="4" fill="#f3ead8" stroke={OUT} strokeWidth="1.5" />
        <rect x="45" y="52" width="10" height="3" fill="#3a3a3a" opacity="0.7" />
        <rect x="45" y="64" width="10" height="3" fill="#3a3a3a" opacity="0.7" />
        <rect x="45" y="78" width="10" height="3" fill="#3a3a3a" opacity="0.7" />
        <ellipse cx="40" cy="30" rx="16" ry="18" fill="#6fbf5a" stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="62" cy="34" rx="14" ry="16" fill="#4d8c4a" stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="52" cy="20" rx="15" ry="16" fill="#6fbf5a" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },

  // Weeping willow — drooping fronds.
  {
    kind: 'tr-willow',
    label: 'Willow Tree',
    category: 'trees',
    recolorable: true,
    defaultColor: '#a7d98a',
    base: 60,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="46" y="50" width="8" height="46" rx="4" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
        <path d="M50 48 Q22 36 18 58 Q26 70 30 86" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M50 44 Q40 30 50 24 Q60 30 50 44 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M50 48 Q78 36 82 58 Q74 70 70 86" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M50 46 Q34 40 36 64 Q44 76 46 88" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M50 46 Q66 40 64 64 Q56 76 54 88" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="42" y1="60" x2="42" y2="82" stroke={OUT} strokeWidth="1" opacity="0.4" />
        <line x1="58" y1="60" x2="58" y2="82" stroke={OUT} strokeWidth="1" opacity="0.4" />
      </svg>
    ),
  },

  // Apple tree with red apples.
  {
    kind: 'tr-apple',
    label: 'Apple Tree',
    category: 'trees',
    recolorable: false,
    base: 56,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="45" y="56" width="10" height="40" rx="4" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
        <circle cx="34" cy="40" r="17" fill="#4d8c4a" stroke={OUT} strokeWidth="1.5" />
        <circle cx="66" cy="40" r="17" fill="#4d8c4a" stroke={OUT} strokeWidth="1.5" />
        <circle cx="50" cy="30" r="20" fill="#6fbf5a" stroke={OUT} strokeWidth="1.5" />
        <circle cx="38" cy="38" r="4.5" fill="#d64550" stroke={OUT} strokeWidth="1" />
        <circle cx="58" cy="34" r="4.5" fill="#d64550" stroke={OUT} strokeWidth="1" />
        <circle cx="50" cy="48" r="4.5" fill="#d64550" stroke={OUT} strokeWidth="1" />
        <circle cx="66" cy="46" r="4.5" fill="#d64550" stroke={OUT} strokeWidth="1" />
      </svg>
    ),
  },

  // Round topiary on a slim trunk.
  {
    kind: 'tr-topiary',
    label: 'Topiary Ball',
    category: 'trees',
    recolorable: true,
    defaultColor: '#2f7d5b',
    base: 46,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M40 92 Q50 84 60 92 Z" fill="#c4a06d" stroke={OUT} strokeWidth="1.5" />
        <rect x="36" y="78" width="28" height="14" rx="3" fill="#e0892f" stroke={OUT} strokeWidth="1.5" />
        <rect x="46" y="60" width="8" height="22" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
        <circle cx="50" cy="40" r="26" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M30 42 Q50 30 70 42" stroke="#ffffff" strokeWidth="2" fill="none" opacity="0.25" strokeLinecap="round" />
        <path d="M32 52 Q50 42 68 52" stroke="#ffffff" strokeWidth="2" fill="none" opacity="0.2" strokeLinecap="round" />
      </svg>
    ),
  },

  // Berry bush with little berries.
  {
    kind: 'tr-berrybush',
    label: 'Berry Bush',
    category: 'trees',
    recolorable: true,
    defaultColor: '#4d8c4a',
    base: 44,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <circle cx="30" cy="66" r="18" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="70" cy="66" r="18" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="50" cy="54" r="22" fill={color} stroke={OUT} strokeWidth="1.5" />
        <rect x="14" y="78" width="72" height="14" rx="6" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="38" cy="52" r="3.2" fill="#9b6fb0" stroke={OUT} strokeWidth="0.8" />
        <circle cx="56" cy="48" r="3.2" fill="#9b6fb0" stroke={OUT} strokeWidth="0.8" />
        <circle cx="48" cy="62" r="3.2" fill="#9b6fb0" stroke={OUT} strokeWidth="0.8" />
        <circle cx="66" cy="64" r="3.2" fill="#9b6fb0" stroke={OUT} strokeWidth="0.8" />
        <circle cx="28" cy="68" r="3.2" fill="#9b6fb0" stroke={OUT} strokeWidth="0.8" />
      </svg>
    ),
  },

  // Tall trimmed hedge.
  {
    kind: 'tr-hedge',
    label: 'Tall Hedge',
    category: 'trees',
    recolorable: true,
    defaultColor: '#2f7d5b',
    base: 56,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="20" y="34" width="60" height="62" rx="12" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M22 40 Q30 30 40 38 Q50 28 60 38 Q70 30 78 40" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M30 50 Q50 44 70 50" stroke="#ffffff" strokeWidth="2" fill="none" opacity="0.2" strokeLinecap="round" />
        <path d="M30 66 Q50 60 70 66" stroke="#ffffff" strokeWidth="2" fill="none" opacity="0.18" strokeLinecap="round" />
        <path d="M30 82 Q50 76 70 82" stroke="#ffffff" strokeWidth="2" fill="none" opacity="0.16" strokeLinecap="round" />
      </svg>
    ),
  },

  // Tree stump with rings.
  {
    kind: 'tr-stump',
    label: 'Tree Stump',
    category: 'trees',
    recolorable: false,
    base: 38,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="30" y="50" width="40" height="42" rx="8" fill="#9b6f43" stroke={OUT} strokeWidth="1.5" />
        <path d="M30 64 Q30 72 40 76" stroke="#7d5a3a" strokeWidth="2" fill="none" opacity="0.6" />
        <path d="M70 64 Q70 76 58 80" stroke="#7d5a3a" strokeWidth="2" fill="none" opacity="0.6" />
        <ellipse cx="50" cy="50" rx="20" ry="9" fill="#c4a06d" stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="50" cy="50" rx="12" ry="5" fill="none" stroke="#7d5a3a" strokeWidth="1.2" />
        <ellipse cx="50" cy="50" rx="5" ry="2.2" fill="none" stroke="#7d5a3a" strokeWidth="1.2" />
      </svg>
    ),
  },

  // Fallen mossy log.
  {
    kind: 'tr-log',
    label: 'Fallen Log',
    category: 'trees',
    recolorable: false,
    base: 50,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="12" y="66" width="76" height="24" rx="12" fill="#9b6f43" stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="84" cy="78" rx="9" ry="12" fill="#c4a06d" stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="84" cy="78" rx="4.5" ry="6" fill="none" stroke="#7d5a3a" strokeWidth="1.2" />
        <path d="M16 70 Q40 62 64 70" stroke="#6fbf5a" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="28" cy="66" r="3.5" fill="#6fbf5a" stroke={OUT} strokeWidth="0.8" />
        <circle cx="46" cy="64" r="4" fill="#4d8c4a" stroke={OUT} strokeWidth="0.8" />
        <circle cx="60" cy="66" r="3" fill="#6fbf5a" stroke={OUT} strokeWidth="0.8" />
      </svg>
    ),
  },

  // Potted shrub in a terracotta pot.
  {
    kind: 'tr-pottedshrub',
    label: 'Potted Shrub',
    category: 'trees',
    recolorable: true,
    defaultColor: '#6fbf5a',
    base: 40,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <circle cx="34" cy="44" r="15" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="66" cy="44" r="15" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="50" cy="32" r="18" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M34 72 L66 72 L60 94 L40 94 Z" fill="#e0892f" stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="30" y="64" width="40" height="10" rx="3" fill="#f0b429" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },

  // Leafy fern with fronds.
  {
    kind: 'tr-fern',
    label: 'Fern',
    category: 'trees',
    recolorable: true,
    defaultColor: '#4d8c4a',
    base: 38,
    render: (color, s) => {
      const frond = (x: number, tip: number, rot: number) => (
        <g transform={`rotate(${rot} ${x} 92)`}>
          <path d={`M${x} 92 Q${x - 4} ${tip + 20} ${x} ${tip}`} stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={`M${x} 78 Q${x - 10} 74 ${x - 13} 78 M${x} 78 Q${x + 10} 74 ${x + 13} 78`} stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d={`M${x} 66 Q${x - 8} 62 ${x - 11} 66 M${x} 66 Q${x + 8} 62 ${x + 11} 66`} stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d={`M${x} ${tip + 8} Q${x - 6} ${tip + 5} ${x - 8} ${tip + 9} M${x} ${tip + 8} Q${x + 6} ${tip + 5} ${x + 8} ${tip + 9}`} stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      )
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          {frond(50, 50, -26)}
          {frond(50, 48, 0)}
          {frond(50, 50, 26)}
          <ellipse cx="50" cy="93" rx="10" ry="4" fill="#7d5a3a" stroke={OUT} strokeWidth="1.2" />
        </svg>
      )
    },
  },

  // Cattail reeds by the water.
  {
    kind: 'tr-cattail',
    label: 'Cattail Reeds',
    category: 'trees',
    recolorable: false,
    base: 36,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M30 94 Q26 60 24 36" stroke="#4d8c4a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M70 94 Q74 56 78 30" stroke="#4d8c4a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M50 94 Q50 56 50 28" stroke="#6fbf5a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M42 94 Q40 66 38 48" stroke="#6fbf5a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M60 94 Q62 64 64 46" stroke="#4d8c4a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <rect x="46" y="22" width="8" height="22" rx="4" fill="#7d5a3a" stroke={OUT} strokeWidth="1.2" />
        <rect x="20" y="30" width="8" height="20" rx="4" fill="#9b6f43" stroke={OUT} strokeWidth="1.2" />
        <rect x="74" y="24" width="8" height="20" rx="4" fill="#7d5a3a" stroke={OUT} strokeWidth="1.2" />
        <line x1="50" y1="18" x2="50" y2="24" stroke="#6fbf5a" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="24" y1="26" x2="24" y2="32" stroke="#6fbf5a" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="78" y1="20" x2="78" y2="26" stroke="#6fbf5a" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
]
