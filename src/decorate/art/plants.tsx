import type { RoomStickerDef, RoomStickerProps } from '@/decorate/roomKit'

/**
 * plants — leafy, friendly, bottom-anchored greenery for the dollhouse.
 * Bluey-ish flat vector: one flat fill per shape (+ a subtle deeper shade for
 * depth), bold rounded silhouettes, a thin darker outline for gentle definition,
 * and tiny charming details (a leaf vein, a knob, a little face on a pot).
 *
 * The MAIN body uses props.color (recolorable). Most plants make the POT the
 * recolorable hero (warm terracotta default) while leaves stay a cheerful fixed
 * green — but a few make the foliage/flowers the hero where that reads better.
 */

/** Darken a hex color toward black by `amt` (0..1) — for outlines & shading. */
function shade(hex: string, amt: number): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h
  const r = Math.round(parseInt(n.slice(0, 2), 16) * (1 - amt))
  const g = Math.round(parseInt(n.slice(2, 4), 16) * (1 - amt))
  const b = Math.round(parseInt(n.slice(4, 6), 16) * (1 - amt))
  const to = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

// Fixed accent greens / soils used across the set so the family feels cohesive.
const LEAF = '#74c25c'
const LEAF_DK = '#5aa64a'
const LEAF_DK2 = '#4a8c3d'
const LEAF_HI = '#8fd178'
const SOIL = '#6b4a32'
const STEM = '#5a8f4a'

export const PLANTS: RoomStickerDef[] = [
  // ── 1. Classic potted plant (round leafy bush in a terracotta pot) ──
  {
    kind: 'plant-potted',
    label: 'Potted Plant',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d98c5f',
    w: 78,
    h: 92,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 92">
          {/* leafy bush */}
          <circle cx="28" cy="36" r="20" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="50" cy="36" r="20" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="39" cy="24" r="20" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="39" cy="40" r="20" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          {/* highlights */}
          <circle cx="33" cy="22" r="6" fill={LEAF_HI} />
          <circle cx="50" cy="32" r="5" fill={LEAF_HI} />
          {/* soil */}
          <ellipse cx="39" cy="60" rx="20" ry="6" fill={SOIL} />
          {/* pot */}
          <path
            d="M21 60 h36 l-5 26 a4 4 0 0 1 -4 3 h-18 a4 4 0 0 1 -4 -3 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="2.5"
          />
          <rect x="18" y="56" width="42" height="9" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 2. Monstera (split-leaf — foliage is the recolorable hero) ──
  {
    kind: 'plant-monstera',
    label: 'Monstera',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa64a',
    w: 96,
    h: 120,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      const Leaf = ({ x, y, r }: { x: number; y: number; r: number }) => (
        <g transform={`translate(${x} ${y}) rotate(${r})`}>
          <path
            d="M0 0 C -22 -6 -26 -34 0 -44 C 26 -34 22 -6 0 0 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="2.5"
          />
          {/* split notches */}
          <path d="M0 -8 l-9 -2 M0 -20 l-11 -1 M0 -32 l-8 -3" stroke={o} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M0 -8 l9 -2 M0 -20 l11 -1 M0 -32 l8 -3" stroke={o} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <line x1="0" y1="-2" x2="0" y2="-40" stroke={hi} strokeWidth="2" strokeLinecap="round" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 120">
          <line x1="40" y1="86" x2="34" y2="44" stroke={STEM} strokeWidth="4" strokeLinecap="round" />
          <line x1="56" y1="86" x2="64" y2="48" stroke={STEM} strokeWidth="4" strokeLinecap="round" />
          <Leaf x={34} y={48} r={-16} />
          <Leaf x={66} y={52} r={20} />
          <Leaf x={48} y={40} r={2} />
          {/* pot — woven basket look */}
          <path d="M30 86 h36 l-4 24 a4 4 0 0 1 -4 3 h-20 a4 4 0 0 1 -4 -3 Z" fill="#c98a5e" stroke="#9a6843" strokeWidth="2.5" />
          <line x1="33" y1="94" x2="63" y2="94" stroke="#9a6843" strokeWidth="2" />
          <line x1="34" y1="102" x2="62" y2="102" stroke="#9a6843" strokeWidth="2" />
          <rect x="27" y="82" width="42" height="8" rx="4" fill="#d89a6e" stroke="#9a6843" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 3. Cactus (the cactus is the recolorable hero) ──
  {
    kind: 'plant-cactus',
    label: 'Cactus',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#6aa84f',
    w: 66,
    h: 96,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 66 96">
          {/* arms + body */}
          <rect x="26" y="14" width="14" height="58" rx="7" fill={p.color} stroke={o} strokeWidth="2.5" />
          <path d="M16 40 v-8 a6 6 0 0 1 6 -6 h4 v10 h-4 a0 0 0 0 0 0 0" fill={p.color} stroke={o} strokeWidth="2.5" />
          <path d="M16 46 h6 v-18 a8 8 0 0 0 -8 8 v6 a4 4 0 0 0 4 4 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          <path d="M50 50 h-6 v-16 a8 8 0 0 1 8 8 v4 a4 4 0 0 1 -4 4 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* spine dots */}
          <line x1="33" y1="22" x2="33" y2="66" stroke={o} strokeWidth="1.5" strokeDasharray="2 5" />
          {/* little flower */}
          <circle cx="33" cy="14" r="6" fill="#f07ba0" stroke="#d65f86" strokeWidth="2" />
          <circle cx="33" cy="14" r="2" fill="#fff3c4" />
          {/* face */}
          <circle cx="30" cy="40" r="1.6" fill={o} />
          <circle cx="37" cy="40" r="1.6" fill={o} />
          <path d="M30 45 q3 3 7 0" stroke={o} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* pot */}
          <path d="M20 70 h26 l-3 20 a4 4 0 0 1 -4 3 h-12 a4 4 0 0 1 -4 -3 Z" fill="#e0892f" stroke="#b56b1d" strokeWidth="2.5" />
          <rect x="17" y="66" width="32" height="8" rx="4" fill="#e8a043" stroke="#b56b1d" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 4. Succulent (rosette of chunky leaves; pot is hero) ──
  {
    kind: 'plant-succulent',
    label: 'Succulent',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 70,
    h: 70,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const Pet = ({ r }: { r: number }) => (
        <path
          d="M0 0 C -7 -4 -7 -18 0 -24 C 7 -18 7 -4 0 0 Z"
          transform={`rotate(${r})`}
          fill="#86c06a"
          stroke="#5f9650"
          strokeWidth="2"
        />
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 70">
          {/* pot */}
          <path d="M20 40 h30 l-2 24 a4 4 0 0 1 -4 3 h-18 a4 4 0 0 1 -4 -3 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="17" y="36" width="36" height="9" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx="35" cy="40" rx="16" ry="4" fill={SOIL} />
          {/* rosette */}
          <g transform="translate(35 38)">
            <Pet r={0} />
            <Pet r={72} />
            <Pet r={144} />
            <Pet r={216} />
            <Pet r={288} />
            <path d="M0 -2 C -4 -4 -4 -11 0 -14 C 4 -11 4 -4 0 -2 Z" fill="#9bd87e" stroke="#5f9650" strokeWidth="1.5" />
          </g>
        </svg>
      )
    },
  },

  // ── 5. Flowers in a vase (blooms are the recolorable hero) ──
  {
    kind: 'plant-vase-flowers',
    label: 'Flower Vase',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7508a',
    w: 74,
    h: 98,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.26)
      const Bloom = ({ x, y }: { x: number; y: number }) => (
        <g transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-7" rx="4.5" ry="7" transform={`rotate(${a})`} fill={p.color} stroke={o} strokeWidth="1.8" />
          ))}
          <circle cx="0" cy="0" r="4" fill="#f5d76e" stroke="#d9b53e" strokeWidth="1.5" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 74 98">
          {/* stems */}
          <path d="M37 58 C 24 50 20 34 18 22 M37 58 C 37 44 37 30 37 18 M37 58 C 50 50 54 34 56 22" stroke={STEM} strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* leaves */}
          <ellipse cx="28" cy="46" rx="7" ry="3.5" transform="rotate(-30 28 46)" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" />
          <ellipse cx="47" cy="46" rx="7" ry="3.5" transform="rotate(30 47 46)" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" />
          <Bloom x={18} y={18} />
          <Bloom x={37} y={14} />
          <Bloom x={56} y={18} />
          {/* glass vase */}
          <path d="M27 58 h20 l4 24 a8 8 0 0 1 -8 9 h-16 a8 8 0 0 1 -8 -9 Z" fill="#bfe6f0" stroke="#7fc0d4" strokeWidth="2.5" />
          <rect x="24" y="54" width="26" height="7" rx="3.5" fill="#d6f0f7" stroke="#7fc0d4" strokeWidth="2.5" />
          <line x1="22" y1="78" x2="50" y2="78" stroke="#7fc0d4" strokeWidth="2" opacity="0.6" />
        </svg>
      )
    },
  },

  // ── 6. Little potted tree (round canopy on a trunk; pot is hero) ──
  {
    kind: 'plant-tree',
    label: 'Potted Tree',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 88,
    h: 124,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 88 124">
          {/* canopy */}
          <circle cx="44" cy="34" r="28" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="28" cy="44" r="16" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="60" cy="44" r="16" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="36" cy="26" r="8" fill={LEAF_HI} />
          <circle cx="54" cy="34" r="6" fill={LEAF_HI} />
          {/* trunk */}
          <rect x="39" y="56" width="10" height="34" rx="4" fill="#9a6c45" stroke="#75502f" strokeWidth="2.5" />
          {/* pot */}
          <path d="M28 90 h32 l-4 26 a4 4 0 0 1 -4 3 h-16 a4 4 0 0 1 -4 -3 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="25" y="86" width="38" height="9" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 7. Fern (arching fronds; pot is hero) ──
  {
    kind: 'plant-fern',
    label: 'Fern',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 92,
    h: 100,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const Frond = ({ x, y, r }: { x: number; y: number; r: number }) => (
        <g transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M0 0 Q 4 -28 0 -46" stroke={LEAF_DK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {[6, 14, 22, 30, 38].map((d, i) => (
            <g key={d}>
              <ellipse cx={-3 - i} cy={-d} rx="4" ry="2" transform={`rotate(-40 ${-3 - i} ${-d})`} fill={LEAF} stroke={LEAF_DK} strokeWidth="1.2" />
              <ellipse cx={3 + i} cy={-d} rx="4" ry="2" transform={`rotate(40 ${3 + i} ${-d})`} fill={LEAF} stroke={LEAF_DK} strokeWidth="1.2" />
            </g>
          ))}
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 100">
          <Frond x={46} y={66} r={0} />
          <Frond x={46} y={66} r={-32} />
          <Frond x={46} y={66} r={32} />
          <Frond x={46} y={66} r={-58} />
          <Frond x={46} y={66} r={58} />
          {/* pot */}
          <path d="M30 66 h32 l-4 26 a4 4 0 0 1 -4 3 h-16 a4 4 0 0 1 -4 -3 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="27" y="62" width="38" height="9" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 8. Tulips pot (the tulip blooms are the recolorable hero) ──
  {
    kind: 'plant-tulips',
    label: 'Tulips',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e85d75',
    w: 76,
    h: 96,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.26)
      const Tulip = ({ x, baseY }: { x: number; baseY: number }) => (
        <g>
          <line x1={x} y1={baseY} x2={x} y2={baseY - 30} stroke={STEM} strokeWidth="3" strokeLinecap="round" />
          <path
            d={`M${x} ${baseY - 30} c -8 -2 -10 -14 -6 -20 c 2 5 4 6 6 6 c 2 0 4 -1 6 -6 c 4 6 2 18 -6 20 Z`}
            fill={p.color}
            stroke={o}
            strokeWidth="2"
          />
          <path d={`M${x} ${baseY - 50} v 16`} stroke={o} strokeWidth="1.5" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 76 96">
          {/* leaves */}
          <path d="M30 70 C 18 62 16 44 22 34 C 30 46 32 60 30 70 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2" />
          <path d="M46 70 C 58 62 60 44 54 34 C 46 46 44 60 46 70 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2" />
          <Tulip x={24} baseY={70} />
          <Tulip x={52} baseY={70} />
          <Tulip x={38} baseY={70} />
          {/* pot */}
          <path d="M22 68 h32 l-3 22 a4 4 0 0 1 -4 3 h-18 a4 4 0 0 1 -4 -3 Z" fill="#7a9bd6" stroke="#5a7bb5" strokeWidth="2.5" />
          <rect x="19" y="64" width="38" height="9" rx="4" fill="#8aaae0" stroke="#5a7bb5" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 9. Sunflower pot (the bloom is the recolorable hero) ──
  {
    kind: 'plant-sunflower',
    label: 'Sunflower',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 76,
    h: 116,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.26)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 76 116">
          {/* stem */}
          <line x1="38" y1="84" x2="38" y2="44" stroke={STEM} strokeWidth="4" strokeLinecap="round" />
          {/* leaves */}
          <path d="M38 70 C 24 66 18 54 16 46 C 28 46 36 56 38 70 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2" />
          <path d="M38 60 C 52 56 58 46 60 40 C 48 40 40 48 38 60 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2" />
          {/* petals */}
          <g transform="translate(38 30)">
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse key={i} cx="0" cy="-16" rx="5" ry="10" transform={`rotate(${i * 30})`} fill={p.color} stroke={o} strokeWidth="1.8" />
            ))}
            <circle cx="0" cy="0" r="11" fill="#6b4a32" stroke="#4e3522" strokeWidth="2.5" />
            <circle cx="-3" cy="-3" r="2" fill="#8a6244" />
            <circle cx="3" cy="2" r="2" fill="#8a6244" />
          </g>
          {/* pot */}
          <path d="M24 84 h28 l-3 24 a4 4 0 0 1 -4 3 h-14 a4 4 0 0 1 -4 -3 Z" fill="#d98c5f" stroke="#aa6740" strokeWidth="2.5" />
          <rect x="21" y="80" width="34" height="9" rx="4" fill="#e29a6e" stroke="#aa6740" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 10. Palm (the fronds are the recolorable hero) ──
  {
    kind: 'plant-palm',
    label: 'Palm',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa64a',
    w: 104,
    h: 132,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const Frond = ({ r }: { r: number }) => (
        <path
          d="M0 0 Q 30 -6 56 -2 Q 30 -16 0 0 Z"
          transform={`rotate(${r})`}
          fill={p.color}
          stroke={o}
          strokeWidth="2.5"
        />
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 132">
          {/* trunk */}
          <path d="M48 96 C 46 72 50 54 52 42" stroke="#a9744f" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M48 96 C 46 72 50 54 52 42" stroke="#8a5d3e" strokeWidth="2" strokeDasharray="2 6" fill="none" />
          {/* crown */}
          <g transform="translate(52 40)">
            <Frond r={-20} />
            <Frond r={20} />
            <Frond r={160} />
            <Frond r={200} />
            <Frond r={-90} />
            <Frond r={90} />
          </g>
          {/* coconuts */}
          <circle cx="48" cy="42" r="4" fill="#7d5a3a" stroke="#5e4129" strokeWidth="1.5" />
          <circle cx="56" cy="44" r="4" fill="#7d5a3a" stroke="#5e4129" strokeWidth="1.5" />
          {/* pot */}
          <path d="M34 96 h36 l-4 26 a4 4 0 0 1 -4 3 h-20 a4 4 0 0 1 -4 -3 Z" fill="#e0892f" stroke="#b56b1d" strokeWidth="2.5" />
          <rect x="31" y="92" width="42" height="9" rx="4" fill="#e8a043" stroke="#b56b1d" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 11. Hanging plant (WALL — trailing vines from a pot, hangs from a hook) ──
  {
    kind: 'plant-hanging',
    label: 'Hanging Plant',
    category: 'plants',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 74,
    h: 110,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const Vine = ({ d }: { d: string }) => (
        <path d={d} stroke={STEM} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )
      const Leaf = ({ x, y, r }: { x: number; y: number; r: number }) => (
        <ellipse cx={x} cy={y} rx="5" ry="3" transform={`rotate(${r} ${x} ${y})`} fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" />
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 74 110">
          {/* hanger ropes */}
          <line x1="37" y1="4" x2="20" y2="40" stroke="#b9986a" strokeWidth="2" />
          <line x1="37" y1="4" x2="54" y2="40" stroke="#b9986a" strokeWidth="2" />
          <circle cx="37" cy="5" r="3.5" fill="none" stroke="#8a6c45" strokeWidth="2.5" />
          {/* pot */}
          <path d="M18 40 h38 l-4 14 a4 4 0 0 1 -4 3 h-22 a4 4 0 0 1 -4 -3 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="15" y="36" width="44" height="8" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* trailing vines */}
          <Vine d="M28 56 C 22 72 26 90 22 104" />
          <Vine d="M37 57 C 38 76 34 92 38 106" />
          <Vine d="M46 56 C 52 72 48 90 52 102" />
          <Leaf x={24} y={66} r={-30} /><Leaf x={26} y={80} r={30} /><Leaf x={22} y={94} r={-20} />
          <Leaf x={40} y={70} r={30} /><Leaf x={34} y={86} r={-30} /><Leaf x={38} y={100} r={20} />
          <Leaf x={50} y={66} r={20} /><Leaf x={48} y={82} r={-30} /><Leaf x={52} y={96} r={30} />
        </svg>
      )
    },
  },

  // ── 12. Flower box / window planter (long box, pot/box is hero) ──
  {
    kind: 'plant-flowerbox',
    label: 'Flower Box',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 120,
    h: 78,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const Flower = ({ x, c }: { x: number; c: string }) => (
        <g transform={`translate(${x} 30)`}>
          <line x1="0" y1="14" x2="0" y2="2" stroke={STEM} strokeWidth="2.5" strokeLinecap="round" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-6" rx="3.5" ry="5.5" transform={`rotate(${a})`} fill={c} stroke={shade(c, 0.25)} strokeWidth="1.4" />
          ))}
          <circle cx="0" cy="0" r="3" fill="#f5d76e" stroke="#d9b53e" strokeWidth="1.2" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 78">
          {/* foliage behind */}
          <path d="M18 50 q8 -20 14 -2 M40 50 q6 -22 12 -2 M62 50 q8 -20 14 -2 M86 50 q6 -22 12 -2" stroke={LEAF_DK} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Flower x={24} c="#e7508a" />
          <Flower x={48} c="#f0b429" />
          <Flower x={72} c="#7a9bd6" />
          <Flower x={96} c="#e85d5d" />
          {/* box */}
          <rect x="10" y="46" width="100" height="26" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="10" y="46" width="100" height="9" rx="4" fill={shade(p.color, -0.12)} stroke={o} strokeWidth="2.5" />
          {/* slat detail */}
          <line x1="36" y1="58" x2="36" y2="70" stroke={o} strokeWidth="1.5" opacity="0.5" />
          <line x1="60" y1="58" x2="60" y2="70" stroke={o} strokeWidth="1.5" opacity="0.5" />
          <line x1="84" y1="58" x2="84" y2="70" stroke={o} strokeWidth="1.5" opacity="0.5" />
        </svg>
      )
    },
  },

  // ── 13. Bonsai tree (twisty trunk on a tray; tray/pot is hero) ──
  {
    kind: 'plant-bonsai',
    label: 'Bonsai',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#8a5a3c',
    w: 90,
    h: 86,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 86">
          {/* canopy pads */}
          <ellipse cx="30" cy="24" rx="18" ry="10" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <ellipse cx="62" cy="20" rx="16" ry="9" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <ellipse cx="48" cy="34" rx="14" ry="8" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <ellipse cx="26" cy="22" rx="6" ry="3" fill={LEAF_HI} />
          {/* twisty trunk */}
          <path d="M44 60 C 38 48 50 44 44 34 M44 50 C 50 46 56 40 60 30 M40 48 C 34 42 30 34 30 26" stroke="#7d5230" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* shallow tray */}
          <rect x="26" y="60" width="38" height="12" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="22" y="58" width="46" height="7" rx="3.5" fill={shade(p.color, -0.12)} stroke={o} strokeWidth="2.5" />
          {/* feet */}
          <rect x="29" y="72" width="6" height="5" rx="2" fill={o} />
          <rect x="55" y="72" width="6" height="5" rx="2" fill={o} />
        </svg>
      )
    },
  },

  // ── 14. Hanging macramé pot (WALL — single round pot in a net) ──
  {
    kind: 'plant-macrame',
    label: 'Macramé Pot',
    category: 'plants',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 66,
    h: 104,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 66 104">
          {/* ring + ropes */}
          <circle cx="33" cy="6" r="4" fill="none" stroke="#b9986a" strokeWidth="2.5" />
          <path d="M33 10 C 16 30 16 50 24 62 M33 10 C 50 30 50 50 42 62 M33 10 C 33 34 33 50 33 64" stroke="#c9aa7d" strokeWidth="2" fill="none" />
          <path d="M20 50 q13 8 26 0" stroke="#c9aa7d" strokeWidth="2" fill="none" />
          {/* round pot */}
          <path d="M22 56 a11 11 0 0 0 22 0 Z" fill="#c98a5e" stroke="#9a6843" strokeWidth="2.5" />
          <rect x="20" y="52" width="26" height="8" rx="4" fill="#d89a6e" stroke="#9a6843" strokeWidth="2.5" />
          {/* leafy top (recolorable foliage) */}
          <circle cx="24" cy="46" r="9" fill={p.color} stroke={o} strokeWidth="2.5" />
          <circle cx="42" cy="46" r="9" fill={p.color} stroke={o} strokeWidth="2.5" />
          <circle cx="33" cy="40" r="11" fill={p.color} stroke={o} strokeWidth="2.5" />
          <circle cx="30" cy="36" r="3" fill={shade(p.color, -0.18)} />
        </svg>
      )
    },
  },

  // ── 15. Rose in a pot (single big bloom; the rose is hero) ──
  {
    kind: 'plant-rose',
    label: 'Potted Rose',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 64,
    h: 100,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.26)
      const mid = shade(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 100">
          {/* stem */}
          <line x1="32" y1="72" x2="32" y2="40" stroke={STEM} strokeWidth="3.5" strokeLinecap="round" />
          {/* leaves */}
          <path d="M32 60 C 20 56 16 48 16 42 C 26 44 32 50 32 60 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2" />
          <path d="M32 52 C 44 48 48 40 48 34 C 38 36 34 42 32 52 Z" fill={LEAF} stroke={LEAF_DK} strokeWidth="2" />
          {/* rose bloom: nested swirl */}
          <g transform="translate(32 26)">
            <circle r="15" fill={p.color} stroke={o} strokeWidth="2.5" />
            <path d="M0 11 a11 11 0 1 0 0.1 0" fill="none" stroke={mid} strokeWidth="2.5" />
            <path d="M0 6 a6 6 0 1 0 0.1 0" fill="none" stroke={mid} strokeWidth="2.5" />
            <circle r="2.5" fill={mid} />
          </g>
          {/* pot */}
          <path d="M20 72 h24 l-3 22 a4 4 0 0 1 -4 3 h-10 a4 4 0 0 1 -4 -3 Z" fill="#c98a5e" stroke="#9a6843" strokeWidth="2.5" />
          <rect x="17" y="68" width="30" height="8" rx="4" fill="#d89a6e" stroke="#9a6843" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 16. Mushroom cluster (whimsical; the caps are hero) ──
  {
    kind: 'plant-mushrooms',
    label: 'Mushrooms',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 72,
    h: 64,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const Shroom = ({ x, y, s }: { x: number; y: number; s: number }) => (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          {/* stem */}
          <path d="M-5 0 h10 l-2 -12 a3 3 0 0 0 -6 0 Z" fill="#fbe7cf" stroke="#d9c2a4" strokeWidth="2" />
          {/* cap */}
          <path d="M-13 -12 a13 9 0 0 1 26 0 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* spots */}
          <circle cx="-5" cy="-15" r="2.4" fill="#fff3e0" />
          <circle cx="4" cy="-13" r="2" fill="#fff3e0" />
          <circle cx="0" cy="-19" r="1.6" fill="#fff3e0" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 64">
          {/* mossy ground */}
          <ellipse cx="36" cy="58" rx="30" ry="6" fill={LEAF_DK} />
          <ellipse cx="36" cy="56" rx="28" ry="5" fill={LEAF} />
          <path d="M14 54 q3 -8 5 0 M52 54 q3 -7 5 0" stroke={LEAF_DK2} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Shroom x={24} y={54} s={0.8} />
          <Shroom x={48} y={54} s={0.7} />
          <Shroom x={36} y={52} s={1.15} />
          {/* little face on the big cap */}
          <circle cx="33" cy="34" r="1.5" fill={o} />
          <circle cx="40" cy="34" r="1.5" fill={o} />
          <path d="M33 38 q3.5 2.5 7 0" stroke={o} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      )
    },
  },
]
