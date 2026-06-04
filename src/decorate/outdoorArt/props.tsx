import type { OutdoorSticker } from '@/decorate/outdoorKit'

const OUTLINE = '#3a2e1f'

export const PROPS_OUT: OutdoorSticker[] = [
  {
    kind: 'prp-campfire',
    label: 'Campfire',
    category: 'props',
    recolorable: false,
    base: 40,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* ring of stones */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <ellipse cx="22" cy="90" rx="9" ry="6" fill="#a99a86" />
          <ellipse cx="40" cy="93" rx="9" ry="6" fill="#bfb09a" />
          <ellipse cx="60" cy="93" rx="9" ry="6" fill="#a99a86" />
          <ellipse cx="78" cy="90" rx="9" ry="6" fill="#bfb09a" />
        </g>
        {/* crossed logs */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <rect x="24" y="76" width="52" height="9" rx="4" fill="#8a5a32" transform="rotate(-12 50 80)" />
          <rect x="24" y="76" width="52" height="9" rx="4" fill="#a06a3c" transform="rotate(12 50 80)" />
        </g>
        {/* flames */}
        <path d="M50 30 Q66 50 60 70 Q50 78 40 70 Q34 52 50 30 Z" fill="#e0892f" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M50 42 Q60 56 54 68 Q50 73 44 68 Q40 56 50 42 Z" fill="#f0b429" />
        <path d="M50 54 Q56 62 51 69 Q47 71 45 67 Q44 60 50 54 Z" fill="#f5d76e" />
      </svg>
    ),
  },
  {
    kind: 'prp-tent',
    label: 'Tent',
    category: 'props',
    recolorable: true,
    defaultColor: '#e0892f',
    base: 56,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* back triangle */}
        <path d="M50 24 L86 90 L14 90 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* shaded right slope */}
        <path d="M50 24 L86 90 L50 90 Z" fill="#00000022" />
        {/* door flaps */}
        <path d="M50 32 L66 90 L50 90 Z" fill="#fbf3e2" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M50 32 L34 90 L50 90 Z" fill="#f3e6cd" stroke={OUTLINE} strokeWidth="1.5" />
        {/* pennant */}
        <line x1="50" y1="24" x2="50" y2="12" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M50 13 L62 17 L50 21 Z" fill="#d64550" stroke={OUTLINE} strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'prp-haybale',
    label: 'Hay Bale',
    category: 'props',
    recolorable: false,
    base: 46,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="16" y="56" width="68" height="38" rx="14" fill="#f0c64b" stroke={OUTLINE} strokeWidth="1.5" />
        {/* straw strands */}
        <g stroke="#d6a52f" strokeWidth="1.5">
          <line x1="24" y1="64" x2="44" y2="64" />
          <line x1="56" y1="64" x2="76" y2="64" />
          <line x1="24" y1="78" x2="44" y2="78" />
          <line x1="56" y1="78" x2="76" y2="78" />
        </g>
        {/* binding ropes */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <line x1="38" y1="56" x2="38" y2="94" />
          <line x1="62" y1="56" x2="62" y2="94" />
        </g>
      </svg>
    ),
  },
  {
    kind: 'prp-basket',
    label: 'Woven Basket',
    category: 'props',
    recolorable: true,
    defaultColor: '#c4863c',
    base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* handle */}
        <path d="M28 58 Q50 22 72 58" fill="none" stroke="#8a5a2c" strokeWidth="5" strokeLinecap="round" />
        {/* basket body */}
        <path d="M24 56 L76 56 L70 92 Q50 98 30 92 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* weave lines */}
        <g stroke="#8a5a2c" strokeWidth="1.5">
          <line x1="27" y1="66" x2="73" y2="66" />
          <line x1="29" y1="78" x2="71" y2="78" />
          <line x1="40" y1="56" x2="38" y2="93" />
          <line x1="60" y1="56" x2="62" y2="93" />
        </g>
        {/* rim */}
        <rect x="22" y="52" width="56" height="8" rx="4" fill="#a06a30" stroke={OUTLINE} strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'prp-bucket',
    label: 'Wooden Bucket',
    category: 'props',
    recolorable: true,
    defaultColor: '#9b6f44',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* handle */}
        <path d="M30 56 Q50 38 70 56" fill="none" stroke="#5a4a3a" strokeWidth="3" strokeLinecap="round" />
        {/* body, tapered */}
        <path d="M28 56 L72 56 L66 92 L34 92 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* stave seams */}
        <g stroke="#6e4f30" strokeWidth="1.5">
          <line x1="42" y1="58" x2="40" y2="90" />
          <line x1="50" y1="58" x2="50" y2="90" />
          <line x1="58" y1="58" x2="60" y2="90" />
        </g>
        {/* metal bands */}
        <rect x="27" y="56" width="46" height="6" rx="2" fill="#9aa2ad" stroke={OUTLINE} strokeWidth="1.5" />
        <rect x="32" y="82" width="36" height="6" rx="2" fill="#9aa2ad" stroke={OUTLINE} strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'prp-crate',
    label: 'Crate',
    category: 'props',
    recolorable: true,
    defaultColor: '#c79a5c',
    base: 40,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="22" y="56" width="56" height="38" rx="4" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* plank slats */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <line x1="22" y1="68" x2="78" y2="68" />
          <line x1="22" y1="82" x2="78" y2="82" />
        </g>
        {/* corner posts */}
        <g fill="#a67a40" stroke={OUTLINE} strokeWidth="1.5">
          <rect x="22" y="56" width="8" height="38" rx="2" />
          <rect x="70" y="56" width="8" height="38" rx="2" />
        </g>
        {/* diagonal brace */}
        <line x1="32" y1="90" x2="68" y2="60" stroke="#8a6634" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'prp-barrel',
    label: 'Barrel',
    category: 'props',
    recolorable: true,
    defaultColor: '#a06a3c',
    base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* bulging body */}
        <path
          d="M34 50 Q24 70 34 92 L66 92 Q76 70 66 50 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
        />
        <ellipse cx="50" cy="50" rx="16" ry="5" fill="#7d5230" stroke={OUTLINE} strokeWidth="1.5" />
        {/* stave seams */}
        <g stroke="#7d5230" strokeWidth="1.5">
          <line x1="50" y1="52" x2="50" y2="90" />
          <line x1="40" y1="53" x2="37" y2="89" />
          <line x1="60" y1="53" x2="63" y2="89" />
        </g>
        {/* hoops */}
        <g fill="none" stroke="#8a8f99" strokeWidth="3">
          <path d="M30 64 Q50 70 70 64" />
          <path d="M29 80 Q50 86 71 80" />
        </g>
      </svg>
    ),
  },
  {
    kind: 'prp-ladder',
    label: 'Ladder',
    category: 'props',
    recolorable: true,
    defaultColor: '#b07d3e',
    base: 44,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* rails, leaning slightly */}
        <g fill={color} stroke={OUTLINE} strokeWidth="1.5">
          <rect x="34" y="14" width="8" height="80" rx="4" />
          <rect x="58" y="14" width="8" height="80" rx="4" />
        </g>
        {/* rungs */}
        <g fill="#8a5e2c" stroke={OUTLINE} strokeWidth="1.5">
          <rect x="36" y="28" width="28" height="6" rx="2" />
          <rect x="36" y="44" width="28" height="6" rx="2" />
          <rect x="36" y="60" width="28" height="6" rx="2" />
          <rect x="36" y="76" width="28" height="6" rx="2" />
        </g>
      </svg>
    ),
  },
  {
    kind: 'prp-birdbath',
    label: 'Bird Bath',
    category: 'props',
    recolorable: false,
    base: 42,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* base */}
        <path d="M38 90 L62 90 L58 78 L42 78 Z" fill="#bcae9a" stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="50" cy="92" rx="18" ry="5" fill="#a99a86" stroke={OUTLINE} strokeWidth="1.5" />
        {/* pillar */}
        <rect x="44" y="52" width="12" height="30" rx="4" fill="#cabda9" stroke={OUTLINE} strokeWidth="1.5" />
        {/* bowl */}
        <path d="M26 48 Q50 64 74 48 L70 40 Q50 46 30 40 Z" fill="#d6cab5" stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="50" cy="42" rx="22" ry="7" fill="#9bd3e0" stroke={OUTLINE} strokeWidth="1.5" />
        {/* water sparkle */}
        <path d="M40 41 Q46 39 52 41" fill="none" stroke="#fff" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'prp-scarecrow',
    label: 'Scarecrow',
    category: 'props',
    recolorable: true,
    defaultColor: '#d64550',
    base: 50,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* post */}
        <rect x="46" y="40" width="8" height="54" rx="3" fill="#8a5e2c" stroke={OUTLINE} strokeWidth="1.5" />
        {/* arms */}
        <rect x="20" y="50" width="60" height="7" rx="3" fill="#8a5e2c" stroke={OUTLINE} strokeWidth="1.5" />
        {/* straw at hands */}
        <g stroke="#e0a52f" strokeWidth="1.5">
          <line x1="20" y1="53" x2="12" y2="48" />
          <line x1="20" y1="53" x2="13" y2="58" />
          <line x1="80" y1="53" x2="88" y2="48" />
          <line x1="80" y1="53" x2="87" y2="58" />
        </g>
        {/* shirt body */}
        <path d="M34 50 L66 50 L62 80 L38 80 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* patch */}
        <rect x="44" y="64" width="10" height="9" rx="1" fill="#6fbf5a" stroke={OUTLINE} strokeWidth="1.2" />
        {/* head */}
        <circle cx="50" cy="32" r="13" fill="#e8c878" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="45" cy="31" r="2" fill={OUTLINE} />
        <circle cx="55" cy="31" r="2" fill={OUTLINE} />
        <path d="M45 38 Q50 41 55 38" fill="none" stroke={OUTLINE} strokeWidth="1.5" />
        {/* hat */}
        <path d="M32 22 Q50 24 68 22 L62 18 Q50 12 38 18 Z" fill="#c79a5c" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M40 18 Q50 8 60 18 Z" fill="#b07d3e" stroke={OUTLINE} strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'prp-gnome',
    label: 'Garden Gnome',
    category: 'props',
    recolorable: true,
    defaultColor: '#3a7ca5',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* boots */}
        <g fill="#5a4a3a" stroke={OUTLINE} strokeWidth="1.5">
          <ellipse cx="42" cy="92" rx="8" ry="5" />
          <ellipse cx="58" cy="92" rx="8" ry="5" />
        </g>
        {/* tunic */}
        <path d="M34 62 Q50 56 66 62 L62 90 L38 90 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <rect x="46" y="62" width="8" height="28" fill="#00000018" />
        {/* face */}
        <circle cx="50" cy="50" r="13" fill="#f1c9a5" stroke={OUTLINE} strokeWidth="1.5" />
        {/* beard */}
        <path d="M37 50 Q50 74 63 50 Q56 62 50 62 Q44 62 37 50 Z" fill="#f3ece2" stroke={OUTLINE} strokeWidth="1.5" />
        {/* nose + eyes */}
        <circle cx="50" cy="52" r="3.5" fill="#e8a98a" />
        <circle cx="44" cy="47" r="1.8" fill={OUTLINE} />
        <circle cx="56" cy="47" r="1.8" fill={OUTLINE} />
        {/* pointed hat */}
        <path d="M34 44 Q50 8 66 44 Q50 38 34 44 Z" fill="#d64550" stroke={OUTLINE} strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'prp-books-blanket',
    label: 'Books On A Blanket',
    category: 'props',
    recolorable: true,
    defaultColor: '#9b6fb0',
    base: 46,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* picnic blanket */}
        <ellipse cx="50" cy="86" rx="44" ry="11" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <g stroke="#ffffff66" strokeWidth="1.5">
          <line x1="20" y1="82" x2="26" y2="91" />
          <line x1="40" y1="79" x2="46" y2="92" />
          <line x1="60" y1="79" x2="66" y2="92" />
          <line x1="80" y1="82" x2="74" y2="91" />
        </g>
        {/* stacked books */}
        <rect x="30" y="66" width="44" height="9" rx="2" fill="#d64550" stroke={OUTLINE} strokeWidth="1.5" />
        <rect x="33" y="58" width="40" height="9" rx="2" fill="#3a7ca5" stroke={OUTLINE} strokeWidth="1.5" />
        <rect x="36" y="50" width="34" height="9" rx="2" fill="#e0892f" stroke={OUTLINE} strokeWidth="1.5" />
        {/* top open book */}
        <path d="M34 48 L52 44 L52 50 L34 53 Z" fill="#fbf3e2" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M70 48 L52 44 L52 50 L70 53 Z" fill="#fff8ea" stroke={OUTLINE} strokeWidth="1.5" />
        <line x1="52" y1="44" x2="52" y2="50" stroke={OUTLINE} strokeWidth="1.5" />
      </svg>
    ),
  },
]
