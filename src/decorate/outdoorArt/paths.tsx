import type { OutdoorSticker } from '@/decorate/outdoorKit'

const OUTLINE = '#3a2e1f'

export const PATHS_OUT: OutdoorSticker[] = [
  {
    kind: 'pth-stepping-stones',
    label: 'Stepping Stones',
    category: 'path',
    recolorable: true,
    defaultColor: '#b9b2a6',
    base: 40,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <ellipse cx="26" cy="86" rx="18" ry="9" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="58" cy="72" rx="15" ry="8" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="76" cy="56" rx="13" ry="7" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="22" cy="84" rx="9" ry="4" fill="#ffffff" opacity="0.35" />
        <ellipse cx="54" cy="70" rx="7" ry="3" fill="#ffffff" opacity="0.35" />
      </svg>
    ),
  },
  {
    kind: 'pth-cobble-tile',
    label: 'Cobble Tile',
    category: 'path',
    recolorable: true,
    defaultColor: '#c7a98a',
    base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M14 70 L50 54 L86 70 L50 94 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M50 54 L50 94" stroke={OUTLINE} strokeWidth="1.2" opacity="0.55" />
        <path d="M32 62 L68 80" stroke={OUTLINE} strokeWidth="1.2" opacity="0.55" />
        <path d="M68 62 L32 80" stroke={OUTLINE} strokeWidth="1.2" opacity="0.55" />
        <path d="M14 70 L50 54 L86 70 L50 94 Z" fill="#ffffff" opacity="0.12" />
      </svg>
    ),
  },
  {
    kind: 'pth-dirt-path',
    label: 'Dirt Path',
    category: 'path',
    recolorable: true,
    defaultColor: '#bd8b5a',
    base: 46,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M18 94 Q10 78 30 70 Q52 62 44 48 Q38 34 60 26 Q78 20 72 8"
          fill="none"
          stroke={color}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M18 94 Q10 78 30 70 Q52 62 44 48 Q38 34 60 26 Q78 20 72 8"
          fill="none"
          stroke="#e6c79a"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.6"
        />
        <circle cx="34" cy="66" r="2" fill={OUTLINE} opacity="0.45" />
        <circle cx="50" cy="44" r="2" fill={OUTLINE} opacity="0.45" />
      </svg>
    ),
  },
  {
    kind: 'pth-lily-pad',
    label: 'Lily Pad',
    category: 'path',
    recolorable: false,
    base: 36,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <ellipse cx="50" cy="74" rx="34" ry="17" fill="#4d8c4a" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M50 74 L78 64" stroke="#2f5e2d" strokeWidth="2" />
        <path d="M50 74 L74 80" stroke="#2f5e2d" strokeWidth="2" />
        <path d="M50 74 L40 60" stroke="#2f5e2d" strokeWidth="2" />
        <path d="M50 60 L46 70 L54 70 Z" fill="#3a6e38" />
        <circle cx="40" cy="56" r="7" fill="#f2a6a0" stroke={OUTLINE} strokeWidth="1.3" />
        <circle cx="40" cy="56" r="3" fill="#fff3c4" />
        <path d="M40 49 L40 42" stroke="#d27d92" strokeWidth="2" />
      </svg>
    ),
  },
  {
    kind: 'pth-fountain',
    label: 'Little Fountain',
    category: 'path',
    recolorable: true,
    defaultColor: '#cfd6d8',
    base: 50,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <ellipse cx="50" cy="90" rx="36" ry="10" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="50" cy="86" rx="30" ry="8" fill="#9bd3e0" stroke={OUTLINE} strokeWidth="1.3" />
        <rect x="44" y="60" width="12" height="26" rx="5" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="50" cy="60" rx="16" ry="6" fill={color} stroke={OUTLINE} strokeWidth="1.5" />
        <ellipse cx="50" cy="58" rx="11" ry="4" fill="#9bd3e0" />
        <path d="M50 56 Q44 42 40 50" stroke="#5aa6c4" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M50 56 Q56 42 60 50" stroke="#5aa6c4" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M50 54 L50 44" stroke="#5aa6c4" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="42" r="3" fill="#9bd3e0" />
      </svg>
    ),
  },
  {
    kind: 'pth-mossy-rock',
    label: 'Mossy Rock',
    category: 'path',
    recolorable: true,
    defaultColor: '#9a948a',
    base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M16 92 Q12 64 34 56 Q50 50 68 56 Q90 64 84 92 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M30 70 Q48 64 70 70" stroke="#ffffff" strokeWidth="2" opacity="0.3" fill="none" />
        <path
          d="M20 88 Q18 70 34 66 Q44 64 40 78 Q60 70 66 80 Q72 88 64 92 L20 92 Z"
          fill="#6fbf5a"
          stroke={OUTLINE}
          strokeWidth="1.2"
          opacity="0.95"
        />
        <circle cx="30" cy="82" r="2.5" fill="#4d8c4a" />
        <circle cx="52" cy="86" r="2.5" fill="#4d8c4a" />
      </svg>
    ),
  },
  {
    kind: 'pth-log-bridge',
    label: 'Log Bridge',
    category: 'path',
    recolorable: true,
    defaultColor: '#a9743f',
    base: 54,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <ellipse cx="50" cy="90" rx="40" ry="7" fill="#9bd3e0" opacity="0.7" />
        <path d="M10 70 Q50 56 90 70 L90 82 Q50 70 10 82 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" strokeLinejoin="round" />
        <ellipse cx="11" cy="76" rx="4.5" ry="8" fill="#c89a63" stroke={OUTLINE} strokeWidth="1.3" />
        <ellipse cx="11" cy="76" rx="2" ry="4" fill="#a9743f" />
        <path d="M30 67 L31 79" stroke="#7d5028" strokeWidth="1.3" opacity="0.6" />
        <path d="M50 64 L50 76" stroke="#7d5028" strokeWidth="1.3" opacity="0.6" />
        <path d="M70 67 L69 79" stroke="#7d5028" strokeWidth="1.3" opacity="0.6" />
      </svg>
    ),
  },
  {
    kind: 'pth-pond',
    label: 'Pond Patch',
    category: 'path',
    recolorable: true,
    defaultColor: '#5aa6c4',
    base: 56,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M14 76 Q8 58 28 52 Q48 46 70 52 Q92 58 86 78 Q80 94 50 94 Q22 94 14 76 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M28 62 Q42 56 58 60" stroke="#ffffff" strokeWidth="2.5" opacity="0.4" fill="none" strokeLinecap="round" />
        <path d="M40 72 Q54 68 70 72" stroke="#ffffff" strokeWidth="2" opacity="0.3" fill="none" strokeLinecap="round" />
        <ellipse cx="66" cy="64" rx="9" ry="4.5" fill="#4d8c4a" stroke={OUTLINE} strokeWidth="1.1" />
      </svg>
    ),
  },
  {
    kind: 'pth-flower-border',
    label: 'Flower Border',
    category: 'path',
    recolorable: true,
    defaultColor: '#7d5a3a',
    base: 48,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M10 88 Q50 80 90 88 L90 94 Q50 86 10 94 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="24" cy="74" r="7" fill="#e8806b" stroke={OUTLINE} strokeWidth="1.2" />
        <circle cx="24" cy="74" r="3" fill="#fff3c4" />
        <circle cx="44" cy="70" r="7" fill="#f0b429" stroke={OUTLINE} strokeWidth="1.2" />
        <circle cx="44" cy="70" r="3" fill="#fff" />
        <circle cx="64" cy="72" r="7" fill="#9b6fb0" stroke={OUTLINE} strokeWidth="1.2" />
        <circle cx="64" cy="72" r="3" fill="#fff3c4" />
        <circle cx="80" cy="76" r="6" fill="#5aa6c4" stroke={OUTLINE} strokeWidth="1.2" />
        <circle cx="80" cy="76" r="2.5" fill="#fff" />
        <path d="M24 81 L24 88 M44 77 L44 86 M64 79 L64 87 M80 82 L80 88" stroke="#4d8c4a" strokeWidth="2" />
      </svg>
    ),
  },
  {
    kind: 'pth-gravel-patch',
    label: 'Gravel Patch',
    category: 'path',
    recolorable: true,
    defaultColor: '#cdbfa6',
    base: 42,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M14 80 Q12 66 30 64 Q50 60 72 64 Q88 68 84 82 Q80 92 50 92 Q22 92 14 80 Z"
          fill={color}
          stroke={OUTLINE}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="76" r="4" fill="#b7a685" stroke={OUTLINE} strokeWidth="1" />
        <circle cx="46" cy="82" r="5" fill="#e0d4bb" stroke={OUTLINE} strokeWidth="1" />
        <circle cx="60" cy="74" r="4" fill="#b7a685" stroke={OUTLINE} strokeWidth="1" />
        <circle cx="72" cy="80" r="3.5" fill="#e0d4bb" stroke={OUTLINE} strokeWidth="1" />
        <circle cx="40" cy="72" r="3" fill="#e0d4bb" stroke={OUTLINE} strokeWidth="1" />
        <circle cx="54" cy="84" r="3" fill="#b7a685" stroke={OUTLINE} strokeWidth="1" />
      </svg>
    ),
  },
  {
    kind: 'pth-wooden-plank',
    label: 'Wooden Plank',
    category: 'path',
    recolorable: true,
    defaultColor: '#c89a5e',
    base: 46,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M12 74 L88 74 L84 90 L16 90 Z" fill={color} stroke={OUTLINE} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M34 75 L31 89" stroke="#9a7038" strokeWidth="1.5" opacity="0.6" />
        <path d="M56 75 L56 89" stroke="#9a7038" strokeWidth="1.5" opacity="0.6" />
        <path d="M70 75 L72 89" stroke="#9a7038" strokeWidth="1.5" opacity="0.6" />
        <circle cx="20" cy="79" r="1.6" fill={OUTLINE} opacity="0.5" />
        <circle cx="80" cy="85" r="1.6" fill={OUTLINE} opacity="0.5" />
      </svg>
    ),
  },
  {
    kind: 'pth-reedy-edge',
    label: 'Reedy Pond Edge',
    category: 'path',
    recolorable: false,
    base: 44,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M10 86 Q50 78 90 86 Q86 96 50 96 Q14 96 10 86 Z" fill="#5aa6c4" stroke={OUTLINE} strokeWidth="1.4" />
        <path d="M24 88 Q26 70 22 50" stroke="#4d8c4a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M34 88 Q34 64 38 44" stroke="#6fbf5a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M62 88 Q60 68 64 50" stroke="#4d8c4a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M74 88 Q76 70 72 54" stroke="#6fbf5a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="36" y="36" width="5" height="14" rx="2.5" fill="#7d5a3a" stroke={OUTLINE} strokeWidth="1" />
        <rect x="62" y="42" width="5" height="13" rx="2.5" fill="#7d5a3a" stroke={OUTLINE} strokeWidth="1" />
        <path d="M38 36 L38 30" stroke="#4d8c4a" strokeWidth="2" />
        <path d="M64 42 L64 37" stroke="#4d8c4a" strokeWidth="2" />
      </svg>
    ),
  },
]
