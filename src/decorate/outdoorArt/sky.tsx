import type { OutdoorSticker } from '@/decorate/outdoorKit'

/**
 * Sky & weather batch for the outdoor Hill. Original SVG art only — no emoji
 * anywhere. Flat, friendly, rounded storybook shapes (Bluey-ish). These pieces
 * live in the sky, so many sit high in the frame; all are centred on x=50 inside
 * a 0..100 viewBox. Pieces that hang from a string or stand still bottom-anchor
 * near y=96; floating/flying things (sun, moon, clouds, kite, balloon, star)
 * sit higher but stay centred.
 */
export const SKY_OUT: OutdoorSticker[] = [
  // ----- Sun with rays --------------------------------------------------
  {
    kind: 'sky-sun',
    label: 'Sun',
    category: 'sky',
    recolorable: true,
    defaultColor: '#f0b429',
    base: 48,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <g stroke="#3a2e1f" strokeWidth="1.5" strokeLinecap="round">
          <line x1="50" y1="6" x2="50" y2="18" />
          <line x1="50" y1="82" x2="50" y2="94" />
          <line x1="6" y1="50" x2="18" y2="50" />
          <line x1="82" y1="50" x2="94" y2="50" />
          <line x1="18" y1="18" x2="27" y2="27" />
          <line x1="73" y1="27" x2="82" y2="18" />
          <line x1="18" y1="82" x2="27" y2="73" />
          <line x1="73" y1="73" x2="82" y2="82" />
        </g>
        <circle cx="50" cy="50" r="26" fill={color} stroke="#3a2e1f" strokeWidth="1.5" />
        <circle cx="42" cy="45" r="3" fill="#3a2e1f" />
        <circle cx="58" cy="45" r="3" fill="#3a2e1f" />
        <path d="M42 56 Q50 63 58 56" fill="none" stroke="#3a2e1f" strokeWidth="2" strokeLinecap="round" />
        <circle cx="37" cy="54" r="3.5" fill="#e8806b" opacity="0.6" />
        <circle cx="63" cy="54" r="3.5" fill="#e8806b" opacity="0.6" />
      </svg>
    ),
  },

  // ----- Crescent moon --------------------------------------------------
  {
    kind: 'sky-moon',
    label: 'Crescent Moon',
    category: 'sky',
    recolorable: true,
    defaultColor: '#f5d76e',
    base: 42,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M68 18 Q40 24 40 50 Q40 76 68 82 Q46 86 32 66 Q22 50 32 34 Q46 14 68 18 Z"
          fill={color}
          stroke="#3a2e1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="46" r="3" fill="#3a2e1f" />
        <path d="M44 56 Q48 60 53 57" fill="none" stroke="#3a2e1f" strokeWidth="2" strokeLinecap="round" />
        <path d="M74 30 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2 Z" fill="#fff3c4" stroke="#3a2e1f" strokeWidth="1" strokeLinejoin="round" />
        <circle cx="80" cy="60" r="2.5" fill="#fff3c4" stroke="#3a2e1f" strokeWidth="1" />
      </svg>
    ),
  },

  // ----- Rainbow --------------------------------------------------------
  {
    kind: 'sky-rainbow',
    label: 'Rainbow',
    category: 'sky',
    recolorable: false,
    base: 56,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <g fill="none" strokeLinecap="round">
          <path d="M12 74 A38 38 0 0 1 88 74" stroke="#e0892f" strokeWidth="8" />
          <path d="M20 74 A30 30 0 0 1 80 74" stroke="#f0b429" strokeWidth="8" />
          <path d="M28 74 A22 22 0 0 1 72 74" stroke="#6fbf5a" strokeWidth="8" />
          <path d="M36 74 A14 14 0 0 1 64 74" stroke="#5aa6c4" strokeWidth="8" />
        </g>
        <g>
          <ellipse cx="16" cy="80" rx="11" ry="7" fill="#fff" stroke="#3a2e1f" strokeWidth="1.5" />
          <ellipse cx="84" cy="80" rx="11" ry="7" fill="#fff" stroke="#3a2e1f" strokeWidth="1.5" />
        </g>
      </svg>
    ),
  },

  // ----- Fluffy cloud ---------------------------------------------------
  {
    kind: 'sky-cloud-big',
    label: 'Fluffy Cloud',
    category: 'sky',
    recolorable: true,
    defaultColor: '#ffffff',
    base: 52,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M24 70 Q12 70 12 58 Q12 47 24 47 Q26 33 42 33 Q52 24 64 32 Q78 30 80 44 Q92 45 92 57 Q92 70 80 70 Z"
          fill={color}
          stroke="#3a2e1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M28 52 Q40 44 52 49" fill="none" stroke="#dfe6ea" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },

  // ----- Puffy small cloud ----------------------------------------------
  {
    kind: 'sky-cloud-small',
    label: 'Little Cloud',
    category: 'sky',
    recolorable: true,
    defaultColor: '#ffffff',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M30 64 Q20 64 20 54 Q20 45 31 46 Q34 36 46 38 Q56 32 64 42 Q76 42 76 53 Q76 64 66 64 Z"
          fill={color}
          stroke="#3a2e1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },

  // ----- Shooting star --------------------------------------------------
  {
    kind: 'sky-shooting-star',
    label: 'Shooting Star',
    category: 'sky',
    recolorable: true,
    defaultColor: '#f0b429',
    base: 44,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M16 78 Q40 60 60 40" fill="none" stroke="#9bd3e0" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        <path d="M24 72 Q44 56 58 42" fill="none" stroke="#fff3c4" strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M68 22 L74 38 L91 39 L77 49 L82 65 L68 56 L54 65 L59 49 L45 39 L62 38 Z"
          fill={color}
          stroke="#3a2e1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="68" cy="44" r="4" fill="#fff" opacity="0.5" />
      </svg>
    ),
  },

  // ----- Twinkle star ---------------------------------------------------
  {
    kind: 'sky-twinkle',
    label: 'Twinkle Star',
    category: 'sky',
    recolorable: true,
    defaultColor: '#f5d76e',
    base: 30,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M50 14 Q55 45 86 50 Q55 55 50 86 Q45 55 14 50 Q45 45 50 14 Z"
          fill={color}
          stroke="#3a2e1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="50" r="7" fill="#fff" opacity="0.45" />
        <circle cx="22" cy="22" r="2.5" fill={color} stroke="#3a2e1f" strokeWidth="1" />
        <circle cx="80" cy="78" r="2" fill={color} stroke="#3a2e1f" strokeWidth="1" />
      </svg>
    ),
  },

  // ----- Hot-air balloon ------------------------------------------------
  {
    kind: 'sky-balloon',
    label: 'Hot-Air Balloon',
    category: 'sky',
    recolorable: true,
    defaultColor: '#d64550',
    base: 50,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M50 14 Q26 14 22 42 Q20 58 38 70 L62 70 Q80 58 78 42 Q74 14 50 14 Z"
          fill={color}
          stroke="#3a2e1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M50 14 Q44 40 38 70" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.45" />
        <path d="M50 14 Q56 40 62 70" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.45" />
        <path d="M30 50 Q50 60 70 50" fill="none" stroke="#3a2e1f" strokeWidth="1.5" opacity="0.4" />
        <line x1="40" y1="70" x2="44" y2="84" stroke="#3a2e1f" strokeWidth="1.5" />
        <line x1="60" y1="70" x2="56" y2="84" stroke="#3a2e1f" strokeWidth="1.5" />
        <rect x="42" y="83" width="16" height="12" rx="3" fill="#c4a06d" stroke="#3a2e1f" strokeWidth="1.5" />
      </svg>
    ),
  },

  // ----- Kite with tail -------------------------------------------------
  {
    kind: 'sky-kite',
    label: 'Kite',
    category: 'sky',
    recolorable: true,
    defaultColor: '#3a7ca5',
    base: 44,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path
          d="M50 12 L74 42 L50 66 L26 42 Z"
          fill={color}
          stroke="#3a2e1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M50 12 L50 66" fill="none" stroke="#3a2e1f" strokeWidth="1.5" opacity="0.5" />
        <path d="M26 42 L74 42" fill="none" stroke="#3a2e1f" strokeWidth="1.5" opacity="0.5" />
        <path d="M50 12 L74 42 L50 39 Z" fill="#fff" opacity="0.25" />
        <path d="M50 66 Q56 76 48 82 Q56 88 50 96" fill="none" stroke="#3a2e1f" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M53 73 l8 -2 -3 7 Z" fill="#f0b429" stroke="#3a2e1f" strokeWidth="1" strokeLinejoin="round" />
        <path d="M44 84 l-8 2 5 5 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1" strokeLinejoin="round" />
        <path d="M54 92 l8 1 -4 6 Z" fill="#e8806b" stroke="#3a2e1f" strokeWidth="1" strokeLinejoin="round" />
      </svg>
    ),
  },

  // ----- Paper lantern on a string --------------------------------------
  {
    kind: 'sky-lantern',
    label: 'Paper Lantern',
    category: 'sky',
    recolorable: true,
    defaultColor: '#e8806b',
    base: 36,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <line x1="50" y1="4" x2="50" y2="20" stroke="#3a2e1f" strokeWidth="1.5" />
        <rect x="40" y="18" width="20" height="6" rx="2" fill="#c4a06d" stroke="#3a2e1f" strokeWidth="1.5" />
        <path
          d="M50 24 Q24 28 24 54 Q24 80 50 84 Q76 80 76 54 Q76 28 50 24 Z"
          fill={color}
          stroke="#3a2e1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M50 24 Q50 54 50 84" fill="none" stroke="#3a2e1f" strokeWidth="1" opacity="0.3" />
        <path d="M37 27 Q31 54 37 81" fill="none" stroke="#3a2e1f" strokeWidth="1" opacity="0.25" />
        <path d="M63 27 Q69 54 63 81" fill="none" stroke="#3a2e1f" strokeWidth="1" opacity="0.25" />
        <ellipse cx="50" cy="54" rx="10" ry="13" fill="#fff3c4" opacity="0.4" />
        <rect x="42" y="83" width="16" height="6" rx="2" fill="#c4a06d" stroke="#3a2e1f" strokeWidth="1.5" />
        <line x1="50" y1="89" x2="50" y2="96" stroke="#d64550" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },

  // ----- Rain cloud -----------------------------------------------------
  {
    kind: 'sky-rain-cloud',
    label: 'Rain Cloud',
    category: 'sky',
    recolorable: true,
    defaultColor: '#9bd3e0',
    base: 46,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <g stroke="#5aa6c4" strokeWidth="4" strokeLinecap="round">
          <line x1="32" y1="70" x2="28" y2="84" />
          <line x1="50" y1="72" x2="46" y2="88" />
          <line x1="68" y1="70" x2="64" y2="84" />
        </g>
        <path
          d="M28 60 Q16 60 16 49 Q16 39 27 39 Q29 26 44 26 Q53 18 64 26 Q77 25 78 38 Q90 39 90 50 Q90 60 79 60 Z"
          fill={color}
          stroke="#3a2e1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M30 46 Q42 39 53 44" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },

  // ----- Bunting / garland flags ----------------------------------------
  {
    kind: 'sky-bunting',
    label: 'Bunting Flags',
    category: 'sky',
    recolorable: false,
    base: 56,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M6 30 Q50 50 94 30" fill="none" stroke="#3a2e1f" strokeWidth="1.5" />
        <g stroke="#3a2e1f" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M12 33 L26 35 L19 50 Z" fill="#d64550" />
          <path d="M28 35 L42 38 L35 53 Z" fill="#f0b429" />
          <path d="M44 38 L58 38 L51 53 Z" fill="#6fbf5a" />
          <path d="M60 38 L74 35 L67 51 Z" fill="#5aa6c4" />
          <path d="M76 35 L90 31 L83 47 Z" fill="#9b6fb0" />
        </g>
      </svg>
    ),
  },
]
