import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * STORAGE — Bluey-inspired flat-vector furniture for tucking things away.
 * Bookshelves, dressers, wardrobes, chests, cubbies, baskets… all recolorable
 * via p.color, drawn bottom-anchored so floor pieces "sit" on the floor.
 *
 * House conventions:
 *  - ONE flat fill per shape (p.color for the body); a subtle darker shade for
 *    depth + a ~2–3px darker-shade outline for gentle definition.
 *  - Fixed accents (knobs, hardware, books, pillows) in warm fixed hues.
 *  - Generous corner radii everywhere for that friendly, rounded look.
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

// Fixed warm accent palette (knobs, books, fabric) — not recolorable.
const WOOD = '#a9744f'
const WOOD_D = '#8a5d3e'
const BRASS = '#f0b429'
const BRASS_D = '#c8941a'
const CREAM = '#fff3e0'

export const STORAGE: RoomStickerDef[] = [
  // 1) BOOKSHELF — tall open shelves with colourful books + a plant.
  {
    kind: 'storage-bookshelf',
    label: 'Bookshelf',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 110,
    h: 140,
    render: (p) => {
      const o = shade(p.color, 0.32)
      const sh = shade(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 140">
          {/* frame */}
          <rect x="6" y="6" width="98" height="128" rx="9" fill={p.color} stroke={o} strokeWidth="3" />
          {/* inner back */}
          <rect x="15" y="15" width="80" height="110" rx="5" fill={sh} />
          {/* shelves */}
          {[44, 73, 102].map((y) => (
            <rect key={y} x="15" y={y} width="80" height="6" rx="3" fill={p.color} stroke={o} strokeWidth="1.5" />
          ))}
          {/* top-row books */}
          <rect x="20" y="20" width="9" height="22" rx="2" fill="#d6604d" />
          <rect x="30" y="24" width="8" height="18" rx="2" fill="#f0b429" />
          <rect x="39" y="18" width="10" height="24" rx="2" fill="#5aa6c4" />
          <rect x="50" y="22" width="8" height="20" rx="2" fill="#86c06a" />
          {/* leaning book */}
          <rect x="60" y="24" width="9" height="18" rx="2" fill="#b99fd6" transform="rotate(10 64 33)" />
          {/* middle-row books */}
          <rect x="20" y="50" width="8" height="22" rx="2" fill="#7a9bd6" />
          <rect x="29" y="54" width="9" height="18" rx="2" fill="#e7a6c4" />
          <rect x="39" y="48" width="8" height="24" rx="2" fill="#e8806b" />
          {/* little potted plant on middle shelf */}
          <rect x="62" y="58" width="14" height="14" rx="3" fill={WOOD} />
          <ellipse cx="69" cy="56" rx="11" ry="9" fill="#86c06a" />
          <ellipse cx="64" cy="53" rx="5" ry="6" fill="#6fae54" />
          {/* bottom-row books stacked */}
          <rect x="20" y="86" width="40" height="6" rx="2" fill="#f5d76e" />
          <rect x="24" y="80" width="34" height="6" rx="2" fill="#5aa6c4" />
          <rect x="68" y="78" width="9" height="24" rx="2" fill="#d6604d" />
          <rect x="78" y="82" width="8" height="20" rx="2" fill="#86c06a" />
          {/* feet */}
          <rect x="14" y="132" width="12" height="7" rx="3" fill={o} />
          <rect x="84" y="132" width="12" height="7" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 2) DRESSER — wide low dresser, two rows of drawers, round knobs.
  {
    kind: 'storage-dresser',
    label: 'Dresser',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 130,
    h: 92,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const face = tint(p.color, 0.12)
      const sh = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 92">
          {/* top lip */}
          <rect x="6" y="10" width="118" height="12" rx="6" fill={face} stroke={o} strokeWidth="3" />
          {/* body */}
          <rect x="10" y="18" width="110" height="66" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* drawers */}
          {[
            [16, 26, 50, 24],
            [64, 26, 50, 24],
            [16, 54, 50, 24],
            [64, 54, 50, 24],
          ].map(([x, y, w, h], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} rx="5" fill={sh} stroke={o} strokeWidth="2" />
              <circle cx={Number(x) + Number(w) / 2} cy={Number(y) + Number(h) / 2} r="3.4" fill={BRASS} stroke={BRASS_D} strokeWidth="1.2" />
            </g>
          ))}
          {/* legs */}
          <rect x="16" y="82" width="10" height="9" rx="3" fill={o} />
          <rect x="104" y="82" width="10" height="9" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 3) WARDROBE — tall double-door closet with handles + crown top.
  {
    kind: 'storage-wardrobe',
    label: 'Wardrobe',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 104,
    h: 146,
    render: (p) => {
      const o = shade(p.color, 0.32)
      const door = tint(p.color, 0.08)
      const panel = shade(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 146">
          {/* crown */}
          <rect x="8" y="6" width="88" height="12" rx="6" fill={tint(p.color, 0.18)} stroke={o} strokeWidth="3" />
          {/* body */}
          <rect x="12" y="14" width="80" height="122" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* doors */}
          <rect x="18" y="20" width="33" height="110" rx="5" fill={door} stroke={o} strokeWidth="2" />
          <rect x="53" y="20" width="33" height="110" rx="5" fill={door} stroke={o} strokeWidth="2" />
          {/* recessed panels */}
          <rect x="23" y="26" width="23" height="44" rx="4" fill={panel} />
          <rect x="58" y="26" width="23" height="44" rx="4" fill={panel} />
          <rect x="23" y="78" width="23" height="46" rx="4" fill={panel} />
          <rect x="58" y="78" width="23" height="46" rx="4" fill={panel} />
          {/* handles (centre seam) */}
          <rect x="47" y="64" width="4" height="20" rx="2" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          <rect x="53" y="64" width="4" height="20" rx="2" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          {/* legs */}
          <rect x="18" y="134" width="11" height="10" rx="3" fill={o} />
          <rect x="75" y="134" width="11" height="10" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 4) TOY CHEST — rounded-lid box, painted star, latch. Friendly & chunky.
  {
    kind: 'storage-toychest',
    label: 'Toy Chest',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 116,
    h: 84,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const lid = tint(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 84">
          {/* body */}
          <rect x="10" y="34" width="96" height="44" rx="10" fill={p.color} stroke={o} strokeWidth="3" />
          {/* lid (domed) */}
          <path d="M10 40 Q10 16 58 16 Q106 16 106 40 Z" fill={lid} stroke={o} strokeWidth="3" />
          {/* lid seam */}
          <rect x="12" y="38" width="92" height="5" rx="2.5" fill={o} opacity="0.5" />
          {/* painted star */}
          <polygon
            points="58,24 61,32 70,32 63,37 65,46 58,41 51,46 53,37 46,32 55,32"
            fill={BRASS}
            stroke={BRASS_D}
            strokeWidth="1"
          />
          {/* latch */}
          <rect x="52" y="44" width="12" height="9" rx="2" fill={BRASS} stroke={BRASS_D} strokeWidth="1.2" />
          {/* feet */}
          <rect x="16" y="76" width="13" height="7" rx="3" fill={o} />
          <rect x="87" y="76" width="13" height="7" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 5) CABINET — short two-door cabinet with little windowed panels.
  {
    kind: 'storage-cabinet',
    label: 'Cabinet',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 100,
    h: 100,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const door = tint(p.color, 0.06)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 100">
          {/* top */}
          <rect x="8" y="10" width="84" height="10" rx="5" fill={tint(p.color, 0.16)} stroke={o} strokeWidth="3" />
          {/* body */}
          <rect x="12" y="16" width="76" height="76" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* doors */}
          <rect x="17" y="22" width="31" height="64" rx="5" fill={door} stroke={o} strokeWidth="2" />
          <rect x="52" y="22" width="31" height="64" rx="5" fill={door} stroke={o} strokeWidth="2" />
          {/* glass panes */}
          <rect x="22" y="27" width="21" height="30" rx="3" fill={CREAM} opacity="0.85" />
          <rect x="57" y="27" width="21" height="30" rx="3" fill={CREAM} opacity="0.85" />
          <line x1="32.5" y1="27" x2="32.5" y2="57" stroke={o} strokeWidth="1.5" />
          <line x1="67.5" y1="27" x2="67.5" y2="57" stroke={o} strokeWidth="1.5" />
          {/* knobs */}
          <circle cx="44" cy="68" r="3" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          <circle cx="56" cy="68" r="3" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          {/* legs */}
          <rect x="18" y="90" width="10" height="9" rx="3" fill={o} />
          <rect x="72" y="90" width="10" height="9" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 6) CUBBY / GRID SHELF — 3×3 cubbies, some with bins + a ball.
  {
    kind: 'storage-cubby',
    label: 'Cubby Shelf',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 118,
    h: 118,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const hole = shade(p.color, 0.16)
      const binCols = ['#d6604d', '#5aa6c4', '#86c06a', '#b99fd6']
      const cells: { x: number; y: number }[] = []
      ;[10, 44, 78].forEach((y) =>
        [10, 44, 78].forEach((x) => cells.push({ x: x + 6, y: y + 6 })),
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 118 118">
          {/* frame */}
          <rect x="6" y="6" width="106" height="106" rx="9" fill={p.color} stroke={o} strokeWidth="3" />
          {/* 9 holes */}
          {cells.map((c, i) => (
            <rect key={i} x={c.x} y={c.y} width="28" height="28" rx="4" fill={hole} />
          ))}
          {/* fabric bins in a few cubbies */}
          <rect x="18" y="20" width="24" height="22" rx="4" fill={binCols[0]} />
          <rect x="20" y="24" width="20" height="4" rx="2" fill={CREAM} opacity="0.6" />
          <rect x="86" y="20" width="24" height="22" rx="4" fill={binCols[1]} />
          <rect x="52" y="88" width="24" height="22" rx="4" fill={binCols[2]} />
          <rect x="86" y="88" width="24" height="22" rx="4" fill={binCols[3]} />
          {/* a little ball in the centre cubby */}
          <circle cx="64" cy="62" r="11" fill="#e8806b" stroke={shade('#e8806b', 0.25)} strokeWidth="2" />
          <path d="M53 62 h22 M64 51 v22" stroke={shade('#e8806b', 0.25)} strokeWidth="1.5" />
          {/* feet */}
          <rect x="14" y="110" width="12" height="7" rx="3" fill={o} />
          <rect x="92" y="110" width="12" height="7" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 7) CHEST OF DRAWERS — tall narrow tallboy, 4 stacked drawers, bar pulls.
  {
    kind: 'storage-tallboy',
    label: 'Chest of Drawers',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 86,
    h: 140,
    render: (p) => {
      const o = shade(p.color, 0.32)
      const sh = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 140">
          {/* top */}
          <rect x="6" y="8" width="74" height="11" rx="5" fill={tint(p.color, 0.16)} stroke={o} strokeWidth="3" />
          {/* body */}
          <rect x="10" y="15" width="66" height="116" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* 4 drawers */}
          {[21, 48, 75, 102].map((y) => (
            <g key={y}>
              <rect x="15" y={y} width="56" height="24" rx="5" fill={sh} stroke={o} strokeWidth="2" />
              <rect x="29" y={y + 10} width="28" height="4" rx="2" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
            </g>
          ))}
          {/* splayed legs */}
          <rect x="15" y="128" width="9" height="11" rx="3" fill={o} transform="rotate(8 19 133)" />
          <rect x="62" y="128" width="9" height="11" rx="3" fill={o} transform="rotate(-8 66 133)" />
        </svg>
      )
    },
  },

  // 8) TRUNK — banded travel trunk with corner studs + buckles.
  {
    kind: 'storage-trunk',
    label: 'Trunk',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 120,
    h: 78,
    render: (p) => {
      const o = shade(p.color, 0.32)
      const lid = tint(p.color, 0.1)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 78">
          {/* body */}
          <rect x="10" y="34" width="100" height="38" rx="7" fill={p.color} stroke={o} strokeWidth="3" />
          {/* domed lid */}
          <path d="M10 38 Q10 18 60 18 Q110 18 110 38 Z" fill={lid} stroke={o} strokeWidth="3" />
          {/* metal bands */}
          <rect x="30" y="18" width="8" height="54" rx="2" fill={tint(p.color, 0.3)} stroke={o} strokeWidth="1.5" />
          <rect x="82" y="18" width="8" height="54" rx="2" fill={tint(p.color, 0.3)} stroke={o} strokeWidth="1.5" />
          {/* lid seam */}
          <rect x="12" y="36" width="96" height="5" rx="2.5" fill={o} opacity="0.5" />
          {/* centre clasp */}
          <rect x="54" y="40" width="12" height="11" rx="2" fill={BRASS} stroke={BRASS_D} strokeWidth="1.2" />
          {/* corner studs */}
          {[[14, 64], [104, 64], [14, 24], [104, 24]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.4" fill={BRASS} />
          ))}
          {/* feet */}
          <rect x="16" y="70" width="12" height="6" rx="3" fill={o} />
          <rect x="92" y="70" width="12" height="6" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 9) HUTCH — open upper shelves over a closed lower cabinet (dishes!).
  {
    kind: 'storage-hutch',
    label: 'Hutch',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 112,
    h: 148,
    render: (p) => {
      const o = shade(p.color, 0.32)
      const back = shade(p.color, 0.16)
      const door = tint(p.color, 0.08)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 112 148">
          {/* upper open shelves */}
          <rect x="8" y="8" width="96" height="78" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="16" y="16" width="80" height="62" rx="4" fill={back} />
          {[36, 56].map((y) => (
            <rect key={y} x="16" y={y} width="80" height="5" rx="2.5" fill={p.color} stroke={o} strokeWidth="1.2" />
          ))}
          {/* plates standing on shelves */}
          {[26, 42, 58, 74].map((x, i) => (
            <circle key={i} cx={x} cy="29" r="7" fill={CREAM} stroke={shade('#5aa6c4', 0.2)} strokeWidth="1.5" />
          ))}
          {/* cups */}
          <rect x="20" y="46" width="11" height="9" rx="2" fill="#e8806b" />
          <rect x="34" y="46" width="11" height="9" rx="2" fill="#f0b429" />
          <rect x="62" y="46" width="11" height="9" rx="2" fill="#86c06a" />
          {/* counter ledge */}
          <rect x="4" y="84" width="104" height="10" rx="5" fill={tint(p.color, 0.14)} stroke={o} strokeWidth="3" />
          {/* lower cabinet */}
          <rect x="10" y="90" width="92" height="48" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="16" y="96" width="38" height="36" rx="5" fill={door} stroke={o} strokeWidth="2" />
          <rect x="58" y="96" width="38" height="36" rx="5" fill={door} stroke={o} strokeWidth="2" />
          <circle cx="50" cy="114" r="3" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          <circle cx="62" cy="114" r="3" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          {/* feet */}
          <rect x="16" y="136" width="11" height="10" rx="3" fill={o} />
          <rect x="85" y="136" width="11" height="10" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 10) SIDEBOARD — long low credenza: centre drawers flanked by doors, hairpin legs.
  {
    kind: 'storage-sideboard',
    label: 'Sideboard',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 138,
    h: 86,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const door = tint(p.color, 0.08)
      const sh = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 138 86">
          {/* body */}
          <rect x="8" y="10" width="122" height="56" rx="9" fill={p.color} stroke={o} strokeWidth="3" />
          {/* left door */}
          <rect x="14" y="16" width="32" height="44" rx="5" fill={door} stroke={o} strokeWidth="2" />
          <circle cx="40" cy="38" r="3" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          {/* centre drawers */}
          <rect x="51" y="16" width="36" height="20" rx="4" fill={sh} stroke={o} strokeWidth="2" />
          <rect x="62" y="24" width="14" height="3.5" rx="1.8" fill={BRASS} />
          <rect x="51" y="40" width="36" height="20" rx="4" fill={sh} stroke={o} strokeWidth="2" />
          <rect x="62" y="48" width="14" height="3.5" rx="1.8" fill={BRASS} />
          {/* right door */}
          <rect x="92" y="16" width="32" height="44" rx="5" fill={door} stroke={o} strokeWidth="2" />
          <circle cx="98" cy="38" r="3" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          {/* hairpin legs */}
          <path d="M22 66 L16 84 M22 66 L26 84" stroke={o} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M116 66 L112 84 M116 66 L122 84" stroke={o} strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // 11) SHOE RACK — slanted angled shelves with little shoe pairs.
  {
    kind: 'storage-shoerack',
    label: 'Shoe Rack',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 110,
    h: 96,
    render: (p) => {
      const o = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 96">
          {/* side rails */}
          <rect x="10" y="12" width="8" height="78" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(6 14 51)" />
          <rect x="92" y="12" width="8" height="78" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(-6 96 51)" />
          {/* three slanted shelf bars */}
          {[26, 50, 74].map((y) => (
            <rect key={y} x="14" y={y} width="82" height="7" rx="3.5" fill={p.color} stroke={o} strokeWidth="2" />
          ))}
          {/* shoe pairs (little rounded shoes) */}
          {[26, 50, 74].map((y, row) => (
            <g key={row}>
              <path d={`M26 ${y - 2} q-2 -8 8 -8 q9 0 12 8 z`} fill={row === 0 ? '#d6604d' : row === 1 ? '#5aa6c4' : '#f0b429'} stroke={o} strokeWidth="1.2" />
              <path d={`M58 ${y - 2} q-2 -8 8 -8 q9 0 12 8 z`} fill={row === 0 ? '#d6604d' : row === 1 ? '#5aa6c4' : '#f0b429'} stroke={o} strokeWidth="1.2" />
            </g>
          ))}
          {/* feet */}
          <rect x="12" y="88" width="11" height="7" rx="3" fill={o} />
          <rect x="86" y="88" width="11" height="7" rx="3" fill={o} />
        </svg>
      )
    },
  },

  // 12) BASKET BIN — woven storage basket with rope handles + folded blanket.
  {
    kind: 'storage-basket',
    label: 'Basket Bin',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6a35c',
    w: 84,
    h: 76,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const weave = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 76">
          {/* tapered basket body */}
          <path d="M14 30 L70 30 L64 70 Q64 73 60 73 L24 73 Q20 73 20 70 Z" fill={p.color} stroke={o} strokeWidth="3" />
          {/* woven horizontal lines */}
          {[40, 50, 60].map((y) => (
            <line key={y} x1="20" y1={y} x2="64" y2={y} stroke={weave} strokeWidth="2.5" />
          ))}
          {/* woven verticals */}
          {[28, 38, 48, 58].map((x) => (
            <line key={x} x1={x} y1="32" x2={x - 1} y2="71" stroke={weave} strokeWidth="1.5" opacity="0.7" />
          ))}
          {/* rim */}
          <rect x="11" y="25" width="62" height="10" rx="5" fill={tint(p.color, 0.12)} stroke={o} strokeWidth="3" />
          {/* folded blanket peeking out */}
          <path d="M30 28 q12 -12 24 0 z" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.25)} strokeWidth="1.5" />
          {/* rope handles */}
          <path d="M22 32 q-7 4 0 9" fill="none" stroke={weave} strokeWidth="3" strokeLinecap="round" />
          <path d="M62 32 q7 4 0 9" fill="none" stroke={weave} strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // 13) BOOK CADDY — open low rolling cart of books with a carry handle.
  {
    kind: 'storage-bookcaddy',
    label: 'Book Caddy',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 96,
    h: 92,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const back = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 92">
          {/* carry handle */}
          <path d="M30 18 q18 -14 36 0" fill="none" stroke={p.color} strokeWidth="5" strokeLinecap="round" />
          {/* open box */}
          <rect x="12" y="30" width="72" height="44" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="18" y="34" width="60" height="34" rx="4" fill={back} />
          {/* divider */}
          <rect x="46" y="34" width="4" height="34" rx="2" fill={p.color} />
          {/* books left */}
          <rect x="21" y="40" width="7" height="26" rx="2" fill="#d6604d" />
          <rect x="29" y="38" width="7" height="28" rx="2" fill="#f0b429" />
          <rect x="37" y="42" width="7" height="24" rx="2" fill="#b99fd6" />
          {/* books right */}
          <rect x="52" y="40" width="7" height="26" rx="2" fill="#5aa6c4" />
          <rect x="60" y="44" width="7" height="22" rx="2" fill="#86c06a" />
          <rect x="68" y="38" width="7" height="28" rx="2" fill="#e8806b" />
          {/* wheels */}
          <circle cx="26" cy="80" r="8" fill={o} />
          <circle cx="26" cy="80" r="3" fill={tint(p.color, 0.3)} />
          <circle cx="70" cy="80" r="8" fill={o} />
          <circle cx="70" cy="80" r="3" fill={tint(p.color, 0.3)} />
        </svg>
      )
    },
  },

  // 14) NIGHTSTAND — small bedside cabinet: one drawer + open cubby + lamp glow.
  {
    kind: 'storage-nightstand',
    label: 'Nightstand',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 74,
    h: 86,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const sh = shade(p.color, 0.15)
      const cub = shade(p.color, 0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 74 86">
          {/* top */}
          <rect x="6" y="10" width="62" height="9" rx="4.5" fill={tint(p.color, 0.16)} stroke={o} strokeWidth="3" />
          {/* body */}
          <rect x="10" y="15" width="54" height="58" rx="7" fill={p.color} stroke={o} strokeWidth="3" />
          {/* drawer */}
          <rect x="15" y="21" width="44" height="18" rx="4" fill={sh} stroke={o} strokeWidth="2" />
          <circle cx="37" cy="30" r="3" fill={BRASS} stroke={BRASS_D} strokeWidth="1" />
          {/* open cubby */}
          <rect x="15" y="43" width="44" height="24" rx="4" fill={cub} />
          {/* a little book inside */}
          <rect x="20" y="48" width="6" height="16" rx="1.5" fill="#d6604d" />
          <rect x="27" y="50" width="6" height="14" rx="1.5" fill="#5aa6c4" />
          {/* splayed legs */}
          <rect x="13" y="70" width="8" height="13" rx="3" fill={o} transform="rotate(7 17 76)" />
          <rect x="53" y="70" width="8" height="13" rx="3" fill={o} transform="rotate(-7 57 76)" />
        </svg>
      )
    },
  },

  // 15) CRATE STACK — three stacked rustic crates with apples + a star tag.
  {
    kind: 'storage-crates',
    label: 'Crate Stack',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c4a06d',
    w: 100,
    h: 116,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const slat = tint(p.color, 0.12)
      const Crate = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
        <g>
          <rect x={x} y={y} width={w} height={h} rx="5" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* slat gaps */}
          <rect x={x + 4} y={y + h / 2 - 2} width={w - 8} height="3" rx="1.5" fill={slat} opacity="0.6" />
          <rect x={x + w / 2 - 1.5} y={y + 4} width="3" height={h - 8} rx="1.5" fill={slat} opacity="0.6" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 116">
          {/* bottom two side by side */}
          <Crate x={8} y={72} w={42} h={40} />
          <Crate x={52} y={72} w={40} h={40} />
          {/* top crate offset */}
          <Crate x={28} y={28} w={44} h={42} />
          {/* apples in top crate */}
          <circle cx="42" cy="40" r="6" fill="#d6604d" />
          <circle cx="56" cy="42" r="6" fill="#e8806b" />
          <circle cx="49" cy="50" r="6" fill="#d6604d" />
          {/* leaf */}
          <path d="M42 33 q5 -5 8 -1 q-4 3 -8 1 z" fill="#86c06a" />
          {/* paper tag on bottom crate */}
          <rect x="14" y="84" width="14" height="11" rx="2" fill={CREAM} stroke={o} strokeWidth="1" transform="rotate(-6 21 89)" />
          <polygon points="62,82 66,90 70,82" fill={BRASS} stroke={BRASS_D} strokeWidth="0.8" />
        </svg>
      )
    },
  },

  // 16) LADDER SHELF — leaning A-frame ladder shelf with plant, books, jar.
  {
    kind: 'storage-laddershelf',
    label: 'Ladder Shelf',
    category: 'storage',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 104,
    h: 142,
    render: (p) => {
      const o = shade(p.color, 0.32)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 142">
          {/* two leaning side posts */}
          <rect x="20" y="8" width="8" height="128" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(7 24 72)" />
          <rect x="76" y="8" width="8" height="128" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" transform="rotate(7 80 72)" />
          {/* graduated shelves (widest at bottom) */}
          {[
            { y: 38, x: 30, w: 44 },
            { y: 70, x: 24, w: 56 },
            { y: 104, x: 18, w: 70 },
          ].map((s, i) => (
            <rect key={i} x={s.x} y={s.y} width={s.w} height="8" rx="4" fill={tint(p.color, 0.1)} stroke={o} strokeWidth="2" />
          ))}
          {/* top shelf: small plant */}
          <rect x="44" y="26" width="14" height="12" rx="3" fill="#e8806b" />
          <ellipse cx="51" cy="24" rx="10" ry="9" fill="#86c06a" />
          <ellipse cx="46" cy="21" rx="4" ry="5" fill="#6fae54" />
          {/* middle shelf: stacked books */}
          <rect x="30" y="58" width="30" height="6" rx="2" fill="#5aa6c4" />
          <rect x="34" y="52" width="24" height="6" rx="2" fill="#f0b429" />
          <rect x="62" y="50" width="8" height="20" rx="2" fill="#b99fd6" />
          {/* bottom shelf: a jar + a ball */}
          <rect x="26" y="84" width="16" height="20" rx="4" fill={CREAM} opacity="0.9" stroke={o} strokeWidth="1.2" />
          <rect x="28" y="80" width="12" height="5" rx="2" fill={BRASS} />
          <circle cx="64" cy="94" r="10" fill="#d6604d" stroke={shade('#d6604d', 0.25)} strokeWidth="2" />
        </svg>
      )
    },
  },

  // 17) WALL CUBBIES — floating wall-mounted box shelves (overrides to 'wall').
  {
    kind: 'storage-wallcubbies',
    label: 'Wall Cubbies',
    category: 'storage',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 96,
    h: 70,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const back = shade(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 70">
          {/* three offset floating boxes */}
          <rect x="6" y="8" width="38" height="30" rx="6" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="11" y="13" width="28" height="20" rx="3" fill={back} />
          <rect x="52" y="2" width="38" height="30" rx="6" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="57" y="7" width="28" height="20" rx="3" fill={back} />
          <rect x="28" y="38" width="40" height="28" rx="6" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="33" y="43" width="30" height="18" rx="3" fill={back} />
          {/* little treasures */}
          <circle cx="20" cy="23" r="6" fill="#f0b429" />
          <rect x="29" y="18" width="7" height="14" rx="2" fill="#d6604d" />
          <rect x="60" y="12" width="6" height="14" rx="2" fill="#5aa6c4" />
          <rect x="69" y="14" width="6" height="12" rx="2" fill="#b99fd6" />
          {/* plant in bottom box */}
          <rect x="40" y="48" width="12" height="11" rx="3" fill={WOOD} />
          <ellipse cx="46" cy="46" rx="9" ry="8" fill="#6fae54" />
        </svg>
      )
    },
  },

  // 18) WALL SHELF — single floating ledge with bracket + a tidy row of books.
  {
    kind: 'storage-wallshelf',
    label: 'Wall Shelf',
    category: 'storage',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 100,
    h: 54,
    render: (p) => {
      const o = shade(p.color, 0.32)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 54">
          {/* objects on top */}
          <rect x="18" y="6" width="7" height="30" rx="2" fill="#d6604d" />
          <rect x="26" y="2" width="7" height="34" rx="2" fill="#f0b429" />
          <rect x="34" y="10" width="7" height="26" rx="2" fill="#5aa6c4" />
          {/* leaning book bookend */}
          <rect x="42" y="12" width="8" height="24" rx="2" fill="#b99fd6" transform="rotate(11 46 24)" />
          {/* potted plant */}
          <rect x="62" y="22" width="14" height="14" rx="3" fill={WOOD} />
          <ellipse cx="69" cy="20" rx="11" ry="9" fill="#86c06a" />
          <ellipse cx="64" cy="16" rx="5" ry="6" fill="#6fae54" />
          {/* the ledge */}
          <rect x="6" y="36" width="88" height="11" rx="5" fill={p.color} stroke={o} strokeWidth="3" />
          {/* brackets */}
          <path d="M16 47 L16 53 L26 47 Z" fill={shade(p.color, 0.2)} stroke={o} strokeWidth="2" />
          <path d="M84 47 L84 53 L74 47 Z" fill={shade(p.color, 0.2)} stroke={o} strokeWidth="2" />
        </svg>
      )
    },
  },
]
