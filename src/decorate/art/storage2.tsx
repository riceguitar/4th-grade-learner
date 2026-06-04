import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * STORAGE2 — a SECOND, sweeter set of Bluey-inspired flat-vector storage pieces
 * for a snug, fairy-tale dollhouse: open ladder shelves, a curvy vanity, a
 * cottage armoire, a blanket ladder, a coat tree, an apothecary chest, a little
 * treasure chest and more. All recolorable via p.color, bottom-anchored so the
 * floor pieces "sit". Every `kind` ends in '-b' so it never clashes with set one.
 *
 * House conventions (shared with storage.tsx):
 *  - ONE flat fill per shape (p.color for the body); a darker shade for depth and
 *    a ~2-3px darker-shade outline for gentle definition.
 *  - Fixed warm accents (knobs, books, fabric, foliage) in cheerful fixed hues.
 *  - Generous corner radii everywhere for the friendly, rounded look.
 */

/** Darken a hex color toward black by `amt` (0..1) — used for outlines/shading. */
function shade(hex: string, amt: number): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h.split('').map((c) => c + c).join('')
      : h.padEnd(6, '0').slice(0, 6)
  const r = Math.round(parseInt(n.slice(0, 2), 16) * (1 - amt))
  const g = Math.round(parseInt(n.slice(2, 4), 16) * (1 - amt))
  const b = Math.round(parseInt(n.slice(4, 6), 16) * (1 - amt))
  const to = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}
/** Lighten a hex color toward white by `amt` (0..1) — used for soft highlights. */
function tint(hex: string, amt: number): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h.split('').map((c) => c + c).join('')
      : h.padEnd(6, '0').slice(0, 6)
  const r = Math.round(parseInt(n.slice(0, 2), 16) + (255 - parseInt(n.slice(0, 2), 16)) * amt)
  const g = Math.round(parseInt(n.slice(2, 4), 16) + (255 - parseInt(n.slice(2, 4), 16)) * amt)
  const b = Math.round(parseInt(n.slice(4, 6), 16) + (255 - parseInt(n.slice(4, 6), 16)) * amt)
  const to = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

// Fixed warm accent palette (knobs, books, fabric, foliage) — not recolorable.
const WOOD = '#a9744f'
const WOOD_D = '#8a5d3e'
const BRASS = '#f0b429'
const BRASS_D = '#c8941a'
const CREAM = '#fff3e0'
const LEAF = '#86c06a'
const LEAF_D = '#6fae54'
const ROSE = '#e7a6c4'
const SKY = '#5aa6c4'

export const STORAGE2: RoomStickerDef[] = [
  // 1) OPEN LADDER SHELF — tall airy A-frame with graduated open shelves.
  {
    kind: 'storage-openladdershelf-b',
    label: 'Ladder Shelf',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 108,
    h: 150,
    render: (p) => {
      const o = shade(p.color, 0.32)
      const ledge = tint(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 108 150">
          {/* two splayed side posts */}
          <rect x="16" y="10" width="9" height="132" rx="4.5" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(6 20 76)" />
          <rect x="83" y="10" width="9" height="132" rx="4.5" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(-6 88 76)" />
          {/* four graduated shelves, widest at the floor */}
          {[
            { y: 34, x: 32, w: 44 },
            { y: 66, x: 27, w: 54 },
            { y: 98, x: 22, w: 64 },
            { y: 130, x: 17, w: 74 },
          ].map((s, i) => (
            <rect key={i} x={s.x} y={s.y} width={s.w} height="8" rx="4" fill={ledge} stroke={o} strokeWidth="2" />
          ))}
          {/* top shelf: tiny succulent */}
          <rect x="46" y="22" width="14" height="12" rx="3" fill={ROSE} />
          <ellipse cx="53" cy="20" rx="9" ry="8" fill={LEAF} />
          <ellipse cx="49" cy="17" rx="4" ry="5" fill={LEAF_D} />
          {/* second shelf: leaning books */}
          <rect x="34" y="52" width="8" height="14" rx="2" fill="#d6604d" />
          <rect x="42" y="50" width="8" height="16" rx="2" fill={BRASS} />
          <rect x="50" y="54" width="8" height="12" rx="2" fill={SKY} transform="rotate(9 54 60)" />
          {/* third shelf: a jar */}
          <rect x="30" y="84" width="16" height="14" rx="4" fill={CREAM} opacity="0.92" stroke={o} strokeWidth="1.2" />
          <rect x="32" y="80" width="12" height="5" rx="2" fill={BRASS} />
          <circle cx="66" cy="91" r="7" fill={ROSE} />
          {/* bottom shelf: folded blanket */}
          <rect x="26" y="118" width="40" height="12" rx="4" fill={SKY} stroke={shade(SKY, 0.22)} strokeWidth="1.5" />
          <rect x="26" y="122" width="40" height="4" rx="2" fill={CREAM} opacity="0.5" />
        </svg>
      )
    },
  },

  // 2) CORNER SHELF — quarter-round corner stand with tiered curved shelves.
  {
    kind: 'storage-cornershelf-b',
    label: 'Corner Shelf',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 96,
    h: 150,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const ledge = tint(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 150">
          {/* back corner post */}
          <rect x="10" y="10" width="9" height="132" rx="4.5" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* curved quarter shelves fanning out */}
          {[28, 62, 96, 130].map((y, i) => (
            <path
              key={y}
              d={`M14 ${y} Q${48 + i * 6} ${y - 4} ${64 + i * 8} ${y + 8} L${64 + i * 8} ${y + 16} Q${48 + i * 6} ${y + 6} 14 ${y + 10} Z`}
              fill={ledge}
              stroke={o}
              strokeWidth="2"
            />
          ))}
          {/* a few treasures on the curves */}
          <ellipse cx="40" cy="24" rx="9" ry="8" fill={LEAF} />
          <ellipse cx="36" cy="21" rx="4" ry="5" fill={LEAF_D} />
          <rect x="46" y="60" width="7" height="14" rx="2" fill="#d6604d" />
          <rect x="54" y="58" width="7" height="16" rx="2" fill={BRASS} />
          <circle cx="50" cy="98" r="8" fill={ROSE} />
          <rect x="44" y="130" width="22" height="10" rx="3" fill={SKY} />
          {/* foot */}
          <rect x="10" y="140" width="56" height="8" rx="4" fill={o} />
        </svg>
      )
    },
  },

  // 3) CUBE STORAGE WITH BINS — 2x2 cube unit, fabric bins + a peeking toy.
  {
    kind: 'storage-cubebins-b',
    label: 'Cube Storage',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 122,
    h: 124,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const hole = shade(p.color, 0.16)
      const bins = ['#d6604d', SKY, ROSE, LEAF]
      const cells = [
        { x: 12, y: 12 },
        { x: 64, y: 12 },
        { x: 12, y: 64 },
        { x: 64, y: 64 },
      ]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 122 124">
          {/* frame */}
          <rect x="6" y="6" width="110" height="106" rx="9" fill={p.color} stroke={o} strokeWidth="3" />
          {/* centre cross divider */}
          <rect x="58" y="10" width="6" height="98" rx="3" fill={p.color} stroke={o} strokeWidth="1.5" />
          <rect x="10" y="56" width="102" height="6" rx="3" fill={p.color} stroke={o} strokeWidth="1.5" />
          {/* four holes */}
          {cells.map((c, i) => (
            <rect key={i} x={c.x} y={c.y} width="46" height="44" rx="5" fill={hole} />
          ))}
          {/* fabric bins in three of them */}
          <rect x="16" y="18" width="38" height="36" rx="5" fill={bins[0]} />
          <rect x="20" y="22" width="30" height="5" rx="2.5" fill={CREAM} opacity="0.55" />
          <rect x="68" y="18" width="38" height="36" rx="5" fill={bins[1]} />
          <rect x="72" y="22" width="30" height="5" rx="2.5" fill={CREAM} opacity="0.55" />
          <rect x="16" y="70" width="38" height="36" rx="5" fill={bins[2]} />
          <rect x="20" y="74" width="30" height="5" rx="2.5" fill={CREAM} opacity="0.55" />
          {/* open cube top-right has a teddy peeking */}
          <circle cx="87" cy="86" r="11" fill={WOOD} />
          <circle cx="81" cy="80" r="4" fill={WOOD} />
          <circle cx="93" cy="80" r="4" fill={WOOD} />
          <circle cx="83" cy="86" r="1.6" fill={WOOD_D} />
          <circle cx="91" cy="86" r="1.6" fill={WOOD_D} />
          {/* feet */}
          <rect x="14" y="110" width="12" height="9" rx="3" fill={o} />
          <rect x="96" y="110" width="12" height="9" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 4) VANITY DRESSER — curvy dressing table with oval mirror + heart stool.
  {
    kind: 'storage-vanity-b',
    label: 'Vanity',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 116,
    h: 150,
    render: (p) => {
      const o = shade(p.color, 0.28)
      const door = tint(p.color, 0.1)
      const glass = '#cfeaf2'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 150">
          {/* oval mirror frame */}
          <ellipse cx="58" cy="40" rx="34" ry="38" fill={p.color} stroke={o} strokeWidth="3" />
          <ellipse cx="58" cy="40" rx="26" ry="30" fill={glass} />
          {/* mirror sparkle */}
          <path d="M48 26 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" fill={CREAM} opacity="0.85" />
          {/* little crown bow on top */}
          <circle cx="58" cy="4" r="4" fill={BRASS} />
          {/* table top */}
          <rect x="10" y="84" width="96" height="10" rx="5" fill={tint(p.color, 0.16)} stroke={o} strokeWidth="3" />
          {/* two drawer towers + open knee space */}
          <rect x="12" y="92" width="30" height="44" rx="7" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="74" y="92" width="30" height="44" rx="7" fill={p.color} stroke={o} strokeWidth="3" />
          {[98, 116].map((y) => (
            <g key={`l${y}`}>
              <rect x="17" y={y} width="20" height="14" rx="4" fill={door} stroke={o} strokeWidth="2" />
              <circle cx="27" cy={y + 7} r="2.6" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
            </g>
          ))}
          {[98, 116].map((y) => (
            <g key={`r${y}`}>
              <rect x="79" y={y} width="20" height="14" rx="4" fill={door} stroke={o} strokeWidth="2" />
              <circle cx="89" cy={y + 7} r="2.6" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
            </g>
          ))}
          {/* heart-shaped stool tucked in the knee space */}
          <path d="M58 124 q-7 -8 -13 -2 q-5 6 13 16 q18 -10 13 -16 q-6 -6 -13 2 z" fill={ROSE} stroke={o} strokeWidth="2" />
          <rect x="50" y="138" width="4" height="9" rx="2" fill={o} />
          <rect x="62" y="138" width="4" height="9" rx="2" fill={o} />
          {/* perfume bottle on the top */}
          <rect x="50" y="78" width="8" height="8" rx="2" fill={SKY} />
          <rect x="52" y="74" width="4" height="4" rx="1" fill={BRASS} />
        </svg>
      )
    },
  },

  // 5) ARMOIRE — cottage wardrobe with arched doors + carved heart vents.
  {
    kind: 'storage-armoire-b',
    label: 'Armoire',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 108,
    h: 152,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const door = tint(p.color, 0.08)
      const arch = shade(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 108 152">
          {/* scalloped cornice */}
          <path d="M8 18 Q8 6 20 6 L88 6 Q100 6 100 18 L100 22 L8 22 Z" fill={tint(p.color, 0.18)} stroke={o} strokeWidth="3" />
          {/* body */}
          <rect x="12" y="18" width="84" height="118" rx="9" fill={p.color} stroke={o} strokeWidth="3" />
          {/* two arched doors */}
          <path d="M18 50 Q18 26 35 26 Q52 26 52 50 L52 128 L18 128 Z" fill={door} stroke={o} strokeWidth="2" />
          <path d="M56 50 Q56 26 73 26 Q90 26 90 50 L90 128 L56 128 Z" fill={door} stroke={o} strokeWidth="2" />
          {/* carved heart vents near the top of each door */}
          <path d="M35 40 q-3 -4 -6 -1 q-2 3 6 8 q8 -5 6 -8 q-3 -3 -6 1 z" fill={arch} />
          <path d="M73 40 q-3 -4 -6 -1 q-2 3 6 8 q8 -5 6 -8 q-3 -3 -6 1 z" fill={arch} />
          {/* centre-seam knobs */}
          <circle cx="49" cy="86" r="3.2" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          <circle cx="59" cy="86" r="3.2" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          {/* little curved feet */}
          <path d="M18 136 q-4 8 4 13 l8 0 q-6 -6 -2 -13 z" fill={o} />
          <path d="M90 136 q4 8 -4 13 l-8 0 q6 -6 2 -13 z" fill={o} />
        </svg>
      )
    },
  },

  // 6) BLANKET LADDER — leaning decorative ladder draped with cozy blankets.
  {
    kind: 'storage-blanketladder-b',
    label: 'Blanket Ladder',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 92,
    h: 152,
    render: (p) => {
      const o = shade(p.color, 0.32)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 152">
          {/* two leaning rails */}
          <rect x="22" y="6" width="8" height="142" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(5 26 77)" />
          <rect x="62" y="6" width="8" height="142" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(5 66 77)" />
          {/* rungs */}
          {[30, 62, 94, 126].map((y) => (
            <rect key={y} x="26" y={y} width="42" height="6" rx="3" fill={p.color} stroke={o} strokeWidth="1.5" />
          ))}
          {/* draped blanket on rung 1 (rose) */}
          <path d="M28 30 q10 4 22 0 l-2 26 q-9 3 -18 0 z" fill={ROSE} stroke={shade(ROSE, 0.2)} strokeWidth="1.5" />
          {/* fringe */}
          {[31, 36, 41, 46].map((x) => (
            <line key={x} x1={x} y1="55" x2={x} y2="60" stroke={shade(ROSE, 0.2)} strokeWidth="1.5" />
          ))}
          {/* draped blanket on rung 3 (sky, plaid) */}
          <path d="M30 94 q10 4 22 0 l-2 26 q-9 3 -18 0 z" fill={SKY} stroke={shade(SKY, 0.2)} strokeWidth="1.5" />
          <line x1="30" y1="106" x2="51" y2="106" stroke={CREAM} strokeWidth="1.5" opacity="0.6" />
          <line x1="40" y1="96" x2="39" y2="120" stroke={CREAM} strokeWidth="1.5" opacity="0.6" />
        </svg>
      )
    },
  },

  // 7) HAT RACK — wall row of pegs with a sunhat, beret + scarf (wall piece).
  {
    kind: 'storage-hatrack-b',
    label: 'Hat Rack',
    category: 'storage',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 116,
    h: 78,
    render: (p) => {
      const o = shade(p.color, 0.32)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 78">
          {/* mounting board */}
          <rect x="8" y="14" width="100" height="14" rx="7" fill={p.color} stroke={o} strokeWidth="3" />
          {/* pegs */}
          {[22, 46, 70, 94].map((x) => (
            <g key={x}>
              <rect x={x - 2} y="26" width="4" height="12" rx="2" fill={shade(p.color, 0.18)} />
              <circle cx={x} cy="40" r="4" fill={tint(p.color, 0.14)} stroke={o} strokeWidth="1.5" />
            </g>
          ))}
          {/* sunhat on peg 1 */}
          <ellipse cx="22" cy="56" rx="18" ry="6" fill={BRASS} stroke={BRASS_D} strokeWidth="1.5" />
          <path d="M14 56 q8 -16 16 0 z" fill={tint(BRASS, 0.12)} stroke={BRASS_D} strokeWidth="1.2" />
          <rect x="14" y="51" width="16" height="4" rx="2" fill={ROSE} />
          {/* beret on peg 2 */}
          <ellipse cx="46" cy="50" rx="11" ry="7" fill="#d6604d" stroke={shade('#d6604d', 0.25)} strokeWidth="1.5" />
          <circle cx="46" cy="42" r="2" fill={shade('#d6604d', 0.25)} />
          {/* scarf on peg 3 */}
          <path d="M64 44 q6 6 12 0 l-2 28 -3 -16 -3 16 -2 -28 z" fill={SKY} stroke={shade(SKY, 0.22)} strokeWidth="1.2" />
          {/* tote on peg 4 */}
          <rect x="86" y="46" width="16" height="16" rx="3" fill={LEAF} stroke={LEAF_D} strokeWidth="1.5" />
          <path d="M90 46 q4 -8 8 0" fill="none" stroke={LEAF_D} strokeWidth="2" />
        </svg>
      )
    },
  },

  // 8) COAT TREE — standing pole tree with curling pegs + a hung coat & hat.
  {
    kind: 'storage-coattree-b',
    label: 'Coat Tree',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 86,
    h: 152,
    render: (p) => {
      const o = shade(p.color, 0.32)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 152">
          {/* base */}
          <ellipse cx="43" cy="140" rx="26" ry="8" fill={shade(p.color, 0.18)} stroke={o} strokeWidth="2.5" />
          <ellipse cx="43" cy="138" rx="14" ry="5" fill={p.color} />
          {/* central pole */}
          <rect x="39" y="14" width="8" height="124" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* knob top */}
          <circle cx="43" cy="12" r="7" fill={tint(p.color, 0.16)} stroke={o} strokeWidth="2.5" />
          {/* curling pegs */}
          <path d="M43 30 q-22 -2 -24 12" fill="none" stroke={p.color} strokeWidth="6" strokeLinecap="round" />
          <path d="M43 38 q22 -2 24 12" fill="none" stroke={p.color} strokeWidth="6" strokeLinecap="round" />
          <path d="M43 54 q-18 0 -20 10" fill="none" stroke={p.color} strokeWidth="5" strokeLinecap="round" />
          {/* hung coat on left peg */}
          <path d="M19 44 q-8 4 -10 16 l4 36 q9 4 18 0 l3 -36 q-3 -12 -9 -16 z" fill={ROSE} stroke={shade(ROSE, 0.2)} strokeWidth="1.5" />
          <circle cx="19" cy="56" r="2" fill={CREAM} />
          <circle cx="22" cy="72" r="2" fill={CREAM} />
          {/* sunhat on right peg */}
          <ellipse cx="67" cy="56" rx="14" ry="5" fill={BRASS} stroke={BRASS_D} strokeWidth="1.5" />
          <path d="M60 56 q7 -12 14 0 z" fill={tint(BRASS, 0.12)} stroke={BRASS_D} strokeWidth="1.2" />
        </svg>
      )
    },
  },

  // 9) BOOK NOOK — cozy reading cubby with arched opening, cushion + books.
  {
    kind: 'storage-booknook-b',
    label: 'Book Nook',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 124,
    h: 132,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const inner = shade(p.color, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 124 132">
          {/* outer box */}
          <rect x="8" y="8" width="108" height="116" rx="11" fill={p.color} stroke={o} strokeWidth="3" />
          {/* arched reading recess */}
          <path d="M30 116 L30 60 Q30 28 62 28 Q94 28 94 60 L94 116 Z" fill={inner} />
          {/* side book columns inside the arch frame */}
          <rect x="14" y="40" width="7" height="76" rx="2" fill="#d6604d" />
          <rect x="14" y="40" width="7" height="22" rx="2" fill={BRASS} />
          <rect x="103" y="40" width="7" height="76" rx="2" fill={LEAF} />
          <rect x="103" y="86" width="7" height="30" rx="2" fill={ROSE} />
          {/* a row of books on the recess floor */}
          <rect x="40" y="98" width="7" height="16" rx="2" fill={ROSE} />
          <rect x="48" y="94" width="7" height="20" rx="2" fill={BRASS} />
          <rect x="56" y="100" width="7" height="14" rx="2" fill="#d6604d" />
          {/* round cushion in the nook */}
          <ellipse cx="76" cy="108" rx="16" ry="9" fill={ROSE} stroke={shade(ROSE, 0.2)} strokeWidth="1.5" />
          <circle cx="76" cy="106" r="2.2" fill={CREAM} />
          {/* little hanging star garland across the arch */}
          <path d="M34 50 Q62 40 90 50" fill="none" stroke={CREAM} strokeWidth="1.4" opacity="0.7" />
          <polygon points="48,48 50,52 54,52 51,55 52,59 48,57 44,59 45,55 42,52 46,52" fill={BRASS} />
          <polygon points="76,48 78,52 82,52 79,55 80,59 76,57 72,59 73,55 70,52 74,52" fill={BRASS} />
          {/* feet */}
          <rect x="16" y="122" width="12" height="9" rx="3" fill={o} />
          <rect x="96" y="122" width="12" height="9" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 10) APOTHECARY DRAWERS — grid of many tiny labelled drawers + ring pulls.
  {
    kind: 'storage-apothecary-b',
    label: 'Apothecary Chest',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 124,
    h: 132,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const drawer = tint(p.color, 0.1)
      const cols = [14, 50, 86]
      const rows = [22, 50, 78]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 124 132">
          {/* top lip */}
          <rect x="6" y="8" width="112" height="10" rx="5" fill={tint(p.color, 0.16)} stroke={o} strokeWidth="3" />
          {/* body */}
          <rect x="10" y="14" width="104" height="106" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* 3x3 little drawers */}
          {rows.map((y) =>
            cols.map((x) => (
              <g key={`${x}-${y}`}>
                <rect x={x} y={y} width="30" height="24" rx="4" fill={drawer} stroke={o} strokeWidth="1.8" />
                {/* paper label */}
                <rect x={x + 7} y={y + 5} width="16" height="6" rx="2" fill={CREAM} opacity="0.9" />
                {/* ring pull */}
                <circle cx={x + 15} cy={y + 17} r="3" fill="none" stroke={BRASS} strokeWidth="2" />
              </g>
            )),
          )}
          {/* feet */}
          <rect x="16" y="118" width="12" height="10" rx="3" fill={o} />
          <rect x="96" y="118" width="12" height="10" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 11) TREASURE CHEST — rounded pirate chest, gold bands + spilling jewels.
  {
    kind: 'storage-treasurechest-b',
    label: 'Treasure Chest',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 118,
    h: 86,
    render: (p) => {
      const o = shade(p.color, 0.32)
      const lid = tint(p.color, 0.1)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 118 86">
          {/* body */}
          <rect x="10" y="40" width="98" height="38" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* open domed lid tilted back */}
          <path d="M12 42 Q12 14 59 14 Q106 14 106 42 Z" fill={lid} stroke={o} strokeWidth="3" />
          {/* lid inner shadow */}
          <path d="M20 40 Q20 22 59 22 Q98 22 98 40 Z" fill={shade(p.color, 0.18)} />
          {/* gold bands */}
          <rect x="30" y="16" width="7" height="62" rx="2" fill={BRASS} stroke={BRASS_D} strokeWidth="1.5" />
          <rect x="81" y="16" width="7" height="62" rx="2" fill={BRASS} stroke={BRASS_D} strokeWidth="1.5" />
          {/* spilling jewels + coins */}
          <circle cx="50" cy="40" r="5" fill={ROSE} />
          <circle cx="62" cy="42" r="5" fill={SKY} />
          <circle cx="56" cy="36" r="4" fill={LEAF} />
          <circle cx="46" cy="54" r="5" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          <circle cx="68" cy="56" r="5" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          {/* front clasp */}
          <rect x="52" y="46" width="14" height="12" rx="2" fill={BRASS} stroke={BRASS_D} strokeWidth="1.2" />
          <circle cx="59" cy="52" r="2" fill={BRASS_D} />
          {/* feet */}
          <rect x="16" y="76" width="13" height="7" rx="3" fill={o} />
          <rect x="89" y="76" width="13" height="7" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 12) CRATE STACK — pastel painted crates with a potted plant + bunting tag.
  {
    kind: 'storage-cratestack-b',
    label: 'Crate Stack',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 104,
    h: 124,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const slat = shade(p.color, 0.14)
      const Crate = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
        <g>
          <rect x={x} y={y} width={w} height={h} rx="5" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* horizontal slat gaps */}
          <rect x={x + 4} y={y + h / 3} width={w - 8} height="3" rx="1.5" fill={slat} opacity="0.6" />
          <rect x={x + 4} y={y + (2 * h) / 3} width={w - 8} height="3" rx="1.5" fill={slat} opacity="0.6" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 124">
          {/* bottom two */}
          <Crate x={8} y={78} w={42} h={40} />
          <Crate x={54} y={78} w={42} h={40} />
          {/* top crate offset */}
          <Crate x={30} y={34} w={44} h={42} />
          {/* potted plant in the top crate */}
          <rect x={44} y={44} width="16" height="14" rx="3" fill="#d6604d" />
          <ellipse cx="52" cy="40" rx="13" ry="11" fill={LEAF} />
          <ellipse cx="46" cy="36" rx="6" ry="7" fill={LEAF_D} />
          <ellipse cx="58" cy="37" rx="5" ry="6" fill={LEAF_D} />
          {/* a couple of bunting flags on the bottom crate */}
          <path d="M14 90 Q30 86 46 90" fill="none" stroke={o} strokeWidth="1.2" />
          <polygon points="20,89 26,89 23,95" fill={ROSE} />
          <polygon points="30,88 36,88 33,94" fill={SKY} />
          <polygon points="40,89 46,89 43,95" fill={LEAF} />
        </svg>
      )
    },
  },

  // 13) WINE / BOTTLE NOOK — diamond lattice rack with bottles + a jam jar.
  {
    kind: 'storage-bottlenook-b',
    label: 'Bottle Nook',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 110,
    h: 130,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const back = shade(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 130">
          {/* frame */}
          <rect x="8" y="8" width="94" height="106" rx="9" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="16" y="16" width="78" height="76" rx="5" fill={back} />
          {/* diamond lattice */}
          <path d="M16 54 L55 16 L94 54 L55 92 Z" fill="none" stroke={p.color} strokeWidth="4" />
          <line x1="16" y1="54" x2="94" y2="54" stroke={p.color} strokeWidth="4" />
          <line x1="55" y1="16" x2="55" y2="92" stroke={p.color} strokeWidth="4" />
          {/* bottles tucked in the diamonds */}
          <g transform="rotate(-32 36 38)">
            <rect x="28" y="30" width="9" height="20" rx="4" fill="#d6604d" />
            <rect x="31" y="22" width="3" height="9" rx="1.5" fill={shade('#d6604d', 0.25)} />
          </g>
          <g transform="rotate(32 74 38)">
            <rect x="70" y="30" width="9" height="20" rx="4" fill={SKY} />
            <rect x="73" y="22" width="3" height="9" rx="1.5" fill={shade(SKY, 0.25)} />
          </g>
          <g transform="rotate(32 36 70)">
            <rect x="28" y="62" width="9" height="20" rx="4" fill={BRASS} />
            <rect x="31" y="54" width="3" height="9" rx="1.5" fill={BRASS_D} />
          </g>
          {/* lower shelf with a jam jar */}
          <rect x="12" y="92" width="86" height="8" rx="4" fill={tint(p.color, 0.12)} stroke={o} strokeWidth="2" />
          <rect x="40" y="78" width="16" height="14" rx="3" fill={CREAM} opacity="0.92" stroke={o} strokeWidth="1.2" />
          <rect x="42" y="74" width="12" height="5" rx="2" fill={ROSE} />
          {/* feet */}
          <rect x="16" y="112" width="12" height="9" rx="3" fill={o} />
          <rect x="82" y="112" width="12" height="9" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 14) TOY BASKET TRIO — three nested woven baskets with cute peeking bits.
  {
    kind: 'storage-baskettrio-b',
    label: 'Basket Trio',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6a35c',
    w: 122,
    h: 80,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const weave = shade(p.color, 0.14)
      const Basket = ({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) => {
        const wo = shade(fill, 0.3)
        const ww = shade(fill, 0.14)
        return (
          <g>
            <path d={`M${x} ${y} L${x + w} ${y} L${x + w - 5} ${y + h} Q${x + w - 5} ${y + h + 3} ${x + w - 9} ${y + h + 3} L${x + 9} ${y + h + 3} Q${x + 5} ${y + h + 3} ${x + 5} ${y + h} Z`} fill={fill} stroke={wo} strokeWidth="2.5" />
            <line x1={x + 4} y1={y + h / 2} x2={x + w - 4} y2={y + h / 2} stroke={ww} strokeWidth="2" />
            <rect x={x - 2} y={y - 4} width={w + 4} height="8" rx="4" fill={tint(fill, 0.12)} stroke={wo} strokeWidth="2.5" />
          </g>
        )
      }
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 122 80">
          {/* tall basket with yarn ball */}
          <Basket x={10} y={26} w={34} h={46} fill={p.color} />
          <circle cx="27" cy="24" r="9" fill={ROSE} />
          <path d="M21 24 q6 -4 12 0 M21 28 q6 -4 12 0" stroke={shade(ROSE, 0.2)} strokeWidth="1" fill="none" />
          {/* medium basket with blocks */}
          <Basket x={50} y={36} w={36} h={36} fill={SKY} />
          <rect x="56" y="26" width="11" height="11" rx="2" fill={BRASS} />
          <rect x="68" y="28" width="9" height="9" rx="2" fill="#d6604d" />
          {/* short basket */}
          <Basket x={92} y={46} w={24} h={24} fill={LEAF} />
          <circle cx="104" cy="44" r="6" fill={CREAM} stroke={shade(LEAF, 0.2)} strokeWidth="1.2" />
        </svg>
      )
    },
  },

  // 15) SPICE / TRINKET SHELF — wall ledge with railing + a row of little jars.
  {
    kind: 'storage-jarshelf-b',
    label: 'Jar Shelf',
    category: 'storage',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 116,
    h: 64,
    render: (p) => {
      const o = shade(p.color, 0.32)
      const jarTops = [BRASS, ROSE, SKY, '#d6604d', LEAF]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 64">
          {/* the ledge */}
          <rect x="6" y="40" width="104" height="10" rx="5" fill={p.color} stroke={o} strokeWidth="3" />
          {/* front guard rail */}
          <path d="M10 50 q48 8 96 0" fill="none" stroke={shade(p.color, 0.2)} strokeWidth="2.5" />
          {/* brackets */}
          <path d="M16 50 L16 60 L26 50 Z" fill={shade(p.color, 0.2)} stroke={o} strokeWidth="2" />
          <path d="M100 50 L100 60 L90 50 Z" fill={shade(p.color, 0.2)} stroke={o} strokeWidth="2" />
          {/* a tidy row of little jars on the ledge */}
          {[16, 36, 56, 76, 96].map((x, i) => (
            <g key={x}>
              <rect x={x} y="18" width="14" height="22" rx="5" fill={CREAM} opacity="0.92" stroke={o} strokeWidth="1.2" />
              <rect x={x + 1} y="14" width="12" height="6" rx="2.5" fill={jarTops[i]} />
              {/* contents hint */}
              <rect x={x + 2} y="28" width="10" height="10" rx="3" fill={jarTops[i]} opacity="0.55" />
            </g>
          ))}
        </svg>
      )
    },
  },

  // 16) MAIL & KEY ORGANIZER — wall board with letter slots, hooks + a clock.
  {
    kind: 'storage-mailorganizer-b',
    label: 'Mail Organizer',
    category: 'storage',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 100,
    h: 96,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const slot = shade(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 96">
          {/* board */}
          <rect x="8" y="6" width="84" height="84" rx="9" fill={p.color} stroke={o} strokeWidth="3" />
          {/* little clock at the top */}
          <circle cx="50" cy="22" r="11" fill={CREAM} stroke={o} strokeWidth="2" />
          <line x1="50" y1="22" x2="50" y2="16" stroke={o} strokeWidth="1.6" />
          <line x1="50" y1="22" x2="55" y2="24" stroke={o} strokeWidth="1.6" />
          {/* letter pocket */}
          <path d="M16 40 L84 40 L84 62 Q84 66 80 66 L20 66 Q16 66 16 62 Z" fill={slot} stroke={o} strokeWidth="2" />
          {/* envelopes peeking out */}
          <rect x="22" y="34" width="20" height="14" rx="2" fill={CREAM} stroke={o} strokeWidth="1.2" />
          <path d="M22 34 L32 42 L42 34" fill="none" stroke={o} strokeWidth="1" />
          <rect x="48" y="32" width="20" height="14" rx="2" fill={ROSE} stroke={shade(ROSE, 0.2)} strokeWidth="1.2" />
          <path d="M48 32 L58 40 L68 32" fill="none" stroke={shade(ROSE, 0.2)} strokeWidth="1" />
          {/* key hooks along the bottom */}
          {[26, 42, 58, 74].map((x) => (
            <path key={x} d={`M${x} 72 q0 6 4 6`} fill="none" stroke={BRASS} strokeWidth="2.5" strokeLinecap="round" />
          ))}
          {/* a hanging key */}
          <circle cx="46" cy="84" r="3.2" fill="none" stroke={BRASS} strokeWidth="2" />
          <rect x="44.5" y="86" width="3" height="6" rx="1" fill={BRASS} />
        </svg>
      )
    },
  },

  // 17) STEP STOOL CUBBY — chunky two-step stool with open cubbies + a book.
  {
    kind: 'storage-stepstool-b',
    label: 'Step Stool',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 104,
    h: 92,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const hole = shade(p.color, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 92">
          {/* lower wide step */}
          <rect x="8" y="50" width="88" height="34" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* upper narrow step */}
          <rect x="8" y="20" width="48" height="34" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* open cubby in lower step */}
          <rect x="60" y="56" width="30" height="22" rx="4" fill={hole} />
          {/* book + ball inside */}
          <rect x="64" y="60" width="7" height="16" rx="2" fill="#d6604d" />
          <rect x="72" y="62" width="7" height="14" rx="2" fill={SKY} />
          <circle cx="84" cy="68" r="6" fill={ROSE} />
          {/* open cubby in upper step */}
          <rect x="14" y="26" width="36" height="22" rx="4" fill={hole} />
          <rect x="18" y="30" width="28" height="6" rx="2" fill={LEAF} />
          <rect x="20" y="38" width="24" height="6" rx="2" fill={BRASS} />
          {/* heart cutout handle on the side */}
          <path d="M28 12 q-3 -4 -6 -1 q-3 3 6 9 q9 -6 6 -9 q-3 -3 -6 1 z" fill={p.color} stroke={o} strokeWidth="2" />
          {/* feet */}
          <rect x="14" y="82" width="12" height="8" rx="3" fill={o} />
          <rect x="78" y="82" width="12" height="8" rx="3" fill={o} />
        </svg>
      )
    },
  },
]
