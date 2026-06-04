import type { OutdoorSticker } from '@/decorate/outdoorKit'

/**
 * Flowers batch for the outdoor Hill. Original SVG art only — no emoji anywhere.
 * Flat, friendly, rounded storybook shapes (Bluey-ish). Every piece is
 * bottom-anchored: its base sits near y=96, centred on x=50, inside a
 * 0..100 viewBox, so it "sits" on the ground when dropped.
 */
export const FLOWERS_OUT: OutdoorSticker[] = [
  // ----- Rose -----------------------------------------------------------
  {
    kind: 'flw-rose',
    label: 'Rose',
    category: 'flowers',
    recolorable: true,
    defaultColor: '#d64550',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M52 96 Q50 70 50 52" fill="none" stroke="#4d8c4a" strokeWidth="4" strokeLinecap="round" />
        <path d="M51 74 Q34 70 30 56 Q46 58 51 72 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        <path d="M50 66 Q68 64 72 50 Q54 50 50 64 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        <circle cx="50" cy="38" r="22" fill={color} stroke="#3a2e1f" strokeWidth="1.5" />
        <path d="M50 22 Q64 28 60 42 Q66 30 50 24 Z" fill="#fff" opacity="0.25" />
        <path d="M50 50 Q38 44 42 34 Q46 28 54 30 Q62 34 58 44 Q54 50 50 50 Z" fill="#fff" opacity="0.3" />
        <circle cx="50" cy="38" r="8" fill="#fff" opacity="0.35" />
      </svg>
    ),
  },

  // ----- Daisy ----------------------------------------------------------
  {
    kind: 'flw-daisy',
    label: 'Daisy',
    category: 'flowers',
    recolorable: false,
    base: 32,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M51 96 Q49 64 50 44" fill="none" stroke="#4d8c4a" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 70 Q34 66 30 54 Q46 56 50 68 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <ellipse
            key={a}
            cx="50"
            cy="22"
            rx="7"
            ry="14"
            fill="#fff"
            stroke="#3a2e1f"
            strokeWidth="1.5"
            transform={`rotate(${a} 50 40)`}
          />
        ))}
        <circle cx="50" cy="40" r="9" fill="#f0b429" stroke="#3a2e1f" strokeWidth="1.5" />
      </svg>
    ),
  },

  // ----- Sunflower ------------------------------------------------------
  {
    kind: 'flw-sunflower',
    label: 'Sunflower',
    category: 'flowers',
    recolorable: false,
    base: 46,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M51 96 Q49 70 50 48" fill="none" stroke="#4d8c4a" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 76 Q30 72 26 56 Q46 58 50 74 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        <path d="M50 64 Q72 62 76 46 Q54 48 50 62 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
          <ellipse
            key={a}
            cx="50"
            cy="14"
            rx="6"
            ry="13"
            fill="#f0b429"
            stroke="#3a2e1f"
            strokeWidth="1.5"
            transform={`rotate(${a} 50 36)`}
          />
        ))}
        <circle cx="50" cy="36" r="14" fill="#7d5a3a" stroke="#3a2e1f" strokeWidth="1.5" />
        <circle cx="50" cy="36" r="9" fill="#5c3f28" />
      </svg>
    ),
  },

  // ----- Poppy ----------------------------------------------------------
  {
    kind: 'flw-poppy',
    label: 'Poppy',
    category: 'flowers',
    recolorable: true,
    defaultColor: '#e8806b',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M50 96 Q50 68 50 46" fill="none" stroke="#4d8c4a" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 78 Q66 74 70 62 Q52 64 50 76 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        <path d="M50 46 Q26 40 28 24 Q40 14 50 26 Q60 14 72 24 Q74 40 50 46 Z" fill={color} stroke="#3a2e1f" strokeWidth="1.5" />
        <path d="M50 46 Q42 34 50 22 Q58 34 50 46 Z" fill="#fff" opacity="0.25" />
        <circle cx="50" cy="34" r="6" fill="#3a3a3a" />
        <circle cx="47" cy="32" r="1.6" fill="#5c5c5c" />
        <circle cx="53" cy="32" r="1.6" fill="#5c5c5c" />
        <circle cx="50" cy="36" r="1.6" fill="#5c5c5c" />
      </svg>
    ),
  },

  // ----- Bluebell -------------------------------------------------------
  {
    kind: 'flw-bluebell',
    label: 'Bluebell',
    category: 'flowers',
    recolorable: true,
    defaultColor: '#5aa6c4',
    base: 32,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M52 96 Q46 60 44 30" fill="none" stroke="#4d8c4a" strokeWidth="4" strokeLinecap="round" />
        <Bell cx={44} cy={30} color={color} />
        <Bell cx={60} cy={44} color={color} />
        <Bell cx={50} cy={56} color={color} />
        <Bell cx={64} cy={64} color={color} />
      </svg>
    ),
  },

  // ----- Lavender sprig -------------------------------------------------
  {
    kind: 'flw-lavender',
    label: 'Lavender',
    category: 'flowers',
    recolorable: true,
    defaultColor: '#9b6fb0',
    base: 32,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M50 96 Q50 60 50 40" fill="none" stroke="#4d8c4a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M50 70 Q40 66 38 58" fill="none" stroke="#4d8c4a" strokeWidth="3" strokeLinecap="round" />
        <path d="M50 78 Q60 74 62 66" fill="none" stroke="#4d8c4a" strokeWidth="3" strokeLinecap="round" />
        {[
          [50, 14], [46, 22], [54, 22], [48, 30], [52, 30],
          [47, 38], [53, 38], [49, 46], [51, 46],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="5" fill={color} stroke="#3a2e1f" strokeWidth="1.4" />
        ))}
        {[[38, 50], [62, 58]].map(([cx, cy], i) => (
          <circle key={`b${i}`} cx={cx} cy={cy} r="4.5" fill={color} stroke="#3a2e1f" strokeWidth="1.4" />
        ))}
      </svg>
    ),
  },

  // ----- Daffodil -------------------------------------------------------
  {
    kind: 'flw-daffodil',
    label: 'Daffodil',
    category: 'flowers',
    recolorable: false,
    base: 36,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M50 96 Q50 66 50 42" fill="none" stroke="#4d8c4a" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 72 Q34 70 30 56 Q46 58 50 70 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        {[18, 90, 162, 234, 306].map((a) => (
          <ellipse
            key={a}
            cx="50"
            cy="18"
            rx="8"
            ry="14"
            fill="#f5d76e"
            stroke="#3a2e1f"
            strokeWidth="1.5"
            transform={`rotate(${a} 50 38)`}
          />
        ))}
        <circle cx="50" cy="38" r="11" fill="#e0892f" stroke="#3a2e1f" strokeWidth="1.5" />
        <circle cx="50" cy="38" r="6.5" fill="#f0b429" />
      </svg>
    ),
  },

  // ----- Cherry-blossom sprig ------------------------------------------
  {
    kind: 'flw-cherry-blossom',
    label: 'Cherry Blossom',
    category: 'flowers',
    recolorable: false,
    base: 38,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M50 96 Q52 64 54 40" fill="none" stroke="#7d5a3a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M54 64 Q40 58 32 48" fill="none" stroke="#7d5a3a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M53 50 Q66 44 74 36" fill="none" stroke="#7d5a3a" strokeWidth="3.5" strokeLinecap="round" />
        <Blossom cx={54} cy={36} r={11} />
        <Blossom cx={30} cy={44} r={9} />
        <Blossom cx={76} cy={32} r={9} />
        <Blossom cx={40} cy={20} r={8} />
      </svg>
    ),
  },

  // ----- Clover patch ---------------------------------------------------
  {
    kind: 'flw-clover',
    label: 'Clover',
    category: 'flowers',
    recolorable: false,
    base: 32,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M34 96 Q34 78 34 64" fill="none" stroke="#4d8c4a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M64 96 Q66 76 66 62" fill="none" stroke="#4d8c4a" strokeWidth="3.5" strokeLinecap="round" />
        <Clover cx={34} cy={56} r={8} />
        <Clover cx={66} cy={54} r={9} />
        <Clover cx={50} cy={46} r={10} />
      </svg>
    ),
  },

  // ----- Pansy ----------------------------------------------------------
  {
    kind: 'flw-pansy',
    label: 'Pansy',
    category: 'flowers',
    recolorable: true,
    defaultColor: '#7e5a86',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M50 96 Q50 70 50 50" fill="none" stroke="#4d8c4a" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 80 Q35 76 32 64 Q46 66 50 78 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        <ellipse cx="34" cy="32" rx="13" ry="12" fill={color} stroke="#3a2e1f" strokeWidth="1.5" />
        <ellipse cx="66" cy="32" rx="13" ry="12" fill={color} stroke="#3a2e1f" strokeWidth="1.5" />
        <ellipse cx="38" cy="48" rx="13" ry="11" fill="#f0b429" stroke="#3a2e1f" strokeWidth="1.5" />
        <ellipse cx="62" cy="48" rx="13" ry="11" fill="#f0b429" stroke="#3a2e1f" strokeWidth="1.5" />
        <ellipse cx="50" cy="36" rx="11" ry="11" fill="#fff3c4" stroke="#3a2e1f" strokeWidth="1.5" />
        <path d="M50 36 Q44 46 50 52 Q56 46 50 36 Z" fill="#7e5a86" />
        <circle cx="50" cy="36" r="3.5" fill="#e0892f" />
      </svg>
    ),
  },

  // ----- Marigold -------------------------------------------------------
  {
    kind: 'flw-marigold',
    label: 'Marigold',
    category: 'flowers',
    recolorable: true,
    defaultColor: '#e0892f',
    base: 34,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M50 96 Q50 70 50 46" fill="none" stroke="#4d8c4a" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 74 Q66 70 70 58 Q52 60 50 72 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
          <ellipse
            key={`o${a}`}
            cx="50"
            cy="16"
            rx="7"
            ry="11"
            fill={color}
            stroke="#3a2e1f"
            strokeWidth="1.3"
            transform={`rotate(${a} 50 36)`}
          />
        ))}
        {[20, 60, 100, 140, 180, 220, 260, 300, 340].map((a) => (
          <ellipse
            key={`i${a}`}
            cx="50"
            cy="24"
            rx="6"
            ry="9"
            fill="#f0b429"
            stroke="#3a2e1f"
            strokeWidth="1.2"
            transform={`rotate(${a} 50 36)`}
          />
        ))}
        <circle cx="50" cy="36" r="6" fill="#c4711f" stroke="#3a2e1f" strokeWidth="1.3" />
      </svg>
    ),
  },

  // ----- Lily -----------------------------------------------------------
  {
    kind: 'flw-lily',
    label: 'Lily',
    category: 'flowers',
    recolorable: true,
    defaultColor: '#f2a6a0',
    base: 36,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        <path d="M50 96 Q50 68 50 46" fill="none" stroke="#4d8c4a" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 78 Q33 76 28 60 Q46 62 50 76 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        <path d="M50 70 Q70 68 76 52 Q54 54 50 68 Z" fill="#6fbf5a" stroke="#3a2e1f" strokeWidth="1.5" />
        {[0, 72, 144, 216, 288].map((a) => (
          <path
            key={a}
            d="M50 40 Q42 18 50 6 Q58 18 50 40 Z"
            fill={color}
            stroke="#3a2e1f"
            strokeWidth="1.5"
            transform={`rotate(${a} 50 40)`}
          />
        ))}
        {[36, 108, 180, 252, 324].map((a) => (
          <line
            key={`st${a}`}
            x1="50"
            y1="40"
            x2="50"
            y2="20"
            stroke="#c23b6b"
            strokeWidth="1.6"
            strokeLinecap="round"
            transform={`rotate(${a} 50 40)`}
          />
        ))}
        {[36, 108, 180, 252, 324].map((a) => (
          <circle
            key={`an${a}`}
            cx="50"
            cy="20"
            r="2.4"
            fill="#e0892f"
            transform={`rotate(${a} 50 40)`}
          />
        ))}
        <circle cx="50" cy="40" r="4" fill="#f0b429" stroke="#3a2e1f" strokeWidth="1.3" />
      </svg>
    ),
  },
]

// --- Small private helpers (pure, no state) --------------------------------

function Bell({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <g>
      <path
        d={`M${cx - 6} ${cy} Q${cx - 7} ${cy + 11} ${cx} ${cy + 13} Q${cx + 7} ${cy + 11} ${cx + 6} ${cy} Q${cx} ${cy - 3} ${cx - 6} ${cy} Z`}
        fill={color}
        stroke="#3a2e1f"
        strokeWidth="1.5"
      />
      <path d={`M${cx - 4} ${cy + 12} Q${cx} ${cy + 16} ${cx + 4} ${cy + 12}`} fill="none" stroke="#3a2e1f" strokeWidth="1.3" />
    </g>
  )
}

function Blossom({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx={cx}
          cy={cy - r * 0.75}
          rx={r * 0.5}
          ry={r * 0.75}
          fill="#f2a6a0"
          stroke="#3a2e1f"
          strokeWidth="1.3"
          transform={`rotate(${a} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.3} fill="#c23b6b" />
    </g>
  )
}

function Clover({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      {[0, 120, 240].map((a) => (
        <path
          key={a}
          d={`M${cx} ${cy} Q${cx - r * 0.7} ${cy - r * 1.1} ${cx} ${cy - r * 1.4} Q${cx + r * 0.7} ${cy - r * 1.1} ${cx} ${cy} Z`}
          fill="#6fbf5a"
          stroke="#3a2e1f"
          strokeWidth="1.3"
          transform={`rotate(${a} ${cx} ${cy})`}
        />
      ))}
    </g>
  )
}
