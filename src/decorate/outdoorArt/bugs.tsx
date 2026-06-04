import type { OutdoorSticker } from '@/decorate/outdoorKit'

const OUTLINE = '#3a2e1f'

/**
 * "Little critters" — small, sweet garden bugs for the grassy Hill.
 * Original SVG art only, flat storybook (Bluey-ish) shapes, bottom-anchored.
 */
export const BUGS_OUT: OutdoorSticker[] = [
  // ---- Butterfly ------------------------------------------------------------
  {
    kind: 'bug-butterfly',
    label: 'Butterfly',
    category: 'bugs',
    recolorable: true,
    defaultColor: '#e8806b',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* body */}
        <rect x="47" y="40" width="6" height="46" rx="3" fill="#4a3b2a" stroke={OUTLINE} strokeWidth="1.5" />
        {/* antennae */}
        <path d="M49 42 Q42 28 36 24" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M51 42 Q58 28 64 24" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="36" cy="24" r="2.5" fill="#4a3b2a" />
        <circle cx="64" cy="24" r="2.5" fill="#4a3b2a" />
        {/* wings */}
        <path d="M48 50 Q18 30 16 50 Q16 66 48 64 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M52 50 Q82 30 84 50 Q84 66 52 64 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M48 66 Q24 70 26 82 Q34 90 48 80 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M52 66 Q76 70 74 82 Q66 90 52 80 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="30" cy="50" r="4" fill="#fff3c4" />
        <circle cx="70" cy="50" r="4" fill="#fff3c4" />
      </svg>
    ),
  },

  // ---- Bumblebee ------------------------------------------------------------
  {
    kind: 'bug-bumblebee',
    label: 'Bumblebee',
    category: 'bugs',
    recolorable: false,
    base: 30,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* wings */}
        <ellipse cx="38" cy="44" rx="14" ry="9" fill="#9bd3e0" stroke={OUTLINE} strokeWidth="1.5" opacity="0.9" />
        <ellipse cx="62" cy="44" rx="14" ry="9" fill="#9bd3e0" stroke={OUTLINE} strokeWidth="1.5" opacity="0.9" />
        {/* body */}
        <ellipse cx="50" cy="64" rx="22" ry="20" fill="#f0b429" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M40 49 Q50 47 60 49 L62 56 Q50 54 38 56 Z" fill="#4a3b2a" />
        <path d="M34 62 Q50 60 66 62 L66 70 Q50 68 34 70 Z" fill="#4a3b2a" />
        {/* face */}
        <circle cx="44" cy="60" r="2.4" fill="#3a2e1f" />
        <circle cx="56" cy="60" r="2.4" fill="#3a2e1f" />
        <path d="M45 70 Q50 74 55 70" fill="none" stroke="#3a2e1f" strokeWidth="1.5" strokeLinecap="round" />
        {/* antennae */}
        <path d="M44 46 Q42 38 40 34" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M56 46 Q58 38 60 34" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="40" cy="34" r="2" fill="#3a2e1f" />
        <circle cx="60" cy="34" r="2" fill="#3a2e1f" />
      </svg>
    ),
  },

  // ---- Ladybug --------------------------------------------------------------
  {
    kind: 'bug-ladybug',
    label: 'Ladybug',
    category: 'bugs',
    recolorable: false,
    base: 28,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* legs */}
        <path d="M30 76 L20 84 M50 82 L50 92 M70 76 L80 84" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        {/* head */}
        <circle cx="50" cy="42" r="14" fill="#3a3a3a" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="44" cy="40" r="2.2" fill="#fff" />
        <circle cx="56" cy="40" r="2.2" fill="#fff" />
        {/* shell */}
        <path d="M22 62 Q22 44 50 44 Q78 44 78 62 Q78 84 50 84 Q22 84 22 62 Z" fill="#d64550" stroke={OUTLINE} strokeWidth="1.5" />
        <line x1="50" y1="44" x2="50" y2="84" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="38" cy="58" r="4" fill="#3a2e1f" />
        <circle cx="62" cy="58" r="4" fill="#3a2e1f" />
        <circle cx="36" cy="72" r="3.5" fill="#3a2e1f" />
        <circle cx="64" cy="72" r="3.5" fill="#3a2e1f" />
      </svg>
    ),
  },

  // ---- Snail ----------------------------------------------------------------
  {
    kind: 'bug-snail',
    label: 'Snail',
    category: 'bugs',
    recolorable: true,
    defaultColor: '#e0892f',
    base: 36,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* body / foot */}
        <path d="M14 90 Q14 74 36 74 L72 74 Q86 74 86 64 Q86 56 80 54 Q86 58 86 66 Q86 78 70 80 L20 80 Q14 80 14 90 Z" fill="#a7d98a" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M70 78 Q88 78 90 60 Q92 44 76 44" fill="#bce6a0" stroke={OUTLINE} strokeWidth="1.5" />
        {/* head */}
        <path d="M76 44 Q92 44 92 60 Q92 70 82 74 Q90 66 88 58 Q86 50 78 50 Z" fill="#bce6a0" />
        <circle cx="86" cy="60" r="2.4" fill="#3a2e1f" />
        <path d="M84 48 Q82 40 80 36" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M90 50 Q90 42 90 38" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="80" cy="36" r="2" fill="#3a2e1f" />
        <circle cx="90" cy="38" r="2" fill="#3a2e1f" />
        {/* shell */}
        <circle cx="42" cy="50" r="26" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M42 50 m0 -16 a16 16 0 1 1 -11 5 a10 10 0 1 0 7 -3" fill="none" stroke={OUTLINE} strokeWidth="2" />
      </svg>
    ),
  },

  // ---- Dragonfly ------------------------------------------------------------
  {
    kind: 'bug-dragonfly',
    label: 'Dragonfly',
    category: 'bugs',
    recolorable: true,
    defaultColor: '#5aa6c4',
    base: 36,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* wings */}
        <ellipse cx="30" cy="40" rx="22" ry="7" fill="#9bd3e0" stroke={OUTLINE} strokeWidth="1.5" opacity="0.85" transform="rotate(-14 30 40)" />
        <ellipse cx="70" cy="40" rx="22" ry="7" fill="#9bd3e0" stroke={OUTLINE} strokeWidth="1.5" opacity="0.85" transform="rotate(14 70 40)" />
        <ellipse cx="32" cy="52" rx="18" ry="6" fill="#9bd3e0" stroke={OUTLINE} strokeWidth="1.5" opacity="0.85" transform="rotate(-10 32 52)" />
        <ellipse cx="68" cy="52" rx="18" ry="6" fill="#9bd3e0" stroke={OUTLINE} strokeWidth="1.5" opacity="0.85" transform="rotate(10 68 52)" />
        {/* head */}
        <circle cx="50" cy="34" r="8" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="46" cy="32" r="2" fill="#fff" />
        <circle cx="54" cy="32" r="2" fill="#fff" />
        {/* segmented tail */}
        <rect x="45" y="42" width="10" height="48" rx="5" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <line x1="45" y1="54" x2="55" y2="54" stroke={OUTLINE} strokeWidth="1.2" />
        <line x1="45" y1="64" x2="55" y2="64" stroke={OUTLINE} strokeWidth="1.2" />
        <line x1="45" y1="74" x2="55" y2="74" stroke={OUTLINE} strokeWidth="1.2" />
      </svg>
    ),
  },

  // ---- Caterpillar ----------------------------------------------------------
  {
    kind: 'bug-caterpillar',
    label: 'Caterpillar',
    category: 'bugs',
    recolorable: true,
    defaultColor: '#6fbf5a',
    base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* segments along a gentle arc */}
        <circle cx="20" cy="78" r="11" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="36" cy="72" r="12" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="53" cy="70" r="12" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="70" cy="72" r="12" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* head */}
        <circle cx="84" cy="66" r="14" fill="#4d8c4a" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="81" cy="62" r="2.6" fill="#fff" />
        <circle cx="89" cy="62" r="2.6" fill="#fff" />
        <circle cx="81" cy="62.5" r="1.2" fill="#3a2e1f" />
        <circle cx="89" cy="62.5" r="1.2" fill="#3a2e1f" />
        <path d="M82 72 Q86 75 90 72" fill="none" stroke="#3a2e1f" strokeWidth="1.5" strokeLinecap="round" />
        {/* antennae */}
        <path d="M80 54 Q78 46 76 42" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M90 54 Q92 46 94 42" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="76" cy="42" r="2" fill="#d64550" />
        <circle cx="94" cy="42" r="2" fill="#d64550" />
      </svg>
    ),
  },

  // ---- Firefly --------------------------------------------------------------
  {
    kind: 'bug-firefly',
    label: 'Firefly',
    category: 'bugs',
    recolorable: false,
    base: 28,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* glow */}
        <circle cx="52" cy="82" r="16" fill="#f5d76e" opacity="0.35" />
        <circle cx="52" cy="82" r="10" fill="#fff3c4" opacity="0.6" />
        {/* wings */}
        <ellipse cx="40" cy="50" rx="11" ry="16" fill="#a7d98a" stroke={OUTLINE} strokeWidth="1.5" opacity="0.85" transform="rotate(-18 40 50)" />
        <ellipse cx="60" cy="50" rx="11" ry="16" fill="#a7d98a" stroke={OUTLINE} strokeWidth="1.5" opacity="0.85" transform="rotate(18 60 50)" />
        {/* body */}
        <rect x="44" y="34" width="12" height="44" rx="6" fill="#4a3b2a" stroke={OUTLINE} strokeWidth="1.5" />
        {/* lantern tail */}
        <circle cx="50" cy="80" r="9" fill="#f0b429" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="50" cy="78" r="3.5" fill="#fff3c4" />
        {/* head + eyes */}
        <circle cx="50" cy="34" r="8" fill="#5a4632" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="47" cy="33" r="1.8" fill="#fff" />
        <circle cx="53" cy="33" r="1.8" fill="#fff" />
        <path d="M47 24 Q45 18 43 16 M53 24 Q55 18 57 16" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },

  // ---- Beetle ---------------------------------------------------------------
  {
    kind: 'bug-beetle',
    label: 'Beetle',
    category: 'bugs',
    recolorable: true,
    defaultColor: '#2f7d5b',
    base: 30,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* legs */}
        <path d="M28 64 L16 60 M26 76 L14 78 M28 88 L18 92 M72 64 L84 60 M74 76 L86 78 M72 88 L82 92" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        {/* head */}
        <circle cx="50" cy="34" r="11" fill="#3a3a3a" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M44 28 Q40 20 36 16 M56 28 Q60 20 64 16" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="36" cy="16" r="2" fill="#3a3a3a" />
        <circle cx="64" cy="16" r="2" fill="#3a3a3a" />
        {/* domed shell */}
        <path d="M24 56 Q24 40 50 40 Q76 40 76 56 Q76 92 50 92 Q24 92 24 56 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <line x1="50" y1="42" x2="50" y2="90" stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="38" cy="58" rx="5" ry="7" fill="#fff" opacity="0.35" />
      </svg>
    ),
  },

  // ---- Grasshopper ----------------------------------------------------------
  {
    kind: 'bug-grasshopper',
    label: 'Grasshopper',
    category: 'bugs',
    recolorable: true,
    defaultColor: '#6fbf5a',
    base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* front legs */}
        <path d="M52 70 L42 90 M58 70 L52 92" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        {/* big back leg */}
        <path d="M64 64 Q86 60 80 84" fill="none" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M80 84 L72 94" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M62 56 Q84 52 78 78 Q72 64 60 64 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* body */}
        <path d="M30 58 Q30 48 48 48 Q70 48 74 60 Q74 72 50 72 Q30 72 30 58 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* head */}
        <circle cx="30" cy="52" r="12" fill="#4d8c4a" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="25" cy="49" r="3" fill="#fff" />
        <circle cx="25" cy="49.5" r="1.4" fill="#3a2e1f" />
        {/* antennae */}
        <path d="M24 44 Q14 32 8 26 M28 42 Q20 30 16 22" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },

  // ---- Garden Frog ----------------------------------------------------------
  {
    kind: 'bug-frog',
    label: 'Garden Frog',
    category: 'bugs',
    recolorable: true,
    defaultColor: '#6fbf5a',
    base: 40,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* back feet */}
        <path d="M22 86 Q14 88 12 94 Q20 96 24 90 Z" fill="#4d8c4a" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M78 86 Q86 88 88 94 Q80 96 76 90 Z" fill="#4d8c4a" stroke={OUTLINE} strokeWidth="1.5" />
        {/* body */}
        <path d="M22 76 Q22 50 50 50 Q78 50 78 76 Q78 92 50 92 Q22 92 22 76 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M40 88 Q50 84 60 88" fill="none" stroke="#4d8c4a" strokeWidth="1.5" strokeLinecap="round" />
        {/* belly */}
        <ellipse cx="50" cy="82" rx="14" ry="8" fill="#bce6a0" opacity="0.7" />
        {/* eyes on top */}
        <circle cx="36" cy="42" r="11" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="64" cy="42" r="11" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="36" cy="42" r="6" fill="#fff" stroke={OUTLINE} strokeWidth="1.2" />
        <circle cx="64" cy="42" r="6" fill="#fff" stroke={OUTLINE} strokeWidth="1.2" />
        <circle cx="37" cy="43" r="3" fill="#3a2e1f" />
        <circle cx="63" cy="43" r="3" fill="#3a2e1f" />
        {/* smile */}
        <path d="M38 64 Q50 74 62 64" fill="none" stroke="#3a2e1f" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="34" cy="62" r="3" fill="#f2a6a0" opacity="0.7" />
        <circle cx="66" cy="62" r="3" fill="#f2a6a0" opacity="0.7" />
      </svg>
    ),
  },

  // ---- Worm -----------------------------------------------------------------
  {
    kind: 'bug-worm',
    label: 'Worm',
    category: 'bugs',
    recolorable: true,
    defaultColor: '#f2a6a0',
    base: 32,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* little soil mound */}
        <path d="M10 92 Q30 86 50 92 Q70 86 90 92 Z" fill="#7d5a3a" stroke={OUTLINE} strokeWidth="1.5" />
        {/* wiggly body */}
        <path d="M22 90 Q14 70 28 64 Q44 58 40 44 Q36 30 52 26 Q66 22 66 36" fill="none" stroke={color} strokeWidth="13" strokeLinecap="round" />
        <path d="M22 90 Q14 70 28 64 Q44 58 40 44 Q36 30 52 26 Q66 22 66 36" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        {/* head */}
        <circle cx="66" cy="34" r="9" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="64" cy="32" r="1.8" fill="#3a2e1f" />
        <circle cx="70" cy="32" r="1.8" fill="#3a2e1f" />
        <path d="M63 38 Q67 41 71 38" fill="none" stroke="#3a2e1f" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="60" cy="37" r="2.4" fill="#f2a6a0" opacity="0.7" />
      </svg>
    ),
  },

  // ---- Moth -----------------------------------------------------------------
  {
    kind: 'bug-moth',
    label: 'Moth',
    category: 'bugs',
    recolorable: true,
    defaultColor: '#c4a06d',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* body */}
        <rect x="46" y="42" width="8" height="44" rx="4" fill="#5a4632" stroke={OUTLINE} strokeWidth="1.5" />
        {/* feathery antennae */}
        <path d="M48 44 Q40 32 34 26 M52 44 Q60 32 66 26" fill="none" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M40 36 L36 33 M44 32 L40 29 M60 36 L64 33 M56 32 L60 29" stroke={OUTLINE} strokeWidth="1.2" strokeLinecap="round" />
        {/* broad rounded wings */}
        <path d="M47 52 Q14 40 14 60 Q14 80 47 76 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M53 52 Q86 40 86 60 Q86 80 53 76 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        {/* soft moth markings */}
        <path d="M24 56 Q34 54 42 58" fill="none" stroke="#5a4632" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <path d="M76 56 Q66 54 58 58" fill="none" stroke="#5a4632" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <circle cx="28" cy="66" r="3.5" fill="#fbf3e2" opacity="0.8" />
        <circle cx="72" cy="66" r="3.5" fill="#fbf3e2" opacity="0.8" />
      </svg>
    ),
  },
]
