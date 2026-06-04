import type { OutdoorSticker } from '@/decorate/outdoorKit'

const OUT = '#3a2e1f'

export const WOODLAND: OutdoorSticker[] = [
  // ---- Fox ----
  {
    kind: 'wd-fox',
    label: 'Fox',
    category: 'animals',
    recolorable: true,
    defaultColor: '#e0892f',
    base: 46,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* tail */}
        <path d="M70 72 Q92 64 90 44 Q82 56 70 60 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M86 50 Q90 44 90 44 Q82 56 78 60 Q84 56 86 50 Z" fill="#fbf3e2" />
        {/* body */}
        <path d="M34 94 Q30 64 50 60 Q70 64 66 94 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* chest */}
        <path d="M44 94 Q42 72 50 70 Q58 72 56 94 Z" fill="#fbf3e2" />
        {/* head */}
        <path d="M30 40 Q30 18 50 20 Q70 18 70 40 Q70 56 50 58 Q30 56 30 40 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* ears */}
        <path d="M30 36 L24 16 L42 26 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M70 36 L76 16 L58 26 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M31 30 L28 20 L37 25 Z" fill="#4a3b2a" />
        <path d="M69 30 L72 20 L63 25 Z" fill="#4a3b2a" />
        {/* cheeks/snout */}
        <path d="M38 44 Q50 60 62 44 Q56 56 50 56 Q44 56 38 44 Z" fill="#fbf3e2" />
        <circle cx="42" cy="40" r="3" fill={OUT} />
        <circle cx="58" cy="40" r="3" fill={OUT} />
        <path d="M50 50 L46 46 L54 46 Z" fill={OUT} />
      </svg>
    ),
  },

  // ---- Rabbit ----
  {
    kind: 'wd-rabbit',
    label: 'Rabbit',
    category: 'animals',
    recolorable: true,
    defaultColor: '#c4a06d',
    base: 40,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* ears */}
        <path d="M40 50 Q34 14 42 12 Q50 16 46 50 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M60 50 Q66 14 58 12 Q50 16 54 50 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M41 46 Q38 22 42 20 Q46 24 45 46 Z" fill="#f2a6a0" />
        <path d="M59 46 Q62 22 58 20 Q54 24 55 46 Z" fill="#f2a6a0" />
        {/* body */}
        <path d="M30 92 Q26 58 50 56 Q74 58 70 92 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* tummy */}
        <ellipse cx="50" cy="80" rx="13" ry="11" fill="#fbf3e2" />
        {/* head */}
        <circle cx="50" cy="50" r="20" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="43" cy="48" r="2.6" fill={OUT} />
        <circle cx="57" cy="48" r="2.6" fill={OUT} />
        <path d="M50 56 L47 53 L53 53 Z" fill="#c23b6b" />
        <circle cx="40" cy="55" r="3" fill="#f2a6a0" />
        <circle cx="60" cy="55" r="3" fill="#f2a6a0" />
        {/* feet */}
        <ellipse cx="38" cy="91" rx="7" ry="4" fill="#fbf3e2" stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="62" cy="91" rx="7" ry="4" fill="#fbf3e2" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },

  // ---- Hedgehog ----
  {
    kind: 'wd-hedgehog',
    label: 'Hedgehog',
    category: 'animals',
    recolorable: true,
    defaultColor: '#7d5a3a',
    base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* spiky back */}
        <path d="M16 84 Q18 40 50 38 Q86 40 86 84 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* spikes silhouette */}
        <path
          d="M18 70 L14 60 L24 64 L20 52 L31 58 L29 46 L39 54 L40 42 L49 52 L52 40 L60 51 L65 42 L70 54 L78 48 L78 60 L86 60 L82 72 Z"
          fill={color}
          stroke={OUT}
          strokeWidth="1.5"
        />
        {/* belly/face */}
        <path d="M22 90 Q22 70 50 70 Q56 70 60 74 L60 90 Z" fill="#e6c79a" stroke={OUT} strokeWidth="1.5" />
        {/* snout */}
        <path d="M58 76 Q78 74 80 84 Q78 92 60 90 Q56 84 58 76 Z" fill="#e6c79a" stroke={OUT} strokeWidth="1.5" />
        <circle cx="79" cy="84" r="3" fill={OUT} />
        <circle cx="63" cy="80" r="2.4" fill={OUT} />
        <path d="M48 86 Q52 90 56 86" fill="none" stroke={OUT} strokeWidth="1.5" strokeLinecap="round" />
        {/* foot */}
        <ellipse cx="40" cy="91" rx="6" ry="3.5" fill="#e6c79a" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },

  // ---- Fawn / Deer ----
  {
    kind: 'wd-fawn',
    label: 'Fawn',
    category: 'animals',
    recolorable: true,
    defaultColor: '#c4885a',
    base: 48,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* legs */}
        <rect x="34" y="70" width="6" height="24" rx="3" fill={color} stroke={OUT} strokeWidth="1.5" />
        <rect x="60" y="70" width="6" height="24" rx="3" fill={color} stroke={OUT} strokeWidth="1.5" />
        <rect x="34" y="88" width="6" height="6" rx="2" fill={OUT} />
        <rect x="60" y="88" width="6" height="6" rx="2" fill={OUT} />
        {/* body */}
        <ellipse cx="50" cy="64" rx="22" ry="15" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* spots */}
        <circle cx="44" cy="58" r="2" fill="#fbf3e2" />
        <circle cx="54" cy="56" r="2" fill="#fbf3e2" />
        <circle cx="58" cy="64" r="2" fill="#fbf3e2" />
        <circle cx="46" cy="66" r="2" fill="#fbf3e2" />
        {/* neck + head */}
        <path d="M64 60 Q72 40 66 30 Q60 24 52 28 Q56 44 56 58 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="64" cy="28" rx="12" ry="11" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* ears */}
        <path d="M54 24 Q48 14 54 16 Q58 18 58 24 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M74 24 Q80 14 74 16 Q70 18 70 24 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* snout patch + face */}
        <ellipse cx="68" cy="32" rx="6" ry="5" fill="#fbf3e2" />
        <circle cx="61" cy="27" r="2.2" fill={OUT} />
        <circle cx="70" cy="33" r="2" fill={OUT} />
      </svg>
    ),
  },

  // ---- Squirrel ----
  {
    kind: 'wd-squirrel',
    label: 'Squirrel',
    category: 'animals',
    recolorable: true,
    defaultColor: '#a86b3c',
    base: 42,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* big tail */}
        <path d="M58 88 Q30 92 22 64 Q18 36 40 30 Q26 44 30 62 Q34 82 58 78 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* body */}
        <path d="M48 92 Q42 64 58 56 Q74 60 70 92 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M54 90 Q52 72 60 70 Q66 74 64 90 Z" fill="#fbf3e2" />
        {/* head */}
        <circle cx="62" cy="46" r="14" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* ears */}
        <path d="M52 38 Q48 28 55 30 Q58 32 58 38 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M72 38 Q76 28 69 30 Q66 32 66 38 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="57" cy="46" r="2.4" fill={OUT} />
        <circle cx="67" cy="46" r="2.4" fill={OUT} />
        <path d="M62 52 L59 49 L65 49 Z" fill={OUT} />
        {/* paws holding acorn */}
        <circle cx="56" cy="60" r="4" fill={color} stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="50" cy="62" rx="5" ry="6" fill="#e0b06a" stroke={OUT} strokeWidth="1.5" />
        <path d="M45 58 Q50 54 55 58 Z" fill="#7d5a3a" stroke={OUT} strokeWidth="1" />
      </svg>
    ),
  },

  // ---- Owl ----
  {
    kind: 'wd-owl',
    label: 'Owl',
    category: 'animals',
    recolorable: true,
    defaultColor: '#9b6fb0',
    base: 42,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* body */}
        <path d="M22 64 Q22 24 50 22 Q78 24 78 64 Q78 92 50 94 Q22 92 22 64 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* ear tufts */}
        <path d="M30 30 L24 14 L40 24 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M70 30 L76 14 L60 24 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* tummy */}
        <path d="M34 60 Q34 44 50 44 Q66 44 66 60 Q66 80 50 82 Q34 80 34 60 Z" fill="#e7d8f0" />
        {/* wings */}
        <path d="M24 56 Q20 76 32 86 Q30 70 30 56 Z" fill="#7e5a86" stroke={OUT} strokeWidth="1.5" />
        <path d="M76 56 Q80 76 68 86 Q70 70 70 56 Z" fill="#7e5a86" stroke={OUT} strokeWidth="1.5" />
        {/* eyes */}
        <circle cx="40" cy="44" r="11" fill="#fbf3e2" stroke={OUT} strokeWidth="1.5" />
        <circle cx="60" cy="44" r="11" fill="#fbf3e2" stroke={OUT} strokeWidth="1.5" />
        <circle cx="40" cy="45" r="4.5" fill={OUT} />
        <circle cx="60" cy="45" r="4.5" fill={OUT} />
        <circle cx="42" cy="43" r="1.6" fill="#fff" />
        <circle cx="62" cy="43" r="1.6" fill="#fff" />
        {/* beak */}
        <path d="M50 50 L45 56 L55 56 Z" fill="#e0892f" stroke={OUT} strokeWidth="1.2" />
        {/* feet */}
        <path d="M42 92 L38 96 M42 92 L46 96 M58 92 L54 96 M58 92 L62 96" stroke="#e0892f" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },

  // ---- Field Mouse ----
  {
    kind: 'wd-fieldmouse',
    label: 'Field Mouse',
    category: 'animals',
    recolorable: true,
    defaultColor: '#b59a86',
    base: 30,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* tail */}
        <path d="M30 88 Q12 86 14 70 Q18 80 32 80" fill="none" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" />
        {/* body */}
        <ellipse cx="52" cy="76" rx="26" ry="18" fill={color} stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="52" cy="82" rx="16" ry="9" fill="#fbf3e2" />
        {/* ears */}
        <circle cx="50" cy="50" r="11" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="68" cy="52" r="11" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="50" cy="50" r="6" fill="#f2a6a0" />
        <circle cx="68" cy="52" r="6" fill="#f2a6a0" />
        {/* head */}
        <ellipse cx="58" cy="68" rx="15" ry="13" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="62" cy="66" r="2.4" fill={OUT} />
        <circle cx="54" cy="68" r="2.4" fill={OUT} />
        <circle cx="71" cy="70" r="2.6" fill="#c23b6b" />
        {/* whiskers */}
        <path d="M71 70 L84 66 M71 72 L84 74" stroke={OUT} strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
  },

  // ---- Raccoon ----
  {
    kind: 'wd-raccoon',
    label: 'Raccoon',
    category: 'animals',
    recolorable: false,
    base: 44,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* striped tail */}
        <path d="M64 86 Q88 82 86 58 Q84 44 72 44 Q80 52 78 62 Q76 78 60 80 Z" fill="#8a8f99" stroke={OUT} strokeWidth="1.5" />
        <path d="M83 66 Q86 60 84 52 Q78 50 76 56 Z" fill="#3a3a3a" />
        <path d="M79 78 Q70 80 64 80 Q68 74 76 72 Z" fill="#3a3a3a" />
        {/* body */}
        <path d="M32 92 Q28 62 50 58 Q72 62 68 92 Z" fill="#9ba0aa" stroke={OUT} strokeWidth="1.5" />
        <path d="M42 92 Q40 70 50 68 Q60 70 58 92 Z" fill="#d9dce0" />
        {/* head */}
        <circle cx="50" cy="44" r="20" fill="#9ba0aa" stroke={OUT} strokeWidth="1.5" />
        {/* ears */}
        <circle cx="34" cy="30" r="8" fill="#9ba0aa" stroke={OUT} strokeWidth="1.5" />
        <circle cx="66" cy="30" r="8" fill="#9ba0aa" stroke={OUT} strokeWidth="1.5" />
        <circle cx="34" cy="31" r="4" fill="#3a3a3a" />
        <circle cx="66" cy="31" r="4" fill="#3a3a3a" />
        {/* mask */}
        <path d="M30 42 Q40 34 48 42 Q44 50 38 50 Q32 50 30 42 Z" fill="#3a3a3a" />
        <path d="M70 42 Q60 34 52 42 Q56 50 62 50 Q68 50 70 42 Z" fill="#3a3a3a" />
        {/* snout */}
        <path d="M40 50 Q50 62 60 50 Q56 60 50 60 Q44 60 40 50 Z" fill="#f2efe8" />
        <circle cx="40" cy="42" r="2.6" fill="#fff" />
        <circle cx="60" cy="42" r="2.6" fill="#fff" />
        <circle cx="40" cy="42" r="1.4" fill={OUT} />
        <circle cx="60" cy="42" r="1.4" fill={OUT} />
        <path d="M50 56 L47 52 L53 52 Z" fill={OUT} />
      </svg>
    ),
  },

  // ---- Badger ----
  {
    kind: 'wd-badger',
    label: 'Badger',
    category: 'animals',
    recolorable: false,
    base: 46,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* body */}
        <path d="M20 88 Q18 60 50 56 Q82 60 80 88 Z" fill="#9ba0aa" stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="50" cy="80" rx="22" ry="12" fill="#cfd3d9" />
        {/* legs */}
        <rect x="30" y="82" width="10" height="12" rx="4" fill="#3a3a3a" />
        <rect x="60" y="82" width="10" height="12" rx="4" fill="#3a3a3a" />
        {/* head */}
        <path d="M28 40 Q28 18 50 18 Q72 18 72 40 Q72 56 50 58 Q28 56 28 40 Z" fill="#f2efe8" stroke={OUT} strokeWidth="1.5" />
        {/* ears */}
        <circle cx="34" cy="22" r="6" fill="#f2efe8" stroke={OUT} strokeWidth="1.5" />
        <circle cx="66" cy="22" r="6" fill="#f2efe8" stroke={OUT} strokeWidth="1.5" />
        {/* black face stripes */}
        <path d="M40 18 Q36 36 42 52 Q46 36 44 18 Z" fill="#3a3a3a" />
        <path d="M60 18 Q64 36 58 52 Q54 36 56 18 Z" fill="#3a3a3a" />
        <circle cx="41" cy="36" r="2.6" fill="#fff" />
        <circle cx="59" cy="36" r="2.6" fill="#fff" />
        {/* snout */}
        <path d="M50 56 L46 50 L54 50 Z" fill={OUT} />
        <path d="M44 47 Q50 53 56 47" fill="none" stroke={OUT} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },

  // ---- Songbird (bluebird) ----
  {
    kind: 'wd-songbird',
    label: 'Songbird',
    category: 'animals',
    recolorable: true,
    defaultColor: '#5aa6c4',
    base: 32,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* tail */}
        <path d="M22 70 L6 78 L20 84 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* body */}
        <path d="M24 66 Q24 38 50 36 Q72 38 74 62 Q74 82 50 84 Q28 84 24 66 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* belly */}
        <path d="M44 60 Q42 80 56 82 Q70 80 70 64 Q60 72 44 60 Z" fill="#fff3c4" />
        {/* wing */}
        <path d="M40 52 Q56 50 64 64 Q52 64 40 52 Z" fill="#3a7ca5" stroke={OUT} strokeWidth="1.5" />
        {/* head */}
        <circle cx="56" cy="44" r="6.5" fill={color} />
        <circle cx="59" cy="43" r="2.2" fill={OUT} />
        <circle cx="60" cy="42" r="0.8" fill="#fff" />
        {/* beak */}
        <path d="M62 45 L72 47 L62 49 Z" fill="#e0892f" stroke={OUT} strokeWidth="1" />
        {/* feet */}
        <path d="M46 84 L44 92 M46 84 L50 92 M58 84 L56 92 M58 84 L62 92" stroke="#e0892f" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },

  // ---- Robin ----
  {
    kind: 'wd-robin',
    label: 'Robin',
    category: 'animals',
    recolorable: false,
    base: 32,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* tail */}
        <path d="M24 66 L8 70 L22 80 Z" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
        {/* body */}
        <path d="M24 62 Q24 34 50 32 Q74 34 76 58 Q76 80 50 82 Q28 82 24 62 Z" fill="#8a6a4a" stroke={OUT} strokeWidth="1.5" />
        {/* red breast */}
        <path d="M42 50 Q40 78 56 80 Q72 78 70 56 Q58 70 42 50 Z" fill="#d64550" stroke={OUT} strokeWidth="1" />
        {/* wing */}
        <path d="M38 50 Q54 48 64 62 Q50 62 38 50 Z" fill="#6e5238" stroke={OUT} strokeWidth="1.5" />
        {/* head */}
        <circle cx="58" cy="42" r="7" fill="#8a6a4a" stroke={OUT} strokeWidth="1.5" />
        <path d="M52 44 Q58 50 64 44 Q60 40 56 40 Q53 41 52 44 Z" fill="#d64550" />
        <circle cx="61" cy="41" r="2.2" fill={OUT} />
        <circle cx="62" cy="40" r="0.8" fill="#fff" />
        <path d="M64 43 L74 45 L64 47 Z" fill="#f0b429" stroke={OUT} strokeWidth="1" />
        {/* feet */}
        <path d="M48 82 L46 90 M48 82 L52 90 M58 82 L56 90 M58 82 L62 90" stroke="#e0892f" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },

  // ---- Frog ----
  {
    kind: 'wd-frog',
    label: 'Frog',
    category: 'animals',
    recolorable: true,
    defaultColor: '#6fbf5a',
    base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* back feet */}
        <path d="M16 90 Q10 84 16 80 Q22 78 28 84 Q22 86 24 92 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M84 90 Q90 84 84 80 Q78 78 72 84 Q78 86 76 92 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* body */}
        <path d="M24 86 Q20 56 50 54 Q80 56 76 86 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="50" cy="80" rx="18" ry="11" fill="#d6f0b0" />
        {/* front feet */}
        <path d="M34 88 Q30 94 36 94 Q40 94 40 88 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M66 88 Q70 94 64 94 Q60 94 60 88 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* head */}
        <path d="M28 50 Q28 32 50 32 Q72 32 72 50 Q72 62 50 62 Q28 62 28 50 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* eyes */}
        <circle cx="38" cy="34" r="9" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="62" cy="34" r="9" fill={color} stroke={OUT} strokeWidth="1.5" />
        <circle cx="38" cy="34" r="5" fill="#fff" />
        <circle cx="62" cy="34" r="5" fill="#fff" />
        <circle cx="39" cy="35" r="2.6" fill={OUT} />
        <circle cx="61" cy="35" r="2.6" fill={OUT} />
        {/* smile */}
        <path d="M38 52 Q50 60 62 52" fill="none" stroke={OUT} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="40" cy="50" r="2.4" fill="#f2a6a0" />
        <circle cx="60" cy="50" r="2.4" fill="#f2a6a0" />
      </svg>
    ),
  },
]
