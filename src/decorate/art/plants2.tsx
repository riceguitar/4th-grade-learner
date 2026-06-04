import type { RoomStickerDef, RoomStickerProps } from '@/decorate/roomKit'

/**
 * plants2 — a SECOND, cozier set of friendly greenery for the dollhouse.
 * Same Bluey-ish flat vector language as the first set: one flat fill per shape
 * (+ a deeper shade for gentle depth), bold rounded silhouettes, a thin darker
 * outline for definition, and tiny charming details (a heart leaf, a sprig of
 * berries, a sleepy face on a pot).
 *
 * Leans sweet + snug for a 10-year-old's dollhouse: pastel pots, fairy-tale
 * terrariums, a string-of-hearts vine, a heart topiary. The MAIN body uses
 * props.color (recolorable) — usually the planter/vessel, sometimes the blooms
 * where that reads as the hero. Every `kind` ends with '-b' (globally unique).
 */

/** Darken (amt>0) or lighten (amt<0) a hex color — for outlines & shading. */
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

// Shared accent greens / soils so the family feels cohesive with set one.
const LEAF = '#74c25c'
const LEAF_DK = '#5aa64a'
const LEAF_DK2 = '#4a8c3d'
const LEAF_HI = '#8fd178'
const SOIL = '#6b4a32'
const STEM = '#5a8f4a'

export const PLANTS2: RoomStickerDef[] = [
  // ── 1. Tall fiddle-leaf fig (slim trunk, big violin leaves; pot is hero) ──
  {
    kind: 'plant-fiddle-leaf-b',
    label: 'Fiddle-Leaf Fig',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b8c8',
    w: 96,
    h: 156,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.26)
      const Fig = ({ x, y, r }: { x: number; y: number; r: number }) => (
        <g transform={`translate(${x} ${y}) rotate(${r})`}>
          {/* fiddle/violin shaped leaf: wide top, pinched waist */}
          <path
            d="M0 0 C -16 -4 -18 -18 -10 -26 C -16 -34 -12 -48 0 -52 C 12 -48 16 -34 10 -26 C 18 -18 16 -4 0 0 Z"
            fill={LEAF}
            stroke={LEAF_DK2}
            strokeWidth="2.5"
          />
          <line x1="0" y1="-3" x2="0" y2="-48" stroke={LEAF_DK} strokeWidth="2" strokeLinecap="round" />
          <path d="M0 -14 l-7 -4 M0 -14 l7 -4 M0 -32 l-7 -3 M0 -32 l7 -3" stroke={LEAF_DK} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 156">
          {/* slim trunk */}
          <path d="M48 116 C 46 92 50 70 48 44" stroke="#8a5d3e" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* leaves up the stem */}
          <Fig x={48} y={48} r={4} />
          <Fig x={34} y={68} r={-34} />
          <Fig x={64} y={72} r={36} />
          <Fig x={36} y={96} r={-22} />
          <Fig x={62} y={100} r={24} />
          <circle cx="44" cy="40" r="5" fill={LEAF_HI} />
          {/* tall tapered pot */}
          <path d="M30 116 h36 l-5 32 a4 4 0 0 1 -4 3 h-18 a4 4 0 0 1 -4 -3 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="27" y="111" width="42" height="10" rx="5" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 2. String of hearts (WALL — trailing heart-leaf vine on a hook) ──
  {
    kind: 'plant-string-of-hearts-b',
    label: 'String of Hearts',
    category: 'plants',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7fb86a',
    w: 72,
    h: 132,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      const Heart = ({ x, y, s }: { x: number; y: number; s: number }) => (
        <path
          d={`M${x} ${y} c ${-3 * s} ${-3 * s} ${-7 * s} ${1 * s} 0 ${6 * s} c ${7 * s} ${-5 * s} ${3 * s} ${-9 * s} 0 ${-6 * s} Z`}
          fill={p.color}
          stroke={o}
          strokeWidth="1.6"
        />
      )
      // a wavy trailing vine described once, leaves clipped along it
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 132">
          {/* little wall hook + shelf knob */}
          <circle cx="20" cy="8" r="4" fill="none" stroke="#b9986a" strokeWidth="2.5" />
          <rect x="14" y="11" width="44" height="9" rx="4" fill="#d6b27e" stroke="#a9844f" strokeWidth="2.5" />
          {/* tiny tucked planter under the shelf */}
          <path d="M24 20 h24 l-3 12 a3 3 0 0 1 -3 2 h-12 a3 3 0 0 1 -3 -2 Z" fill={hi} stroke={o} strokeWidth="2" />
          {/* trailing vines */}
          <path d="M30 34 C 22 52 30 70 24 90 C 20 104 26 116 22 126" stroke={STEM} strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M42 34 C 50 52 42 72 48 92 C 52 106 46 118 50 128" stroke={STEM} strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M36 34 C 34 56 38 78 35 100 C 33 112 37 120 35 130" stroke={STEM} strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* hearts threaded along each vine */}
          <Heart x={27} y={44} s={1} /><Heart x={28} y={60} s={1.1} /><Heart x={26} y={78} s={1} /><Heart x={23} y={96} s={1.1} /><Heart x={23} y={114} s={1} />
          <Heart x={45} y={46} s={1.1} /><Heart x={45} y={64} s={1} /><Heart x={47} y={82} s={1.1} /><Heart x={49} y={102} s={1} /><Heart x={49} y={120} s={1.1} />
          <Heart x={36} y={50} s={1} /><Heart x={37} y={70} s={1.1} /><Heart x={35} y={90} s={1} /><Heart x={36} y={110} s={1.1} />
        </svg>
      )
    },
  },

  // ── 3. Bonsai (cloud-pad canopy on a footed pot; the foliage is hero) ──
  {
    kind: 'plant-bonsai-cloud-b',
    label: 'Cloud Bonsai',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7fb86a',
    w: 96,
    h: 92,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      const Pad = ({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) => (
        <g>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx={cx - rx * 0.35} cy={cy - ry * 0.35} rx={rx * 0.3} ry={ry * 0.3} fill={hi} />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 92">
          {/* twisty trunk + branches */}
          <path d="M46 64 C 40 52 52 50 46 38 M46 50 C 54 48 62 44 70 30 M44 48 C 36 42 28 38 26 26" stroke="#7d5230" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* cloud pads */}
          <Pad cx={26} cy={24} rx={17} ry={10} />
          <Pad cx={70} cy={26} rx={16} ry={9} />
          <Pad cx={48} cy={32} rx={14} ry={8} />
          {/* footed rectangular tray */}
          <rect x="28" y="64" width="40" height="13" rx="4" fill="#c98a5e" stroke="#9a6843" strokeWidth="2.5" />
          <rect x="24" y="61" width="48" height="7" rx="3.5" fill="#d89a6e" stroke="#9a6843" strokeWidth="2.5" />
          <rect x="31" y="77" width="6" height="6" rx="2" fill="#9a6843" />
          <rect x="59" y="77" width="6" height="6" rx="2" fill="#9a6843" />
        </svg>
      )
    },
  },

  // ── 4. Terrarium (glass dome with a tiny world; the plants are hero) ──
  {
    kind: 'plant-terrarium-b',
    label: 'Terrarium',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 86,
    h: 96,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 96">
          {/* wooden base */}
          <rect x="16" y="78" width="54" height="12" rx="5" fill="#c98a5e" stroke="#9a6843" strokeWidth="2.5" />
          {/* glass dome */}
          <path d="M20 80 a23 30 0 0 1 46 0 Z" fill="#d6f0f7" stroke="#7fc0d4" strokeWidth="2.5" opacity="0.85" />
          {/* brass cap */}
          <circle cx="43" cy="22" r="4" fill="#f0c75e" stroke="#d3a23a" strokeWidth="2" />
          {/* inner world: soil mound */}
          <path d="M22 80 a21 16 0 0 1 42 0 Z" fill={SOIL} />
          <path d="M22 80 a21 12 0 0 1 42 0 Z" fill="#8a6244" />
          {/* tiny recolorable plant cluster */}
          <circle cx="34" cy="66" r="8" fill={p.color} stroke={o} strokeWidth="2" />
          <circle cx="50" cy="68" r="7" fill={p.color} stroke={o} strokeWidth="2" />
          <circle cx="43" cy="60" r="9" fill={p.color} stroke={o} strokeWidth="2" />
          <circle cx="40" cy="57" r="2.4" fill={shade(p.color, -0.18)} />
          {/* a little red toadstool inside */}
          <path d="M56 78 h6 l-1.5 -8 a4.5 3 0 0 0 -3 0 Z" fill="#fbe7cf" stroke="#d9c2a4" strokeWidth="1.4" />
          <path d="M53 70 a6 4 0 0 1 12 0 Z" fill="#e8806b" stroke="#c25b46" strokeWidth="1.6" />
          <circle cx="57" cy="69" r="1.3" fill="#fff3e0" />
          <circle cx="61" cy="70" r="1" fill="#fff3e0" />
          {/* glass shine */}
          <path d="M30 70 a17 22 0 0 1 6 -34" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
        </svg>
      )
    },
  },

  // ── 5. Herb pots row (three little kitchen herbs on a tray; tray is hero) ──
  {
    kind: 'plant-herb-row-b',
    label: 'Herb Pots',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 120,
    h: 86,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.26)
      const Pot = ({ x }: { x: number }) => (
        <g>
          <path d={`M${x - 11} 54 h22 l-2 18 a3 3 0 0 1 -3 2 h-12 a3 3 0 0 1 -3 -2 Z`} fill={shade(p.color, -0.08)} stroke={o} strokeWidth="2.2" />
          <rect x={x - 13} y="50" width="26" height="8" rx="3.5" fill={p.color} stroke={o} strokeWidth="2.2" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 86">
          {/* basil — round leaves */}
          <g>
            <circle cx="24" cy="40" r="8" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2" />
            <circle cx="34" cy="42" r="7" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2" />
            <circle cx="29" cy="32" r="8" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2" />
            <circle cx="26" cy="30" r="2.4" fill={LEAF_HI} />
          </g>
          {/* chives / sprouts — upright blades */}
          <path d="M60 56 C 58 44 56 36 56 30 M60 56 C 60 44 60 34 60 28 M60 56 C 62 44 64 36 65 32" stroke={LEAF_DK} strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* mint — paired leaves on a stem */}
          <g>
            <path d="M96 56 C 96 46 96 38 96 30" stroke={LEAF_DK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <ellipse cx="89" cy="44" rx="6" ry="3.2" transform="rotate(-28 89 44)" fill={LEAF} stroke={LEAF_DK2} strokeWidth="1.6" />
            <ellipse cx="103" cy="44" rx="6" ry="3.2" transform="rotate(28 103 44)" fill={LEAF} stroke={LEAF_DK2} strokeWidth="1.6" />
            <ellipse cx="90" cy="34" rx="5" ry="3" transform="rotate(-28 90 34)" fill={LEAF} stroke={LEAF_DK2} strokeWidth="1.6" />
            <ellipse cx="102" cy="34" rx="5" ry="3" transform="rotate(28 102 34)" fill={LEAF} stroke={LEAF_DK2} strokeWidth="1.6" />
          </g>
          <Pot x={29} />
          <Pot x={60} />
          <Pot x={96} />
          {/* wooden tray they sit in */}
          <rect x="8" y="70" width="104" height="12" rx="5" fill="#c98a5e" stroke="#9a6843" strokeWidth="2.5" />
          <rect x="8" y="70" width="104" height="5" rx="2.5" fill="#d89a6e" stroke="#9a6843" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 6. Daisy pot (cheery white daisies in a pot; the pot is hero) ──
  {
    kind: 'plant-daisy-b',
    label: 'Daisy Pot',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 78,
    h: 104,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.26)
      const Daisy = ({ x, y }: { x: number; y: number }) => (
        <g transform={`translate(${x} ${y})`}>
          {Array.from({ length: 9 }).map((_, i) => (
            <ellipse key={i} cx="0" cy="-9" rx="3.2" ry="7" transform={`rotate(${i * 40})`} fill="#fffdf6" stroke="#e6dcc0" strokeWidth="1.3" />
          ))}
          <circle cx="0" cy="0" r="5" fill="#f4b740" stroke="#d99a2a" strokeWidth="1.6" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 104">
          {/* stems */}
          <path d="M39 66 C 26 58 22 44 22 32 M39 66 C 39 50 39 38 39 26 M39 66 C 52 58 56 44 56 32" stroke={STEM} strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* leaves */}
          <ellipse cx="30" cy="52" rx="7" ry="3.4" transform="rotate(-30 30 52)" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.6" />
          <ellipse cx="48" cy="52" rx="7" ry="3.4" transform="rotate(30 48 52)" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.6" />
          <Daisy x={22} y={28} />
          <Daisy x={56} y={28} />
          <Daisy x={39} y={22} />
          {/* rounded pot with a sweet face */}
          <path d="M22 66 h34 l-4 26 a5 5 0 0 1 -5 4 h-16 a5 5 0 0 1 -5 -4 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="19" y="62" width="40" height="9" rx="4.5" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="2.5" />
          <circle cx="33" cy="80" r="1.8" fill={o} />
          <circle cx="45" cy="80" r="1.8" fill={o} />
          <path d="M33 85 q6 4 12 0" stroke={o} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="29" cy="84" r="2.4" fill="#f6a6a0" opacity="0.7" />
          <circle cx="49" cy="84" r="2.4" fill="#f6a6a0" opacity="0.7" />
        </svg>
      )
    },
  },

  // ── 7. Rose bush pot (bushy shrub dotted with roses; the blooms are hero) ──
  {
    kind: 'plant-rose-bush-b',
    label: 'Rose Bush',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7708f',
    w: 92,
    h: 116,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const mid = shade(p.color, 0.14)
      const Rose = ({ x, y, r }: { x: number; y: number; r: number }) => (
        <g transform={`translate(${x} ${y})`}>
          <circle r={r} fill={p.color} stroke={o} strokeWidth="2" />
          <path d={`M0 ${r * 0.7} a${r * 0.7} ${r * 0.7} 0 1 0 0.1 0`} fill="none" stroke={mid} strokeWidth="1.8" />
          <circle r={r * 0.3} fill={mid} />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 116">
          {/* bushy foliage mound */}
          <circle cx="34" cy="46" r="22" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="58" cy="46" r="22" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="46" cy="32" r="22" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="46" cy="50" r="20" fill={LEAF} stroke={LEAF_DK2} strokeWidth="2.5" />
          <circle cx="34" cy="28" r="6" fill={LEAF_HI} />
          {/* roses scattered through the bush */}
          <Rose x={34} y={40} r={8} />
          <Rose x={58} y={42} r={7} />
          <Rose x={47} y={26} r={9} />
          <Rose x={42} y={56} r={6} />
          <Rose x={62} y={58} r={6} />
          {/* pot */}
          <path d="M30 78 h32 l-4 28 a5 5 0 0 1 -5 4 h-14 a5 5 0 0 1 -5 -4 Z" fill="#c98a5e" stroke="#9a6843" strokeWidth="2.5" />
          <rect x="27" y="74" width="38" height="9" rx="4.5" fill="#d89a6e" stroke="#9a6843" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 8. Snake plant (tall upright sword leaves; pot is hero) ──
  {
    kind: 'plant-snake-b',
    label: 'Snake Plant',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 80,
    h: 148,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.26)
      const Blade = ({ x, h, r }: { x: number; h: number; r: number }) => (
        <g transform={`translate(${x} 108) rotate(${r})`}>
          <path
            d={`M0 0 C -6 ${-h * 0.5} -5 ${-h * 0.9} 0 ${-h} C 5 ${-h * 0.9} 6 ${-h * 0.5} 0 0 Z`}
            fill={LEAF}
            stroke={LEAF_DK2}
            strokeWidth="2.5"
          />
          {/* variegated yellow edge */}
          <path d={`M0 -4 C -5 ${-h * 0.5} -4 ${-h * 0.9} 0 ${-h + 2}`} stroke="#e8d36a" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* darker mottle stripes */}
          <path d={`M0 -10 l-3 -2 M0 -28 l3 -2 M0 -46 l-3 -2`} stroke={LEAF_DK} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 148">
          <Blade x={40} h={96} r={0} />
          <Blade x={40} h={86} r={-16} />
          <Blade x={40} h={86} r={16} />
          <Blade x={40} h={66} r={-30} />
          <Blade x={40} h={66} r={30} />
          {/* cylindrical pot */}
          <path d="M24 108 h32 l-2 30 a4 4 0 0 1 -4 3 h-20 a4 4 0 0 1 -4 -3 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="22" y="104" width="36" height="9" rx="4.5" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 9. Watering-can planter (a flowery can repurposed as a pot; can is hero) ──
  {
    kind: 'plant-watering-can-b',
    label: 'Watering Can Planter',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7ec8d6',
    w: 108,
    h: 96,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const hi = shade(p.color, -0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 108 96">
          {/* flowers spilling out the top */}
          <g>
            <line x1="40" y1="52" x2="34" y2="30" stroke={STEM} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="52" y1="52" x2="52" y2="24" stroke={STEM} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="64" y1="52" x2="70" y2="32" stroke={STEM} strokeWidth="2.5" strokeLinecap="round" />
            {[
              { x: 34, y: 28, c: '#f0b429' },
              { x: 52, y: 22, c: '#e7508a' },
              { x: 70, y: 30, c: '#a98ad6' },
            ].map((f, k) => (
              <g key={k} transform={`translate(${f.x} ${f.y})`}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="-6" rx="4" ry="6" transform={`rotate(${a})`} fill={f.c} stroke={shade(f.c, 0.25)} strokeWidth="1.4" />
                ))}
                <circle r="3.2" fill="#fff3c4" stroke="#e3c25a" strokeWidth="1.2" />
              </g>
            ))}
            <ellipse cx="44" cy="44" rx="6" ry="3" transform="rotate(-26 44 44)" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" />
            <ellipse cx="62" cy="44" rx="6" ry="3" transform="rotate(26 62 44)" fill={LEAF} stroke={LEAF_DK} strokeWidth="1.5" />
          </g>
          {/* can body */}
          <path d="M34 52 h40 l-4 36 a5 5 0 0 1 -5 4 h-22 a5 5 0 0 1 -5 -4 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="31" y="48" width="46" height="8" rx="4" fill={hi} stroke={o} strokeWidth="2.5" />
          {/* handle arching over */}
          <path d="M38 50 C 40 24 70 24 72 50" fill="none" stroke={o} strokeWidth="4" strokeLinecap="round" />
          {/* spout */}
          <path d="M34 64 C 18 64 12 76 8 84 L 18 86 C 22 78 28 72 36 74 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* rose/sprinkler head */}
          <ellipse cx="11" cy="85" rx="5" ry="4" fill={hi} stroke={o} strokeWidth="2" />
          <circle cx="9" cy="84" r="0.9" fill={o} /><circle cx="12" cy="83" r="0.9" fill={o} /><circle cx="11" cy="87" r="0.9" fill={o} />
          {/* dot detail on body */}
          <circle cx="48" cy="70" r="2" fill={hi} />
          <circle cx="60" cy="76" r="2" fill={hi} />
        </svg>
      )
    },
  },

  // ── 10. Mushroom cluster (a storybook trio of tall toadstools; caps are hero) ──
  {
    kind: 'plant-toadstools-b',
    label: 'Toadstool Cluster',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e36b6b',
    w: 92,
    h: 92,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const Toad = ({ x, y, s, face }: { x: number; y: number; s: number; face?: boolean }) => (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          {/* tall stem */}
          <path d="M-6 0 h12 l-2 -22 a4 4 0 0 0 -8 0 Z" fill="#fbf2e2" stroke="#ddc9a8" strokeWidth="2" />
          {/* little skirt ring */}
          <path d="M-7 -18 q7 4 14 0" stroke="#ddc9a8" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* domed cap */}
          <path d="M-15 -22 a15 13 0 0 1 30 0 Z" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* spots */}
          <circle cx="-6" cy="-27" r="2.6" fill="#fff4e3" />
          <circle cx="4" cy="-24" r="2.2" fill="#fff4e3" />
          <circle cx="0" cy="-32" r="1.8" fill="#fff4e3" />
          <circle cx="-9" cy="-22" r="1.6" fill="#fff4e3" />
          {face && (
            <g>
              <circle cx="-4" cy="-9" r="1.4" fill="#7d5230" />
              <circle cx="4" cy="-9" r="1.4" fill="#7d5230" />
              <path d="M-4 -5 q4 3 8 0" stroke="#7d5230" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <circle cx="-7" cy="-6" r="1.6" fill="#f6a6a0" opacity="0.7" />
              <circle cx="7" cy="-6" r="1.6" fill="#f6a6a0" opacity="0.7" />
            </g>
          )}
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 92">
          {/* grassy base */}
          <ellipse cx="46" cy="84" rx="38" ry="7" fill={LEAF_DK} />
          <ellipse cx="46" cy="82" rx="34" ry="6" fill={LEAF} />
          <path d="M16 80 q3 -8 5 0 M70 80 q3 -7 5 0 M58 81 q2 -6 4 0" stroke={LEAF_DK2} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Toad x={26} y={80} s={0.78} />
          <Toad x={66} y={80} s={0.72} />
          <Toad x={46} y={78} s={1.15} face />
        </svg>
      )
    },
  },

  // ── 11. Topiary (a trimmed heart-shaped shrub on a pedestal; shrub is hero) ──
  {
    kind: 'plant-topiary-heart-b',
    label: 'Heart Topiary',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7fb86a',
    w: 84,
    h: 132,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const hi = shade(p.color, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 132">
          {/* trunk */}
          <rect x="38" y="58" width="8" height="42" rx="4" fill="#8a5d3e" stroke="#6b462b" strokeWidth="2.5" />
          {/* clipped heart shrub */}
          <path
            d="M42 22 C 30 6 8 14 8 34 C 8 52 30 60 42 70 C 54 60 76 52 76 34 C 76 14 54 6 42 22 Z"
            fill={p.color}
            stroke={o}
            strokeWidth="2.5"
          />
          {/* leafy texture dabs */}
          <circle cx="24" cy="30" r="4" fill={hi} />
          <circle cx="34" cy="22" r="3.5" fill={hi} />
          <circle cx="52" cy="26" r="4" fill={hi} />
          <circle cx="42" cy="48" r="4" fill={hi} />
          <circle cx="60" cy="34" r="3.5" fill={hi} />
          <circle cx="20" cy="42" r="3" fill={hi} />
          {/* a tiny blossom tucked in */}
          <g transform="translate(42 30)">
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-4" rx="2.6" ry="4" transform={`rotate(${a})`} fill="#f6c1d4" stroke="#e09bb6" strokeWidth="1" />
            ))}
            <circle r="2.2" fill="#fff3c4" />
          </g>
          {/* footed urn pedestal */}
          <path d="M28 100 h28 l-3 16 a4 4 0 0 1 -4 3 h-14 a4 4 0 0 1 -4 -3 Z" fill="#d6b27e" stroke="#a9844f" strokeWidth="2.5" />
          <rect x="25" y="96" width="34" height="8" rx="4" fill="#e2c690" stroke="#a9844f" strokeWidth="2.5" />
          <rect x="32" y="119" width="20" height="6" rx="3" fill="#c79f6e" stroke="#a9844f" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 12. Flower trellis (a lattice arch climbed by roses; trellis is hero) ──
  {
    kind: 'plant-trellis-b',
    label: 'Flower Trellis',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 96,
    h: 152,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const Bloom = ({ x, y, c }: { x: number; y: number; c: string }) => (
        <g transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-5" rx="3.4" ry="5" transform={`rotate(${a})`} fill={c} stroke={shade(c, 0.25)} strokeWidth="1.2" />
          ))}
          <circle r="2.6" fill="#fff3c4" stroke="#e3c25a" strokeWidth="1" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 152">
          {/* arched lattice frame */}
          <path d="M18 132 V 40 a30 30 0 0 1 60 0 V 132" fill="none" stroke={p.color} strokeWidth="6" strokeLinecap="round" />
          <path d="M18 132 V 40 a30 30 0 0 1 60 0 V 132" fill="none" stroke={o} strokeWidth="1.6" opacity="0.5" />
          {/* lattice slats */}
          {[56, 78, 100, 120].map((y) => (
            <line key={`h${y}`} x1="20" y1={y} x2="76" y2={y} stroke={p.color} strokeWidth="4" strokeLinecap="round" />
          ))}
          {[33, 48, 63].map((x) => (
            <line key={`v${x}`} x1={x} y1="44" x2={x} y2="130" stroke={p.color} strokeWidth="4" strokeLinecap="round" />
          ))}
          {/* climbing vines */}
          <path d="M20 130 C 30 110 18 90 28 70 C 34 56 26 48 34 40" stroke={STEM} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M76 130 C 66 108 78 88 68 68 C 62 54 70 46 62 40" stroke={STEM} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* leaves on the vines */}
          {[[24, 118], [22, 96], [30, 78], [70, 116], [72, 94], [64, 76]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="5" ry="2.8" transform={`rotate(${i % 2 ? 30 : -30} ${x} ${y})`} fill={LEAF} stroke={LEAF_DK} strokeWidth="1.4" />
          ))}
          {/* roses climbing */}
          <Bloom x={26} y={108} c="#e7708f" />
          <Bloom x={24} y={86} c="#f0b429" />
          <Bloom x={32} y={64} c="#e7708f" />
          <Bloom x={40} y={42} c="#a98ad6" />
          <Bloom x={72} y={104} c="#a98ad6" />
          <Bloom x={70} y={82} c="#e7708f" />
          <Bloom x={62} y={60} c="#f0b429" />
          <Bloom x={56} y={40} c="#e7708f" />
        </svg>
      )
    },
  },

  // ── 13. Lavender pot (fragrant purple spikes; the blooms are hero) ──
  {
    kind: 'plant-lavender-b',
    label: 'Lavender',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a98ad6',
    w: 78,
    h: 112,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const hi = shade(p.color, -0.16)
      const Spike = ({ x, baseY, top, r }: { x: number; baseY: number; top: number; r: number }) => (
        <g transform={`rotate(${r} ${x} ${baseY})`}>
          <line x1={x} y1={baseY} x2={x} y2={top} stroke={STEM} strokeWidth="2.5" strokeLinecap="round" />
          {Array.from({ length: 6 }).map((_, i) => {
            const yy = top + i * 5
            return <ellipse key={i} cx={x} cy={yy} rx="4" ry="3" fill={i % 2 ? p.color : hi} stroke={o} strokeWidth="1.2" />
          })}
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 112">
          <Spike x={39} baseY={74} top={24} r={0} />
          <Spike x={28} baseY={74} top={30} r={-14} />
          <Spike x={50} baseY={74} top={30} r={14} />
          <Spike x={22} baseY={74} top={40} r={-26} />
          <Spike x={56} baseY={74} top={40} r={26} />
          {/* silvery leaves */}
          <path d="M30 76 C 22 70 20 60 22 54 M48 76 C 56 70 58 60 56 54" stroke="#9fb56a" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* pot */}
          <path d="M24 74 h30 l-3 26 a5 5 0 0 1 -5 4 h-14 a5 5 0 0 1 -5 -4 Z" fill="#fbe7cf" stroke="#d9bf9a" strokeWidth="2.5" />
          <rect x="21" y="70" width="36" height="9" rx="4.5" fill="#f3d8b8" stroke="#d9bf9a" strokeWidth="2.5" />
          {/* dotted band */}
          <circle cx="30" cy="86" r="1.6" fill={p.color} /><circle cx="39" cy="88" r="1.6" fill={p.color} /><circle cx="48" cy="86" r="1.6" fill={p.color} />
        </svg>
      )
    },
  },

  // ── 14. Cherry-blossom bonsai-tree (pink blossom canopy; blossoms are hero) ──
  {
    kind: 'plant-blossom-tree-b',
    label: 'Blossom Tree',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f4b6cd',
    w: 100,
    h: 136,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.22)
      const hi = shade(p.color, -0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 136">
          {/* trunk + branches */}
          <path d="M50 104 C 48 84 50 70 50 56 M50 72 C 42 64 34 58 28 50 M50 70 C 60 62 68 58 74 48" stroke="#8a5d3e" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* fluffy blossom clouds */}
          <circle cx="30" cy="44" r="18" fill={p.color} stroke={o} strokeWidth="2.5" />
          <circle cx="72" cy="44" r="18" fill={p.color} stroke={o} strokeWidth="2.5" />
          <circle cx="50" cy="30" r="20" fill={p.color} stroke={o} strokeWidth="2.5" />
          <circle cx="50" cy="48" r="18" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* blossom dots */}
          {[[26, 40], [38, 30], [50, 22], [62, 32], [74, 42], [44, 48], [58, 50], [34, 52]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <circle key={a} cx="0" cy="-3" r="1.7" transform={`rotate(${a})`} fill={hi} />
              ))}
              <circle r="1.3" fill="#fff3c4" />
            </g>
          ))}
          {/* a couple of petals drifting down */}
          <ellipse cx="22" cy="74" rx="2.4" ry="1.4" transform="rotate(30 22 74)" fill={hi} />
          <ellipse cx="78" cy="80" rx="2.4" ry="1.4" transform="rotate(-30 78 80)" fill={hi} />
          {/* pot */}
          <path d="M34 104 h32 l-4 24 a5 5 0 0 1 -5 4 h-14 a5 5 0 0 1 -5 -4 Z" fill="#c98a5e" stroke="#9a6843" strokeWidth="2.5" />
          <rect x="31" y="100" width="38" height="9" rx="4.5" fill="#d89a6e" stroke="#9a6843" strokeWidth="2.5" />
        </svg>
      )
    },
  },

  // ── 15. Air-plant on driftwood (tillandsia perched on wood; plant is hero) ──
  {
    kind: 'plant-air-driftwood-b',
    label: 'Air Plant',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 86,
    h: 72,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.3)
      const Spear = ({ r, len }: { r: number; len: number }) => (
        <path
          d={`M0 0 C -3 ${-len * 0.5} -2 ${-len * 0.85} 0 ${-len} C 2 ${-len * 0.85} 3 ${-len * 0.5} 0 0 Z`}
          transform={`rotate(${r})`}
          fill={p.color}
          stroke={o}
          strokeWidth="1.8"
        />
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 72">
          {/* driftwood log */}
          <path d="M10 56 C 22 48 64 48 78 56 C 64 64 22 64 10 56 Z" fill="#c0a07a" stroke="#9a7d56" strokeWidth="2.5" />
          <path d="M22 54 q20 -4 40 0 M26 58 q16 3 34 0" stroke="#9a7d56" strokeWidth="1.4" fill="none" />
          {/* a knot in the wood */}
          <ellipse cx="66" cy="54" rx="3" ry="2" fill="#9a7d56" />
          {/* tillandsia rosette perched on top */}
          <g transform="translate(38 48)">
            <Spear r={0} len={30} />
            <Spear r={-26} len={26} />
            <Spear r={26} len={26} />
            <Spear r={-50} len={20} />
            <Spear r={50} len={20} />
            <Spear r={-74} len={14} />
            <Spear r={74} len={14} />
            <circle cy="-2" r="2.4" fill={shade(p.color, -0.2)} />
          </g>
          {/* a tiny second pup */}
          <g transform="translate(60 50) scale(0.55)">
            <Spear r={0} len={26} />
            <Spear r={-30} len={20} />
            <Spear r={30} len={20} />
          </g>
        </svg>
      )
    },
  },

  // ── 16. Pansy basket (a low woven basket frothing with pansies; blooms hero) ──
  {
    kind: 'plant-pansy-basket-b',
    label: 'Pansy Basket',
    category: 'plants',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b388d6',
    w: 110,
    h: 84,
    render: (p: RoomStickerProps) => {
      const o = shade(p.color, 0.28)
      const hi = shade(p.color, -0.16)
      const Pansy = ({ x, y, s }: { x: number; y: number; s: number }) => (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          {/* two big upper petals */}
          <ellipse cx="-5" cy="-5" rx="6" ry="7" fill={p.color} stroke={o} strokeWidth="1.4" />
          <ellipse cx="5" cy="-5" rx="6" ry="7" fill={p.color} stroke={o} strokeWidth="1.4" />
          {/* three lower petals */}
          <ellipse cx="-7" cy="3" rx="5.5" ry="6" fill={hi} stroke={o} strokeWidth="1.4" />
          <ellipse cx="7" cy="3" rx="5.5" ry="6" fill={hi} stroke={o} strokeWidth="1.4" />
          <ellipse cx="0" cy="6" rx="6" ry="6.5" fill={hi} stroke={o} strokeWidth="1.4" />
          {/* yellow eye + dark whiskers */}
          <circle cx="0" cy="0" r="3" fill="#fff3c4" stroke="#e3c25a" strokeWidth="1.2" />
          <path d="M0 0 l-4 4 M0 0 l4 4 M0 0 l0 5" stroke={shade(p.color, 0.4)} strokeWidth="1.1" strokeLinecap="round" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 84">
          {/* leafy backing */}
          <path d="M22 54 q6 -16 12 -2 M44 54 q6 -18 12 -2 M66 54 q6 -16 12 -2 M86 54 q5 -14 10 -2" stroke={LEAF_DK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <Pansy x={28} y={36} s={1} />
          <Pansy x={50} y={30} s={1.1} />
          <Pansy x={72} y={34} s={1} />
          <Pansy x={88} y={40} s={0.85} />
          <Pansy x={40} y={46} s={0.9} />
          <Pansy x={62} y={46} s={0.95} />
          {/* low woven basket */}
          <path d="M14 56 h82 l-6 22 a5 5 0 0 1 -5 3 h-60 a5 5 0 0 1 -5 -3 Z" fill="#cf9a64" stroke="#9a6e3f" strokeWidth="2.5" />
          <rect x="11" y="52" width="88" height="9" rx="4.5" fill="#dcab78" stroke="#9a6e3f" strokeWidth="2.5" />
          {/* weave texture */}
          {[26, 40, 54, 68, 82].map((x) => (
            <line key={x} x1={x} y1="62" x2={x - 2} y2="80" stroke="#9a6e3f" strokeWidth="1.4" opacity="0.6" />
          ))}
          <path d="M18 68 q37 5 74 0 M20 74 q35 4 70 0" stroke="#9a6e3f" strokeWidth="1.4" fill="none" opacity="0.6" />
        </svg>
      )
    },
  },
]
