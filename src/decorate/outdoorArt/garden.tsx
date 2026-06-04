import type { OutdoorSticker } from '@/decorate/outdoorKit'

const OUTLINE = '#3a2e1f'

export const GARDEN_OUT: OutdoorSticker[] = [
  {
    kind: 'grd-veg-row',
    label: 'Veggie Row',
    category: 'garden',
    recolorable: true,
    defaultColor: '#7d5a3a',
    base: 56,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* mounded soil row */}
        <path
          d="M8 92 Q50 70 92 92 L92 96 L8 96 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
        />
        <path d="M16 86 Q24 82 32 86" stroke="#5a4029" strokeWidth="1.5" fill="none" />
        <path d="M68 86 Q76 82 84 86" stroke="#5a4029" strokeWidth="1.5" fill="none" />
        {/* leafy sprouts poking up */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <path d="M24 80 Q20 66 24 60 Q28 66 24 80 Z" fill="#6fbf5a" />
          <path d="M24 80 Q14 72 14 64 Q24 70 24 80 Z" fill="#4d8c4a" />
          <path d="M24 80 Q34 72 34 64 Q24 70 24 80 Z" fill="#4d8c4a" />
        </g>
        <g stroke={OUTLINE} strokeWidth="1.5">
          <path d="M50 78 Q46 62 50 56 Q54 62 50 78 Z" fill="#6fbf5a" />
          <path d="M50 78 Q40 70 40 62 Q50 68 50 78 Z" fill="#4d8c4a" />
          <path d="M50 78 Q60 70 60 62 Q50 68 50 78 Z" fill="#4d8c4a" />
        </g>
        <g stroke={OUTLINE} strokeWidth="1.5">
          <path d="M76 80 Q72 66 76 60 Q80 66 76 80 Z" fill="#6fbf5a" />
          <path d="M76 80 Q66 72 66 64 Q76 70 76 80 Z" fill="#4d8c4a" />
          <path d="M76 80 Q86 72 86 64 Q76 70 76 80 Z" fill="#4d8c4a" />
        </g>
      </svg>
    ),
  },
  {
    kind: 'grd-pumpkin',
    label: 'Pumpkin',
    category: 'garden',
    recolorable: true,
    defaultColor: '#e0892f',
    base: 46,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <ellipse cx="50" cy="68" rx="40" ry="28" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="32" cy="68" rx="16" ry="27" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="68" cy="68" rx="16" ry="27" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="50" cy="68" rx="13" ry="28" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* highlight ribs */}
        <path d="M50 42 Q47 68 50 94" stroke="#c4701f" strokeWidth="1.2" fill="none" opacity="0.5" />
        {/* stem */}
        <path d="M48 42 Q46 30 54 28 Q52 36 56 40 Z" fill="#4d8c4a" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M56 30 Q66 24 70 32" stroke="#4d8c4a" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    kind: 'grd-carrot-soil',
    label: 'Carrot Top',
    category: 'garden',
    recolorable: false,
    base: 34,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* soil mound */}
        <path d="M18 96 Q50 76 82 96 Z" fill="#7d5a3a" stroke={OUTLINE} strokeWidth="1.5" />
        {/* carrot shoulder peeking out */}
        <path
          d="M40 82 Q50 92 60 82 Q56 74 50 72 Q44 74 40 82 Z"
          fill="#e0892f"
          stroke={OUTLINE}
          strokeWidth="1.5"
        />
        <path d="M44 80 H56" stroke="#c4701f" strokeWidth="1.2" />
        {/* leafy green top */}
        <g stroke={OUTLINE} strokeWidth="1.5" fill="#4d8c4a">
          <path d="M50 74 Q44 50 40 36 Q50 50 50 74 Z" />
          <path d="M50 74 Q50 46 50 30 Q56 48 50 74 Z" fill="#6fbf5a" />
          <path d="M50 74 Q56 50 62 38 Q54 52 50 74 Z" />
        </g>
      </svg>
    ),
  },
  {
    kind: 'grd-strawberry-plant',
    label: 'Strawberry Plant',
    category: 'garden',
    recolorable: false,
    base: 38,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* leaf clump */}
        <g stroke={OUTLINE} strokeWidth="1.5" fill="#4d8c4a">
          <path d="M50 60 Q22 50 18 30 Q44 36 50 60 Z" />
          <path d="M50 60 Q78 50 82 30 Q56 36 50 60 Z" />
          <path d="M50 58 Q44 32 50 18 Q58 34 50 58 Z" fill="#6fbf5a" />
        </g>
        {/* two berries hanging */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <path d="M34 70 Q26 72 28 82 Q30 92 38 90 Q46 86 44 76 Q42 70 34 70 Z" fill="#d64550" />
          <path d="M30 66 Q34 62 40 66 Q35 70 30 66 Z" fill="#4d8c4a" />
          <circle cx="33" cy="80" r="1.1" fill="#fff3c4" />
          <circle cx="38" cy="84" r="1.1" fill="#fff3c4" />
          <circle cx="36" cy="76" r="1.1" fill="#fff3c4" />
        </g>
        <g stroke={OUTLINE} strokeWidth="1.5">
          <path d="M62 74 Q54 76 56 86 Q58 96 66 94 Q74 90 72 80 Q70 74 62 74 Z" fill="#d64550" />
          <path d="M58 70 Q62 66 68 70 Q63 74 58 70 Z" fill="#4d8c4a" />
          <circle cx="61" cy="84" r="1.1" fill="#fff3c4" />
          <circle cx="66" cy="88" r="1.1" fill="#fff3c4" />
          <circle cx="64" cy="80" r="1.1" fill="#fff3c4" />
        </g>
      </svg>
    ),
  },
  {
    kind: 'grd-tomato-stake',
    label: 'Tomato Plant',
    category: 'garden',
    recolorable: false,
    base: 44,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* stake */}
        <rect x="62" y="22" width="6" height="72" rx="3" fill="#c4a06d" stroke={OUTLINE} strokeWidth="1.5" />
        {/* main stem + foliage */}
        <path d="M48 94 Q44 60 50 30" stroke="#4d8c4a" strokeWidth="4" fill="none" strokeLinecap="round" />
        <g stroke={OUTLINE} strokeWidth="1.5" fill="#6fbf5a">
          <path d="M50 44 Q30 38 24 46 Q40 52 50 50 Z" />
          <path d="M50 36 Q70 30 78 38 Q60 44 50 42 Z" fill="#4d8c4a" />
          <path d="M48 64 Q28 60 22 70 Q40 72 48 70 Z" />
        </g>
        {/* tomatoes */}
        <g stroke={OUTLINE} strokeWidth="1.5" fill="#d64550">
          <circle cx="38" cy="62" r="8" />
          <circle cx="54" cy="74" r="9" />
          <circle cx="40" cy="80" r="7" />
        </g>
        <circle cx="35" cy="59" r="1.6" fill="#f2a6a0" />
        <circle cx="51" cy="71" r="1.8" fill="#f2a6a0" />
        {/* tie */}
        <path d="M52 56 Q60 54 66 56" stroke="#7d5a3a" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  {
    kind: 'grd-beehive',
    label: 'Beehive',
    category: 'garden',
    recolorable: true,
    defaultColor: '#f0b429',
    base: 42,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* stacked dome layers */}
        <g stroke={OUTLINE} strokeWidth="1.5" fill={color}>
          <rect x="30" y="84" width="40" height="11" rx="5" />
          <rect x="26" y="72" width="48" height="13" rx="6" />
          <rect x="28" y="60" width="44" height="13" rx="6" />
          <rect x="32" y="48" width="36" height="13" rx="6" />
          <path d="M38 50 Q50 32 62 50 Z" />
        </g>
        {/* entrance hole */}
        <ellipse cx="50" cy="86" rx="6" ry="5" fill="#5a4029" stroke={OUTLINE} strokeWidth="1.2" />
        {/* a little bee */}
        <g stroke={OUTLINE} strokeWidth="1.2">
          <ellipse cx="78" cy="40" rx="5" ry="3.6" fill="#f0b429" />
          <path d="M76 37 V43 M80 37 V43" stroke={OUTLINE} strokeWidth="1.2" />
          <ellipse cx="76" cy="35" rx="3.5" ry="2.2" fill="#fff" opacity="0.85" />
        </g>
      </svg>
    ),
  },
  {
    kind: 'grd-watering-can',
    label: 'Watering Can',
    category: 'garden',
    recolorable: true,
    defaultColor: '#5aa6c4',
    base: 42,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* body */}
        <path
          d="M30 56 Q28 90 50 92 Q72 90 70 56 Q50 50 30 56 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
        />
        <rect x="28" y="50" width="44" height="9" rx="4" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* handle */}
        <path d="M40 52 Q50 30 64 52" stroke={OUTLINE} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* spout */}
        <path d="M30 64 L10 50 L8 56 L28 72 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="9" cy="52" rx="5" ry="4" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* water drops */}
        <path d="M6 60 Q4 64 6 66 Q8 64 6 60 Z" fill="#9bd3e0" />
        <path d="M12 64 Q10 68 12 70 Q14 68 12 64 Z" fill="#9bd3e0" />
      </svg>
    ),
  },
  {
    kind: 'grd-wheelbarrow',
    label: 'Wheelbarrow',
    category: 'garden',
    recolorable: true,
    defaultColor: '#d64550',
    base: 52,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* legs + handles */}
        <path d="M22 64 L8 84" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M70 70 L82 86 L74 90" stroke={OUTLINE} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M30 82 V90 M60 82 V90" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
        {/* tray */}
        <path
          d="M20 56 L78 62 Q74 84 50 84 Q30 84 24 70 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
        />
        {/* soil/veg mound on top */}
        <path d="M24 58 Q48 46 76 60 Q52 56 24 58 Z" fill="#7d5a3a" stroke={OUTLINE} strokeWidth="1.2" />
        <circle cx="38" cy="54" r="4" fill="#6fbf5a" stroke={OUTLINE} strokeWidth="1.2" />
        <circle cx="52" cy="52" r="4" fill="#e0892f" stroke={OUTLINE} strokeWidth="1.2" />
        <circle cx="64" cy="55" r="4" fill="#d64550" stroke={OUTLINE} strokeWidth="1.2" />
        {/* wheel */}
        <circle cx="22" cy="80" r="11" fill="#4a3b2a" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="22" cy="80" r="4" fill="#c4a06d" stroke={OUTLINE} strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    kind: 'grd-veg-basket',
    label: 'Veg Basket',
    category: 'garden',
    recolorable: true,
    defaultColor: '#c4a06d',
    base: 42,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* veggies sticking out */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <ellipse cx="34" cy="56" rx="9" ry="11" fill="#d64550" />
          <ellipse cx="52" cy="50" rx="8" ry="13" fill="#e0892f" />
          <path d="M52 37 Q49 28 53 24 Q55 30 56 38 Z" fill="#4d8c4a" />
          <circle cx="68" cy="58" r="9" fill="#6fbf5a" />
          <path d="M30 50 Q33 42 38 48" stroke="#4d8c4a" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
        {/* basket */}
        <path
          d="M22 60 Q50 52 78 60 L72 90 Q50 96 28 90 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
        />
        <path d="M22 60 Q50 70 78 60" stroke={OUTLINE} strokeWidth="1.5" fill="none" />
        {/* weave lines */}
        <path d="M30 72 Q50 78 70 72 M28 82 Q50 88 72 82" stroke="#8a6a42" strokeWidth="1.4" fill="none" />
        <path d="M40 62 V92 M50 64 V94 M60 62 V92" stroke="#8a6a42" strokeWidth="1.2" />
        {/* handle */}
        <path d="M30 60 Q50 42 70 60" stroke={OUTLINE} strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    kind: 'grd-herb-box',
    label: 'Herb Planter',
    category: 'garden',
    recolorable: true,
    defaultColor: '#c4a06d',
    base: 46,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* three little herb bushes */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <circle cx="30" cy="58" r="9" fill="#6fbf5a" />
          <circle cx="30" cy="62" r="7" fill="#4d8c4a" />
          <circle cx="50" cy="54" r="10" fill="#4d8c4a" />
          <circle cx="50" cy="60" r="7" fill="#6fbf5a" />
          <circle cx="70" cy="58" r="9" fill="#a7d98a" />
          <circle cx="70" cy="62" r="6" fill="#4d8c4a" />
        </g>
        {/* small flowers on herbs */}
        <circle cx="50" cy="50" r="2.2" fill="#e7b3d2" stroke={OUTLINE} strokeWidth="1" />
        <circle cx="28" cy="54" r="2" fill="#fff3c4" stroke={OUTLINE} strokeWidth="1" />
        {/* planter box */}
        <path
          d="M18 70 L82 70 L76 94 L24 94 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
        />
        <rect x="16" y="66" width="68" height="8" rx="3" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* plank lines */}
        <path d="M34 74 V92 M50 74 V94 M66 74 V92" stroke="#8a6a42" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    kind: 'grd-corn-stalk',
    label: 'Corn Stalk',
    category: 'garden',
    recolorable: false,
    base: 52,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* tall stalk */}
        <path d="M50 96 Q48 50 50 16" stroke="#4d8c4a" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* tassel */}
        <g stroke={OUTLINE} strokeWidth="1.2" fill="#f5d76e">
          <path d="M50 18 Q42 6 40 0" strokeLinecap="round" stroke="#f5d76e" strokeWidth="2" fill="none" />
          <path d="M50 18 Q50 4 50 -2" strokeLinecap="round" stroke="#f0b429" strokeWidth="2" fill="none" />
          <path d="M50 18 Q58 6 60 0" strokeLinecap="round" stroke="#f5d76e" strokeWidth="2" fill="none" />
        </g>
        {/* broad leaves */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <path d="M50 40 Q22 30 12 40 Q34 46 50 44 Z" fill="#6fbf5a" />
          <path d="M50 52 Q78 42 88 54 Q62 58 50 56 Z" fill="#4d8c4a" />
          <path d="M50 64 Q24 58 16 70 Q40 70 50 68 Z" fill="#6fbf5a" />
        </g>
        {/* corn ear */}
        <g stroke={OUTLINE} strokeWidth="1.5">
          <path d="M58 70 Q70 70 70 84 Q68 94 60 92 Q54 88 56 76 Q57 70 58 70 Z" fill="#f0b429" />
          <path d="M56 72 Q52 64 58 60 Q62 66 60 72 Z" fill="#a7d98a" />
        </g>
        {/* kernel dots */}
        <g fill="#e0892f">
          <circle cx="61" cy="78" r="1.2" />
          <circle cx="66" cy="80" r="1.2" />
          <circle cx="62" cy="85" r="1.2" />
          <circle cx="66" cy="86" r="1.2" />
        </g>
      </svg>
    ),
  },
  {
    kind: 'grd-sprout-pot',
    label: 'Little Sprout',
    category: 'garden',
    recolorable: true,
    defaultColor: '#e8806b',
    base: 32,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* terracotta pot */}
        <path
          d="M32 74 L68 74 L62 94 L38 94 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
        />
        <rect x="28" y="68" width="44" height="9" rx="3" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* soil */}
        <ellipse cx="50" cy="71" rx="18" ry="4" fill="#5a4029" />
        {/* sprout */}
        <path d="M50 70 Q50 56 50 48" stroke="#4d8c4a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M50 56 Q36 52 32 40 Q46 42 50 54 Z" fill="#6fbf5a" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M50 50 Q64 46 68 34 Q54 36 50 48 Z" fill="#4d8c4a" stroke={OUTLINE} strokeWidth="1.5" />
      </svg>
    ),
  },
]
