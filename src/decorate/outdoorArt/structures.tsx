import type { OutdoorSticker } from '@/decorate/outdoorKit'

const OUT = '#3a2e1f'

export const STRUCTURES_OUT: OutdoorSticker[] = [
  {
    kind: 'bld-well',
    label: 'Stone Well',
    category: 'build',
    recolorable: true,
    defaultColor: '#9aa4ad',
    base: 52,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* roof posts */}
        <rect x="26" y="34" width="6" height="40" rx="2" fill="#9b6f43" stroke={OUT} strokeWidth="1.5" />
        <rect x="68" y="34" width="6" height="40" rx="2" fill="#9b6f43" stroke={OUT} strokeWidth="1.5" />
        {/* roof */}
        <path d="M18 38 L50 16 L82 38 Z" fill="#c0533f" stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        {/* stone barrel */}
        <path d="M28 60 Q50 54 72 60 L72 92 Q50 98 28 92 Z" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M28 60 Q50 66 72 60" fill="none" stroke={OUT} strokeWidth="1.5" />
        {/* stone lines */}
        <path d="M40 62 L40 96 M52 63 L52 97 M64 62 L64 95" stroke={OUT} strokeWidth="1" opacity="0.5" />
        {/* bucket rope */}
        <rect x="48" y="40" width="4" height="22" fill="#7d5a3a" />
        <rect x="44" y="62" width="12" height="10" rx="2" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'bld-bridge',
    label: 'Wooden Bridge',
    category: 'build',
    recolorable: true,
    defaultColor: '#b07d4a',
    base: 58,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* arched deck */}
        <path d="M8 86 Q50 50 92 86 L92 94 Q50 60 8 94 Z" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        {/* planks */}
        <path d="M20 76 L20 89 M32 67 L32 86 M44 62 L44 84 M56 62 L56 84 M68 67 L68 86 M80 76 L80 89" stroke={OUT} strokeWidth="1" opacity="0.45" />
        {/* railings */}
        <path d="M10 80 Q50 44 90 80" fill="none" stroke="#8a5e34" strokeWidth="3" strokeLinecap="round" />
        <path d="M10 70 Q50 38 90 70" fill="none" stroke="#8a5e34" strokeWidth="3" strokeLinecap="round" />
        <rect x="9" y="70" width="4" height="18" rx="1" fill="#8a5e34" stroke={OUT} strokeWidth="1.2" />
        <rect x="87" y="70" width="4" height="18" rx="1" fill="#8a5e34" stroke={OUT} strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    kind: 'bld-bench',
    label: 'Garden Bench',
    category: 'build',
    recolorable: true,
    defaultColor: '#6fbf5a',
    base: 46,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* back slats */}
        <rect x="20" y="40" width="60" height="6" rx="3" fill={color} stroke={OUT} strokeWidth="1.5" />
        <rect x="20" y="50" width="60" height="6" rx="3" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* seat */}
        <rect x="18" y="60" width="64" height="8" rx="3" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* legs */}
        <rect x="24" y="66" width="6" height="28" rx="2" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
        <rect x="70" y="66" width="6" height="28" rx="2" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
        {/* back posts */}
        <rect x="24" y="40" width="5" height="26" fill="#7d5a3a" stroke={OUT} strokeWidth="1.2" />
        <rect x="71" y="40" width="5" height="26" fill="#7d5a3a" stroke={OUT} strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    kind: 'bld-picnic-table',
    label: 'Picnic Table',
    category: 'build',
    recolorable: true,
    defaultColor: '#c4a06d',
    base: 50,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* far bench */}
        <rect x="16" y="52" width="68" height="6" rx="3" fill="#9b7b4f" stroke={OUT} strokeWidth="1.5" />
        {/* table top */}
        <rect x="14" y="58" width="72" height="9" rx="3" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* legs / A-frame */}
        <path d="M28 67 L22 92 M40 67 L46 92" stroke="#7d5a3a" strokeWidth="5" strokeLinecap="round" />
        <path d="M72 67 L78 92 M60 67 L54 92" stroke="#7d5a3a" strokeWidth="5" strokeLinecap="round" />
        {/* near bench */}
        <rect x="20" y="76" width="60" height="7" rx="3" fill="#b08d5a" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'bld-mailbox',
    label: 'Mailbox',
    category: 'build',
    recolorable: true,
    defaultColor: '#3a7ca5',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* post */}
        <rect x="45" y="58" width="10" height="38" rx="2" fill="#8a5e34" stroke={OUT} strokeWidth="1.5" />
        {/* box body */}
        <path d="M28 44 L28 64 L72 64 L72 44 Q72 28 50 28 Q28 28 28 44 Z" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        {/* door */}
        <rect x="34" y="46" width="16" height="14" rx="2" fill="#fbf3e2" stroke={OUT} strokeWidth="1.3" />
        <circle cx="46" cy="53" r="1.6" fill={OUT} />
        {/* flag */}
        <rect x="72" y="40" width="3" height="16" fill="#c0533f" />
        <path d="M75 40 L84 43 L75 47 Z" fill="#c0533f" stroke={OUT} strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    kind: 'bld-birdhouse',
    label: 'Birdhouse',
    category: 'build',
    recolorable: true,
    defaultColor: '#e8806b',
    base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* post */}
        <rect x="46" y="56" width="8" height="40" rx="2" fill="#8a5e34" stroke={OUT} strokeWidth="1.5" />
        {/* house body */}
        <rect x="32" y="34" width="36" height="28" rx="3" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* roof */}
        <path d="M26 36 L50 16 L74 36 Z" fill="#6b4a2a" stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        {/* hole */}
        <circle cx="50" cy="46" r="6" fill="#3a2e1f" />
        {/* perch */}
        <rect x="47" y="54" width="6" height="10" rx="2" fill="#6b4a2a" stroke={OUT} strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    kind: 'bld-lamp-post',
    label: 'Lamp Post',
    category: 'build',
    recolorable: false,
    base: 50,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* base */}
        <rect x="40" y="88" width="20" height="8" rx="2" fill="#3a3a3a" stroke={OUT} strokeWidth="1.5" />
        {/* pole */}
        <rect x="46" y="34" width="8" height="56" rx="3" fill="#444b52" stroke={OUT} strokeWidth="1.5" />
        {/* arm bracket */}
        <rect x="44" y="30" width="12" height="6" rx="3" fill="#444b52" stroke={OUT} strokeWidth="1.3" />
        {/* lantern */}
        <path d="M38 16 L62 16 L58 32 L42 32 Z" fill="#fff3c4" stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M42 32 L58 32" stroke={OUT} strokeWidth="1.2" />
        <path d="M44 16 L56 16 L54 8 L46 8 Z" fill="#444b52" stroke={OUT} strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="50" cy="24" r="4" fill="#f0b429" />
      </svg>
    ),
  },
  {
    kind: 'bld-sign-post',
    label: 'Sign Post',
    category: 'build',
    recolorable: true,
    defaultColor: '#c4a06d',
    base: 40,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* post */}
        <rect x="46" y="30" width="8" height="66" rx="2" fill="#8a5e34" stroke={OUT} strokeWidth="1.5" />
        {/* top arrow sign */}
        <path d="M14 34 L62 34 L74 44 L62 54 L14 54 Z" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="22" cy="44" r="2.4" fill={OUT} opacity="0.5" />
        <path d="M30 44 L52 44" stroke={OUT} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        {/* lower arrow sign other way */}
        <path d="M86 60 L40 60 L28 70 L40 80 L86 80 Z" fill="#6fbf5a" stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M50 70 L74 70" stroke={OUT} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      </svg>
    ),
  },
  {
    kind: 'bld-gazebo',
    label: 'Gazebo',
    category: 'build',
    recolorable: true,
    defaultColor: '#c0533f',
    base: 60,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* roof */}
        <path d="M14 46 L50 14 L86 46 Z" fill={color} stroke={OUT} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="50" cy="12" r="3.5" fill="#f0b429" stroke={OUT} strokeWidth="1.2" />
        {/* posts */}
        <rect x="20" y="46" width="7" height="46" rx="2" fill="#fbf3e2" stroke={OUT} strokeWidth="1.5" />
        <rect x="73" y="46" width="7" height="46" rx="2" fill="#fbf3e2" stroke={OUT} strokeWidth="1.5" />
        <rect x="46" y="52" width="7" height="40" rx="2" fill="#efe6d2" stroke={OUT} strokeWidth="1.3" />
        {/* railing */}
        <rect x="20" y="74" width="60" height="6" rx="2" fill="#efe6d2" stroke={OUT} strokeWidth="1.3" />
        {/* floor */}
        <rect x="16" y="90" width="68" height="6" rx="2" fill="#b08d5a" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'bld-rope-swing',
    label: 'Rope Swing',
    category: 'build',
    recolorable: false,
    base: 48,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* branch */}
        <path d="M10 22 Q50 14 90 22" fill="none" stroke="#6b4a2a" strokeWidth="7" strokeLinecap="round" />
        {/* leaves */}
        <circle cx="20" cy="18" r="8" fill="#6fbf5a" stroke={OUT} strokeWidth="1.2" />
        <circle cx="78" cy="18" r="8" fill="#4d8c4a" stroke={OUT} strokeWidth="1.2" />
        {/* ropes */}
        <path d="M36 22 L36 78" stroke="#c4a06d" strokeWidth="2.5" />
        <path d="M64 22 L64 78" stroke="#c4a06d" strokeWidth="2.5" />
        {/* seat */}
        <rect x="30" y="78" width="40" height="9" rx="3" fill="#8a5e34" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kind: 'bld-arbor',
    label: 'Trellis Arbor',
    category: 'build',
    recolorable: true,
    defaultColor: '#fbf3e2',
    base: 56,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* arch */}
        <path d="M22 96 L22 40 Q22 18 50 18 Q78 18 78 40 L78 96" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
        <path d="M22 96 L22 40 Q22 18 50 18 Q78 18 78 40 L78 96" fill="none" stroke={OUT} strokeWidth="1.2" opacity="0.4" />
        {/* lattice rungs */}
        <path d="M22 46 Q50 30 78 46 M22 62 L78 62 M22 78 L78 78" fill="none" stroke={color} strokeWidth="3.5" />
        {/* climbing vine + flowers */}
        <path d="M24 92 Q34 72 28 52 Q24 36 44 24" fill="none" stroke="#4d8c4a" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M76 92 Q66 70 74 48 Q78 34 58 22" fill="none" stroke="#6fbf5a" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="29" cy="60" r="3.5" fill="#e7b3d2" stroke={OUT} strokeWidth="1" />
        <circle cx="44" cy="26" r="3.5" fill="#f0b429" stroke={OUT} strokeWidth="1" />
        <circle cx="72" cy="56" r="3.5" fill="#c98fb0" stroke={OUT} strokeWidth="1" />
        <circle cx="58" cy="24" r="3.5" fill="#e8806b" stroke={OUT} strokeWidth="1" />
      </svg>
    ),
  },
  {
    kind: 'bld-garden-gate',
    label: 'Garden Gate',
    category: 'build',
    recolorable: true,
    defaultColor: '#fbf3e2',
    base: 54,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* left fence */}
        <rect x="10" y="50" width="6" height="44" rx="2" fill={color} stroke={OUT} strokeWidth="1.4" />
        <rect x="20" y="50" width="6" height="44" rx="2" fill={color} stroke={OUT} strokeWidth="1.4" />
        {/* right fence */}
        <rect x="74" y="50" width="6" height="44" rx="2" fill={color} stroke={OUT} strokeWidth="1.4" />
        <rect x="84" y="50" width="6" height="44" rx="2" fill={color} stroke={OUT} strokeWidth="1.4" />
        {/* fence rails */}
        <rect x="10" y="62" width="16" height="5" fill={color} stroke={OUT} strokeWidth="1.2" />
        <rect x="74" y="62" width="16" height="5" fill={color} stroke={OUT} strokeWidth="1.2" />
        {/* gate posts */}
        <rect x="30" y="44" width="7" height="50" rx="2" fill={color} stroke={OUT} strokeWidth="1.5" />
        <rect x="63" y="44" width="7" height="50" rx="2" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* arch top */}
        <path d="M33 46 Q50 30 67 46" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
        <path d="M33 46 Q50 30 67 46" fill="none" stroke={OUT} strokeWidth="1.1" opacity="0.4" />
        {/* gate slats */}
        <rect x="40" y="58" width="4" height="36" rx="1.5" fill={color} stroke={OUT} strokeWidth="1.2" />
        <rect x="48" y="58" width="4" height="36" rx="1.5" fill={color} stroke={OUT} strokeWidth="1.2" />
        <rect x="56" y="58" width="4" height="36" rx="1.5" fill={color} stroke={OUT} strokeWidth="1.2" />
        <path d="M38 66 L62 84 M62 66 L38 84" stroke={OUT} strokeWidth="1.4" opacity="0.45" />
      </svg>
    ),
  },
]
