import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * PETS2 — a SECOND set of flat, friendly "Bluey-ish" inline-SVG critters for the
 * dollhouse. Sweet, cozy, fairy-tale cuddly fare for a 10-year-old's dollhouse.
 * Bottom-anchored in each viewBox so floor pets visibly "sit" on the floor.
 * The MAIN body uses p.color (recolorable); fixed accents for fur/faces/etc.
 *
 * Every `kind` here is globally unique and suffixed with '-b' (this is the
 * second set). None of these duplicate Boba/Gizmo or the first PETS file.
 */

/** Darken a hex color by `amt` (0..1) for a gentle same-hue outline/shade. */
function darken(hex: string, amt = 0.16): string {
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
  const to = (v: number) => v.toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

export const PETS2: RoomStickerDef[] = [
  // ---------------------------------------------------------------- Orange tabby
  {
    kind: 'pet-tabby-b',
    label: 'Orange Tabby',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8943f',
    w: 86,
    h: 100,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.22)
      const stripe = darken(c, 0.18)
      const belly = darken(c, -0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 100">
          {/* tail swooshed up the side */}
          <path d="M66 88 C84 86 84 58 70 62 C80 66 74 80 62 82 Z" fill={c} stroke={line} strokeWidth={2} />
          <path d="M76 66 q3 6 -1 12 M70 78 q4 2 9 0" fill="none" stroke={stripe} strokeWidth={2.4} strokeLinecap="round" />
          {/* sitting body */}
          <path d="M43 46 C20 46 18 78 22 96 L64 96 C68 78 66 46 43 46 Z" fill={c} stroke={line} strokeWidth={2.5} />
          <path d="M43 62 C33 62 31 84 35 96 L51 96 C55 84 53 62 43 62 Z" fill={belly} opacity={0.6} />
          {/* tabby body stripes */}
          <path d="M30 60 q3 6 0 12 M56 60 q-3 6 0 12 M43 56 q0 7 0 12" fill="none" stroke={stripe} strokeWidth={2.4} strokeLinecap="round" />
          {/* front paws */}
          <ellipse cx={34} cy={94} rx={7} ry={5} fill={belly} stroke={line} strokeWidth={1.5} />
          <ellipse cx={52} cy={94} rx={7} ry={5} fill={belly} stroke={line} strokeWidth={1.5} />
          {/* head */}
          <circle cx={43} cy={32} r={23} fill={c} stroke={line} strokeWidth={2.5} />
          {/* ears */}
          <path d="M24 20 L21 1 L41 14 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M62 20 L65 1 L45 14 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M27 16 L26 6 L35 12 Z" fill="#ffc6bd" />
          <path d="M59 16 L60 6 L51 12 Z" fill="#ffc6bd" />
          {/* forehead "M" tabby mark */}
          <path d="M37 14 l2 8 M43 12 v9 M49 14 l-2 8" fill="none" stroke={stripe} strokeWidth={2} strokeLinecap="round" />
          {/* face */}
          <ellipse cx={35} cy={32} rx={3.2} ry={4} fill="#2f4a1f" />
          <ellipse cx={51} cy={32} rx={3.2} ry={4} fill="#2f4a1f" />
          <circle cx={36} cy={30.5} r={1} fill="#fff" />
          <circle cx={52} cy={30.5} r={1} fill="#fff" />
          <path d="M43 38 l-2.5 3 h5 Z" fill="#e98b8b" />
          <path d="M43 41 q-4 4 -8 2 M43 41 q4 4 8 2" fill="none" stroke="#2a2a2a" strokeWidth={1.6} strokeLinecap="round" />
          {/* cheek stripes + whiskers */}
          <path d="M22 28 l8 2 M22 34 l8 0 M64 28 l-8 2 M64 34 l-8 0" fill="none" stroke={stripe} strokeWidth={1.6} strokeLinecap="round" />
          <path d="M31 37 L16 35 M31 40 L17 42 M55 37 L70 35 M55 40 L69 42" stroke={line} strokeWidth={1.1} strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Black cat
  {
    kind: 'pet-blackcat-b',
    label: 'Black Cat',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#42404a',
    w: 78,
    h: 102,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.28)
      const hi = darken(c, -0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 102">
          {/* tall curling tail */}
          <path d="M58 84 C76 82 78 50 60 54 C72 58 66 76 54 78 Z" fill={c} stroke={line} strokeWidth={2} />
          {/* tall slim sitting body */}
          <path d="M39 44 C19 44 18 80 24 98 L54 98 C60 80 59 44 39 44 Z" fill={c} stroke={line} strokeWidth={2.5} />
          {/* glossy sheen */}
          <path d="M30 56 q-2 18 2 34" fill="none" stroke={hi} strokeWidth={3} strokeLinecap="round" opacity={0.4} />
          {/* front paws + curled-tail toes */}
          <ellipse cx={32} cy={96} rx={6.5} ry={5} fill={c} stroke={line} strokeWidth={1.5} />
          <ellipse cx={46} cy={96} rx={6.5} ry={5} fill={c} stroke={line} strokeWidth={1.5} />
          {/* tidy white chest locket */}
          <path d="M39 58 q-5 9 0 18 q5 -9 0 -18 Z" fill="#fff" opacity={0.92} />
          {/* head */}
          <circle cx={39} cy={30} r={21} fill={c} stroke={line} strokeWidth={2.5} />
          {/* tall pointed ears */}
          <path d="M21 18 L17 -1 L37 13 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M57 18 L61 -1 L41 13 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M24 14 L22 4 L31 11 Z" fill="#7a5566" />
          <path d="M54 14 L56 4 L47 11 Z" fill="#7a5566" />
          {/* big bright green eyes */}
          <ellipse cx={31} cy={30} rx={4} ry={5} fill="#9ad94f" />
          <ellipse cx={47} cy={30} rx={4} ry={5} fill="#9ad94f" />
          <ellipse cx={31} cy={30} rx={1.4} ry={4} fill="#1c1c1c" />
          <ellipse cx={47} cy={30} rx={1.4} ry={4} fill="#1c1c1c" />
          <circle cx={32.5} cy={28} r={1} fill="#fff" />
          <circle cx={48.5} cy={28} r={1} fill="#fff" />
          {/* nose + smile */}
          <path d="M39 36 l-2 2.5 h4 Z" fill="#e98b8b" />
          <path d="M39 38.5 q-4 4 -7 2 M39 38.5 q4 4 7 2" fill="none" stroke="#1c1c1c" strokeWidth={1.6} strokeLinecap="round" />
          <path d="M28 34 L14 32 M28 37 L15 39 M50 34 L64 32 M50 37 L63 39" stroke={hi} strokeWidth={1.1} strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Corgi
  {
    kind: 'pet-corgi-b',
    label: 'Corgi',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e0a45c',
    w: 104,
    h: 76,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.22)
      const cream = '#fff3e0'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 76">
          {/* stubby legs */}
          <rect x={26} y={58} width={11} height={16} rx={5} fill={cream} stroke={line} strokeWidth={1.8} />
          <rect x={66} y={58} width={11} height={16} rx={5} fill={cream} stroke={line} strokeWidth={1.8} />
          {/* long low body */}
          <rect x={18} y={32} width={70} height={32} rx={16} fill={c} stroke={line} strokeWidth={2.5} />
          {/* cream belly band */}
          <path d="M22 52 q30 12 62 0 q0 12 -62 0 Z" fill={cream} opacity={0.9} />
          {/* fluffy little tail */}
          <circle cx={90} cy={40} r={9} fill={c} stroke={line} strokeWidth={2} />
          <circle cx={92} cy={40} r={4} fill={cream} />
          {/* big round head */}
          <circle cx={28} cy={30} r={22} fill={c} stroke={line} strokeWidth={2.5} />
          {/* big pointy corgi ears */}
          <path d="M12 16 L6 -2 L26 10 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M44 16 L50 -2 L30 10 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M14 13 L11 2 L22 10 Z" fill="#ffc6bd" />
          <path d="M42 13 L45 2 L34 10 Z" fill="#ffc6bd" />
          {/* cream muzzle + cheeks */}
          <ellipse cx={28} cy={38} rx={14} ry={11} fill={cream} stroke={line} strokeWidth={1.5} />
          {/* face */}
          <circle cx={21} cy={28} r={3} fill="#2a2a2a" />
          <circle cx={35} cy={28} r={3} fill="#2a2a2a" />
          <circle cx={22} cy={27} r={1} fill="#fff" />
          <circle cx={36} cy={27} r={1} fill="#fff" />
          <ellipse cx={28} cy={35} rx={3.4} ry={2.6} fill="#2a2a2a" />
          <path d="M28 38 q-4 4 -7 1 M28 38 q4 4 7 1" fill="none" stroke="#2a2a2a" strokeWidth={1.6} strokeLinecap="round" />
          {/* happy tongue */}
          <path d="M28 42 q-3 5 0 7 q3 -2 0 -7" fill="#f08a98" stroke="#d76d7b" strokeWidth={1} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Dachshund
  {
    kind: 'pet-dachshund-b',
    label: 'Dachshund',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a96a3c',
    w: 116,
    h: 64,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.22)
      const ear = darken(c, 0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 64">
          {/* four little legs */}
          <rect x={30} y={44} width={8} height={16} rx={4} fill={c} stroke={line} strokeWidth={1.8} />
          <rect x={48} y={44} width={8} height={16} rx={4} fill={c} stroke={line} strokeWidth={1.8} />
          <rect x={70} y={44} width={8} height={16} rx={4} fill={c} stroke={line} strokeWidth={1.8} />
          <rect x={86} y={44} width={8} height={16} rx={4} fill={c} stroke={line} strokeWidth={1.8} />
          {/* very long sausage body */}
          <rect x={24} y={26} width={76} height={26} rx={13} fill={c} stroke={line} strokeWidth={2.5} />
          {/* perky tail */}
          <path d="M100 36 C112 30 114 22 108 22 C108 28 104 32 98 34 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          {/* round head on the left */}
          <circle cx={26} cy={26} r={18} fill={c} stroke={line} strokeWidth={2.5} />
          {/* long snout */}
          <path d="M6 24 q-2 6 4 8 q12 2 16 -4 q-6 -8 -20 -4 Z" fill={c} stroke={line} strokeWidth={2} />
          {/* long floppy ear */}
          <path d="M16 12 C2 14 2 38 14 40 C22 36 20 18 24 16 Z" fill={ear} stroke={line} strokeWidth={2} />
          {/* face */}
          <circle cx={20} cy={22} r={2.8} fill="#2a2a2a" />
          <circle cx={20.8} cy={21} r={0.9} fill="#fff" />
          <ellipse cx={6} cy={28} rx={3} ry={2.4} fill="#2a2a2a" />
          <path d="M10 32 q4 3 8 0" fill="none" stroke="#2a2a2a" strokeWidth={1.4} strokeLinecap="round" />
          {/* a tiny knitted sweater stripe (cozy!) */}
          <path d="M58 28 v22 M70 28 v22 M82 28 v22" fill="none" stroke={darken(c, -0.14)} strokeWidth={2} opacity={0.5} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Golden retriever puppy
  {
    kind: 'pet-golden-pup-b',
    label: 'Golden Puppy',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#ecc37a',
    w: 80,
    h: 96,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      const ear = darken(c, 0.16)
      const cream = '#fff6e0'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 96">
          {/* swishy tail */}
          <path d="M60 80 C76 76 78 56 66 60 C74 66 66 76 54 78 Z" fill={c} stroke={line} strokeWidth={2} />
          {/* sitting puppy haunches */}
          <path d="M40 50 C20 50 19 82 25 92 L55 92 C61 82 60 50 40 50 Z" fill={c} stroke={line} strokeWidth={2.5} />
          {/* soft cream chest */}
          <ellipse cx={40} cy={70} rx={13} ry={17} fill={cream} opacity={0.85} />
          {/* big puppy front paws */}
          <ellipse cx={31} cy={90} rx={7} ry={5} fill={cream} stroke={line} strokeWidth={1.5} />
          <ellipse cx={49} cy={90} rx={7} ry={5} fill={cream} stroke={line} strokeWidth={1.5} />
          {/* big round head (puppy proportions) */}
          <circle cx={40} cy={34} r={24} fill={c} stroke={line} strokeWidth={2.5} />
          {/* long floppy golden ears */}
          <path d="M18 26 C4 28 4 56 18 58 C26 52 24 34 26 30 Z" fill={ear} stroke={line} strokeWidth={2} />
          <path d="M62 26 C76 28 76 56 62 58 C54 52 56 34 54 30 Z" fill={ear} stroke={line} strokeWidth={2} />
          {/* cream muzzle */}
          <ellipse cx={40} cy={42} rx={13} ry={10} fill={cream} stroke={line} strokeWidth={1.5} />
          {/* sweet face */}
          <circle cx={32} cy={32} r={3.4} fill="#3a2c25" />
          <circle cx={48} cy={32} r={3.4} fill="#3a2c25" />
          <circle cx={33} cy={30.5} r={1.1} fill="#fff" />
          <circle cx={49} cy={30.5} r={1.1} fill="#fff" />
          <ellipse cx={40} cy={38} rx={4} ry={3} fill="#2a2a2a" />
          <path d="M40 41 q-4 5 -8 2 M40 41 q4 5 8 2" fill="none" stroke="#2a2a2a" strokeWidth={1.6} strokeLinecap="round" />
          {/* happy lolling tongue */}
          <path d="M40 45 q-4 6 0 8 q4 -2 0 -8" fill="#f08a98" stroke="#d76d7b" strokeWidth={1} />
          <circle cx={24} cy={40} r={4} fill="#ffd2a0" opacity={0.6} />
          <circle cx={56} cy={40} r={4} fill="#ffd2a0" opacity={0.6} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Bunny pair
  {
    kind: 'pet-bunny-pair-b',
    label: 'Bunny Pair',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f2ddc4',
    w: 110,
    h: 84,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.16)
      const c2 = darken(c, 0.18)
      const line2 = darken(c, 0.32)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 84">
          {/* ---- back bunny (slightly darker) ---- */}
          <ellipse cx={70} cy={20} rx={5} ry={18} fill={c2} stroke={line2} strokeWidth={1.8} />
          <ellipse cx={82} cy={20} rx={5} ry={18} fill={c2} stroke={line2} strokeWidth={1.8} />
          <ellipse cx={70} cy={20} rx={2} ry={13} fill="#ffd2e0" />
          <ellipse cx={82} cy={20} rx={2} ry={13} fill="#ffd2e0" />
          <ellipse cx={76} cy={62} rx={20} ry={20} fill={c2} stroke={line2} strokeWidth={2.5} />
          <circle cx={76} cy={42} r={16} fill={c2} stroke={line2} strokeWidth={2.5} />
          <circle cx={70} cy={42} r={2.6} fill="#3a2c25" />
          <circle cx={82} cy={42} r={2.6} fill="#3a2c25" />
          <circle cx={70.8} cy={41} r={0.8} fill="#fff" />
          <circle cx={82.8} cy={41} r={0.8} fill="#fff" />
          <path d="M76 46 l-2 2 h4 Z" fill="#e98b8b" />
          <path d="M76 48 q-3 3 -5 1 M76 48 q3 3 5 1" fill="none" stroke="#3a2c25" strokeWidth={1.3} strokeLinecap="round" />
          {/* fluffy tail peeking */}
          <circle cx={94} cy={66} r={6} fill="#fff" stroke={line2} strokeWidth={1.2} />

          {/* ---- front bunny (main color) ---- */}
          <ellipse cx={28} cy={26} rx={6} ry={20} fill={c} stroke={line} strokeWidth={2} />
          <ellipse cx={42} cy={26} rx={6} ry={20} fill={c} stroke={line} strokeWidth={2} />
          <ellipse cx={28} cy={26} rx={2.6} ry={15} fill="#ffd2e0" />
          <ellipse cx={42} cy={26} rx={2.6} ry={15} fill="#ffd2e0" />
          <ellipse cx={35} cy={64} rx={23} ry={20} fill={c} stroke={line} strokeWidth={2.5} />
          <ellipse cx={23} cy={82} rx={7} ry={4} fill={c} stroke={line} strokeWidth={1.6} />
          <ellipse cx={47} cy={82} rx={7} ry={4} fill={c} stroke={line} strokeWidth={1.6} />
          <circle cx={35} cy={48} r={19} fill={c} stroke={line} strokeWidth={2.5} />
          <circle cx={28} cy={48} r={3} fill="#3a2c25" />
          <circle cx={42} cy={48} r={3} fill="#3a2c25" />
          <circle cx={29} cy={47} r={1} fill="#fff" />
          <circle cx={43} cy={47} r={1} fill="#fff" />
          <path d="M35 53 l-2 2 h4 Z" fill="#e98b8b" />
          <path d="M35 55 q-3 3 -5 1 M35 55 q3 3 5 1" fill="none" stroke="#3a2c25" strokeWidth={1.5} strokeLinecap="round" />
          <rect x={33} y={58} width={4} height={4} rx={1} fill="#fff" stroke={line} strokeWidth={0.8} />
          <circle cx={22} cy={54} r={3.5} fill="#ffd2e0" opacity={0.7} />
          <circle cx={48} cy={54} r={3.5} fill="#ffd2e0" opacity={0.7} />
          {/* tiny heart floating between the pair */}
          <path d="M54 32 a3 3 0 0 1 5 0 a3 3 0 0 1 5 0 q0 4 -5 7 q-5 -3 -5 -7 Z" fill="#f59bb5" opacity={0.9} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Guinea pig (cuddly, fluffy)
  {
    kind: 'pet-guineapig-b',
    label: 'Cavy',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 90,
    h: 58,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.22)
      const patch = '#fff6e0'
      const tuft = darken(c, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 58">
          {/* plump rounded loaf body */}
          <ellipse cx={46} cy={36} rx={40} ry={20} fill={c} stroke={line} strokeWidth={2.5} />
          {/* swirl rosette tufts (cute long-hair cavy) */}
          <path d="M64 22 q10 -6 16 2 q-8 0 -10 6 M70 44 q10 4 14 -4 q-8 2 -12 -2" fill={tuft} stroke={line} strokeWidth={1.4} strokeLinejoin="round" />
          {/* big creamy face patch */}
          <ellipse cx={20} cy={34} rx={17} ry={17} fill={patch} stroke={line} strokeWidth={2} />
          {/* a swooping forelock tuft */}
          <path d="M14 18 q6 -8 12 -2 q-4 2 -3 8 q-6 -4 -9 -6 Z" fill={c} stroke={line} strokeWidth={1.4} strokeLinejoin="round" />
          {/* petal ears */}
          <ellipse cx={11} cy={24} rx={5} ry={4} fill={c} stroke={line} strokeWidth={1.5} transform="rotate(-18 11 24)" />
          <ellipse cx={29} cy={22} rx={5} ry={4} fill={c} stroke={line} strokeWidth={1.5} transform="rotate(18 29 22)" />
          {/* face */}
          <circle cx={12} cy={34} r={2.8} fill="#2a2a2a" />
          <circle cx={24} cy={34} r={2.8} fill="#2a2a2a" />
          <circle cx={12.8} cy={33} r={0.9} fill="#fff" />
          <circle cx={24.8} cy={33} r={0.9} fill="#fff" />
          <ellipse cx={18} cy={40} rx={2.6} ry={2} fill="#e98b8b" />
          <path d="M18 42 q-3 2 -5 1 M18 42 q3 2 5 1" fill="none" stroke="#2a2a2a" strokeWidth={1.2} strokeLinecap="round" />
          {/* nibbling a clover */}
          <path d="M30 46 l-5 8 5 -2 5 2 Z" fill="#8fc98a" stroke="#5a9a55" strokeWidth={1} strokeLinejoin="round" />
          {/* little feet */}
          <ellipse cx={34} cy={54} rx={5} ry={3} fill={patch} stroke={line} strokeWidth={1} />
          <ellipse cx={56} cy={54} rx={5} ry={3} fill={tuft} stroke={line} strokeWidth={1} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Parakeet on perch
  {
    kind: 'pet-parakeet-b',
    label: 'Parakeet',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7ec85a',
    w: 64,
    h: 104,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.24)
      const wing = darken(c, 0.16)
      const stand = '#8d6a4a'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 104">
          {/* T-stand perch */}
          <ellipse cx={32} cy={96} rx={20} ry={5} fill="#6b5740" />
          <rect x={29} y={44} width={6} height={50} fill={stand} stroke="#6b5740" strokeWidth={1.5} />
          <rect x={12} y={42} width={40} height={7} rx={3} fill={stand} stroke="#6b5740" strokeWidth={1.5} />
          {/* a hanging millet treat */}
          <line x1={48} y1={49} x2={50} y2={70} stroke="#cdb27a" strokeWidth={1.4} />
          <ellipse cx={50} cy={74} rx={3} ry={7} fill="#e6d28a" stroke="#c9ad5e" strokeWidth={1} />
          {/* tail */}
          <path d="M30 38 L34 74 L24 70 Z" fill={wing} stroke={line} strokeWidth={1.8} strokeLinejoin="round" />
          {/* plump body */}
          <ellipse cx={30} cy={32} rx={15} ry={18} fill={c} stroke={line} strokeWidth={2.5} />
          {/* folded wing with feather lines */}
          <path d="M26 20 C14 24 14 44 24 48 C30 40 30 26 26 20 Z" fill={wing} stroke={line} strokeWidth={2} />
          <path d="M19 28 h7 M18 34 h8 M19 40 h7" fill="none" stroke={line} strokeWidth={1.2} opacity={0.7} />
          {/* round head */}
          <circle cx={32} cy={16} r={12} fill={c} stroke={line} strokeWidth={2.5} />
          {/* cheek spot + eye */}
          <circle cx={26} cy={20} r={3} fill="#5aa6c4" opacity={0.7} />
          <circle cx={36} cy={14} r={3} fill="#1c1c1c" />
          <circle cx={37} cy={13} r={1} fill="#fff" />
          {/* little beak */}
          <path d="M43 16 q6 -1 5 4 q-4 1 -6 -1 Z" fill="#e8a02f" stroke="#c4781f" strokeWidth={1.2} strokeLinejoin="round" />
          {/* feet gripping perch */}
          <path d="M27 44 v4 M33 44 v4" stroke="#e8a02f" strokeWidth={2} strokeLinecap="round" />
          {/* a cheerful note */}
          <path d="M54 26 v-12 l5 2 v12" fill="none" stroke="#9aa6c4" strokeWidth={1.6} />
          <circle cx={53} cy={26} r={2.2} fill="#9aa6c4" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Goldfish in round bowl
  {
    kind: 'pet-goldfish-bowl-b',
    label: 'Goldfish Bowl',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f08a3a',
    w: 80,
    h: 88,
    render: (p) => {
      const fish = p.color
      const fline = darken(fish, 0.22)
      const fin = darken(fish, 0.12)
      const glass = '#d6f0fa'
      const water = '#8fd0e6'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 88">
          {/* little base mat */}
          <ellipse cx={40} cy={82} rx={28} ry={5} fill="#cdb27a" opacity={0.7} />
          {/* round fishbowl */}
          <circle cx={40} cy={46} r={32} fill={glass} stroke="#a9cfe0" strokeWidth={2.5} opacity={0.95} />
          {/* water fill with wavy top */}
          <path d="M11 40 q8 5 14 0 q8 5 15 0 q8 5 14 0 q8 5 5 -1 C72 60 64 74 40 74 C16 74 8 60 11 40 Z" fill={water} opacity={0.8} />
          {/* glass shine */}
          <path d="M22 28 q-8 12 -2 26" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.6} />
          {/* the goldfish */}
          <g transform="translate(0 2)">
            <path d="M30 50 l-10 -7 v14 Z" fill={fin} stroke={fline} strokeWidth={1.6} strokeLinejoin="round" />
            <ellipse cx={42} cy={50} rx={13} ry={9} fill={fish} stroke={fline} strokeWidth={2} />
            <path d="M40 42 q4 -7 8 -1 q-4 2 -8 1 Z" fill={fin} stroke={fline} strokeWidth={1.4} />
            <path d="M48 56 q5 5 8 1 q-4 -3 -8 -1 Z" fill={fin} stroke={fline} strokeWidth={1.2} />
            <circle cx={52} cy={47} r={3.2} fill="#fff" />
            <circle cx={53} cy={47} r={1.8} fill="#1c1c1c" />
            <circle cx={54} cy={46} r={0.7} fill="#fff" />
            <path d="M55 53 q3 1 5 -1" fill="none" stroke={fline} strokeWidth={1.3} strokeLinecap="round" />
          </g>
          {/* pebbles + a tiny water plant */}
          <path d="M30 70 q-4 -12 2 -16 q3 8 -2 16 Z" fill="#6fbf6a" opacity={0.8} />
          <circle cx={28} cy={70} r={3} fill="#cdb27a" />
          <circle cx={40} cy={71} r={3.5} fill="#b89a5e" />
          <circle cx={50} cy={70} r={3} fill="#cdb27a" />
          {/* bubbles */}
          <circle cx={58} cy={34} r={2} fill="#fff" opacity={0.85} />
          <circle cx={62} cy={27} r={1.4} fill="#fff" opacity={0.7} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Kitten in basket
  {
    kind: 'pet-kitten-basket-b',
    label: 'Kitten Basket',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c79b6a',
    w: 96,
    h: 72,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.22)
      const kit = '#f2d9a8'
      const kitLine = darken(kit, 0.2)
      const weave = darken(c, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 72">
          {/* soft pillow inside (peeking) */}
          <ellipse cx={48} cy={42} rx={34} ry={11} fill="#ffe2ee" stroke="#f0b9d2" strokeWidth={1.5} />
          {/* sleepy kitten curled in the basket */}
          <ellipse cx={40} cy={40} rx={20} ry={12} fill={kit} stroke={kitLine} strokeWidth={2} />
          {/* tail draped over rim */}
          <path d="M56 42 q14 -2 12 8 q-3 -5 -10 -3 Z" fill={kit} stroke={kitLine} strokeWidth={1.6} />
          {/* kitten head resting */}
          <circle cx={32} cy={38} r={13} fill={kit} stroke={kitLine} strokeWidth={2} />
          <path d="M22 30 L20 21 L31 28 Z" fill={kit} stroke={kitLine} strokeWidth={1.6} strokeLinejoin="round" />
          <path d="M42 30 L44 21 L33 28 Z" fill={kit} stroke={kitLine} strokeWidth={1.6} strokeLinejoin="round" />
          <path d="M24 28 L23 23 L29 27 Z" fill="#ffc6bd" />
          <path d="M40 28 L41 23 L35 27 Z" fill="#ffc6bd" />
          {/* sleepy closed eyes + nose */}
          <path d="M26 38 q3 3 6 0" fill="none" stroke="#5a4636" strokeWidth={1.8} strokeLinecap="round" />
          <path d="M34 38 q3 3 6 0" fill="none" stroke="#5a4636" strokeWidth={1.8} strokeLinecap="round" />
          <path d="M32 42 l-2 2 h4 Z" fill="#e98b8b" />
          {/* the basket front */}
          <path d="M10 40 L14 66 L82 66 L86 40 Z" fill={c} stroke={line} strokeWidth={2.5} strokeLinejoin="round" />
          {/* basket rim */}
          <ellipse cx={48} cy={40} rx={40} ry={9} fill="none" stroke={line} strokeWidth={3} />
          <ellipse cx={48} cy={40} rx={40} ry={9} fill={c} opacity={0.25} />
          {/* woven cross-hatch */}
          <path d="M22 46 l4 16 M34 44 l3 20 M48 44 v20 M62 44 l-3 20 M74 46 l-4 16" fill="none" stroke={weave} strokeWidth={1.6} opacity={0.7} />
          <path d="M14 50 q34 6 68 0 M16 58 q32 6 64 0" fill="none" stroke={weave} strokeWidth={1.6} opacity={0.7} />
          {/* little Z */}
          <path d="M58 24 h6 l-6 6 h6" fill="none" stroke="#9aa6c4" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Ladybug
  {
    kind: 'pet-ladybug-b',
    label: 'Ladybug',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e0594b',
    w: 64,
    h: 52,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.26)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 52">
          {/* little shadow */}
          <ellipse cx={32} cy={48} rx={22} ry={4} fill="#000" opacity={0.08} />
          {/* legs */}
          <path d="M16 36 l-7 4 M18 42 l-6 5 M48 36 l7 4 M46 42 l6 5 M32 44 v6" fill="none" stroke="#2a2a2a" strokeWidth={2} strokeLinecap="round" />
          {/* domed red shell */}
          <path d="M10 38 C10 14 54 14 54 38 Z" fill={c} stroke={line} strokeWidth={2.5} />
          {/* wing split line */}
          <line x1={32} y1={18} x2={32} y2={38} stroke={line} strokeWidth={2} />
          {/* spots */}
          <circle cx={22} cy={26} r={3.6} fill="#2a2a2a" />
          <circle cx={42} cy={26} r={3.6} fill="#2a2a2a" />
          <circle cx={20} cy={34} r={3} fill="#2a2a2a" />
          <circle cx={44} cy={34} r={3} fill="#2a2a2a" />
          <circle cx={32} cy={32} r={2.4} fill="#2a2a2a" />
          {/* little head */}
          <path d="M20 18 C20 6 44 6 44 18 Z" fill="#2f2f33" />
          {/* cute eyes */}
          <circle cx={27} cy={13} r={2.6} fill="#fff" />
          <circle cx={37} cy={13} r={2.6} fill="#fff" />
          <circle cx={27} cy={13} r={1.3} fill="#1c1c1c" />
          <circle cx={37} cy={13} r={1.3} fill="#1c1c1c" />
          <path d="M28 17 q4 2 8 0" fill="none" stroke="#fff" strokeWidth={1.2} strokeLinecap="round" />
          {/* antennae with tips */}
          <path d="M26 8 q-3 -6 -6 -7 M38 8 q3 -6 6 -7" fill="none" stroke="#2f2f33" strokeWidth={2} strokeLinecap="round" />
          <circle cx={19} cy={1} r={2} fill="#2f2f33" />
          <circle cx={45} cy={1} r={2} fill="#2f2f33" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Tortoise
  {
    kind: 'pet-tortoise-b',
    label: 'Tortoise',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b08a3e',
    w: 100,
    h: 58,
    render: (p) => {
      const shell = p.color
      const line = darken(shell, 0.24)
      const skin = '#cdb27a'
      const skinLine = darken(skin, 0.24)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 58">
          {/* stumpy elephant legs */}
          <rect x={20} y={42} width={12} height={12} rx={5} fill={skin} stroke={skinLine} strokeWidth={1.8} />
          <rect x={60} y={42} width={12} height={12} rx={5} fill={skin} stroke={skinLine} strokeWidth={1.8} />
          {/* short tail */}
          <path d="M12 36 l-8 3 8 3 Z" fill={skin} stroke={skinLine} strokeWidth={1.5} strokeLinejoin="round" />
          {/* thick neck + wrinkly head */}
          <rect x={70} y={26} width={12} height={10} rx={4} fill={skin} stroke={skinLine} strokeWidth={1.8} />
          <circle cx={88} cy={28} r={11} fill={skin} stroke={skinLine} strokeWidth={2} />
          <path d="M80 24 q3 4 0 8 M84 23 q2 4 0 9" fill="none" stroke={skinLine} strokeWidth={1} opacity={0.6} />
          <circle cx={90} cy={26} r={2} fill="#1c1c1c" />
          <circle cx={90.8} cy={25.3} r={0.7} fill="#fff" />
          <path d="M85 33 q4 2 8 0" fill="none" stroke={skinLine} strokeWidth={1.3} strokeLinecap="round" />
          <circle cx={82} cy={31} r={3} fill="#ffd2a0" opacity={0.5} />
          {/* tall domed tortoise shell */}
          <path d="M16 44 C16 8 72 8 72 44 Z" fill={shell} stroke={line} strokeWidth={2.5} />
          <ellipse cx={44} cy={44} rx={28} ry={4} fill={darken(shell, 0.12)} />
          {/* hexagon scute plates */}
          <path d="M44 16 l9 6 -3 11 -12 0 -3 -11 Z" fill={darken(shell, 0.12)} stroke={line} strokeWidth={1.5} strokeLinejoin="round" />
          <path d="M24 42 q2 -14 12 -20 M64 42 q-2 -14 -12 -20" fill="none" stroke={line} strokeWidth={1.6} />
          <path d="M44 33 v11 M22 30 l8 8 M66 30 l-8 8" fill="none" stroke={line} strokeWidth={1.4} opacity={0.8} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Pony / hobby horse
  {
    kind: 'pet-pony-b',
    label: 'Hobby Horse',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d99c6a',
    w: 78,
    h: 110,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.22)
      const mane = '#7a5a8c'
      const maneLine = darken(mane, 0.2)
      const stick = '#b08a5a'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 110">
          {/* broom-style stick handle to the floor */}
          <rect x={34} y={56} width={7} height={50} rx={3} fill={stick} stroke="#8a6a40" strokeWidth={1.8} />
          <ellipse cx={37} cy={106} rx={12} ry={4} fill="#8a6a40" opacity={0.6} />
          {/* little wheel at the base (so it can roll!) */}
          <circle cx={37} cy={100} r={8} fill="#f0b429" stroke="#c98f1f" strokeWidth={2} />
          <circle cx={37} cy={100} r={2.4} fill="#c98f1f" />
          {/* horse head + neck */}
          <path d="M22 64 C18 44 22 24 36 18 C40 12 50 12 56 18 C66 26 64 40 60 50 C58 58 52 64 44 66 Z" fill={c} stroke={line} strokeWidth={2.5} strokeLinejoin="round" />
          {/* muzzle */}
          <ellipse cx={50} cy={26} rx={11} ry={9} fill={darken(c, -0.12)} stroke={line} strokeWidth={1.5} />
          {/* perky ears */}
          <path d="M30 18 L26 6 L40 14 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M48 14 L56 4 L58 18 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M32 16 L30 9 L37 14 Z" fill="#ffd0c4" />
          {/* flowing mane */}
          <path d="M28 12 C16 12 12 30 18 50 C24 46 24 30 30 22 Z" fill={mane} stroke={maneLine} strokeWidth={2} strokeLinejoin="round" />
          <path d="M24 20 q-4 12 -2 24 M30 18 q-3 10 -2 20" fill="none" stroke={maneLine} strokeWidth={1.6} opacity={0.7} />
          {/* forelock tuft */}
          <path d="M40 14 q-6 -2 -8 6 q6 -2 9 0 Z" fill={mane} stroke={maneLine} strokeWidth={1.4} strokeLinejoin="round" />
          {/* sweet eye + lashes */}
          <circle cx={40} cy={30} r={4} fill="#3a2c25" />
          <circle cx={41.4} cy={28.6} r={1.2} fill="#fff" />
          <path d="M36 27 l-3 -2 M37 25 l-2 -3" fill="none" stroke="#3a2c25" strokeWidth={1.2} strokeLinecap="round" />
          {/* nostril + soft smile */}
          <ellipse cx={54} cy={26} rx={1.6} ry={2} fill="#7a4a3a" />
          <path d="M50 32 q4 2 8 -1" fill="none" stroke="#7a4a3a" strokeWidth={1.4} strokeLinecap="round" />
          <circle cx={34} cy={36} r={3.5} fill="#ffc6bd" opacity={0.6} />
          {/* bridle strap (recolor-friendly accent kept simple) */}
          <path d="M44 20 q12 4 12 16" fill="none" stroke="#c44d6a" strokeWidth={2.4} strokeLinecap="round" />
          <circle cx={50} cy={22} r={2.4} fill="#f0b429" stroke="#c98f1f" strokeWidth={1} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Duckling
  {
    kind: 'pet-duckling-b',
    label: 'Duckling',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f7d860',
    w: 66,
    h: 78,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      const fluff = darken(c, -0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 66 78">
          {/* little webbed feet */}
          <path d="M22 70 l-6 6 12 0 Z" fill="#e8902f" stroke="#c4761f" strokeWidth={1.4} strokeLinejoin="round" />
          <path d="M40 70 l-6 6 12 0 Z" fill="#e8902f" stroke="#c4761f" strokeWidth={1.4} strokeLinejoin="round" />
          {/* round fluffy body */}
          <ellipse cx={33} cy={52} rx={24} ry={20} fill={c} stroke={line} strokeWidth={2.5} />
          {/* fluffy belly highlight */}
          <ellipse cx={33} cy={56} rx={14} ry={12} fill={fluff} opacity={0.5} />
          {/* tiny wing */}
          <path d="M50 48 C58 48 58 60 50 60 C48 56 48 52 50 48 Z" fill={fluff} stroke={line} strokeWidth={1.8} />
          {/* little stub tail */}
          <path d="M9 46 q-6 -2 -6 4 q5 2 8 -1 Z" fill={c} stroke={line} strokeWidth={1.6} strokeLinejoin="round" />
          {/* big round head */}
          <circle cx={33} cy={24} r={17} fill={c} stroke={line} strokeWidth={2.5} />
          {/* a single fluffy down-tuft on top */}
          <path d="M33 8 q-3 -6 1 -6 q4 0 1 6" fill={c} stroke={line} strokeWidth={1.4} strokeLinejoin="round" />
          {/* big sweet eyes */}
          <circle cx={27} cy={22} r={3.4} fill="#2a2a2a" />
          <circle cx={39} cy={22} r={3.4} fill="#2a2a2a" />
          <circle cx={28.2} cy={20.8} r={1.1} fill="#fff" />
          <circle cx={40.2} cy={20.8} r={1.1} fill="#fff" />
          {/* wide flat bill */}
          <ellipse cx={33} cy={31} rx={9} ry={5} fill="#f0a02f" stroke="#c4761f" strokeWidth={1.6} />
          <path d="M26 31 q7 3 14 0" fill="none" stroke="#c4761f" strokeWidth={1.2} />
          <circle cx={29} cy={29.5} r={0.8} fill="#c4761f" />
          <circle cx={37} cy={29.5} r={0.8} fill="#c4761f" />
          {/* rosy cheeks */}
          <circle cx={21} cy={28} r={3.4} fill="#ffb0a0" opacity={0.7} />
          <circle cx={45} cy={28} r={3.4} fill="#ffb0a0" opacity={0.7} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Hedgehog (bonus, snug + cute)
  {
    kind: 'pet-hedgehog-b',
    label: 'Hedgehog',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9805a',
    w: 84,
    h: 58,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.24)
      const face = '#f2dcc2'
      const faceLine = darken(face, 0.24)
      const spike = darken(c, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 58">
          {/* spiky back as a row of soft triangles */}
          <path
            d="M20 44 L16 22 L26 32 L30 16 L38 30 L44 14 L52 30 L58 18 L64 34 L72 24 L70 44 Z"
            fill={c}
            stroke={line}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          {/* a few inner spike seams */}
          <path d="M30 40 l2 -14 M44 40 l0 -16 M58 40 l-2 -12" fill="none" stroke={spike} strokeWidth={1.6} opacity={0.6} />
          {/* rounded lower body */}
          <path d="M14 42 C14 54 72 54 72 42 Z" fill={c} stroke={line} strokeWidth={2.5} />
          {/* cream face poking out the front-left */}
          <path d="M8 38 C8 26 26 26 28 38 C26 50 10 50 8 38 Z" fill={face} stroke={faceLine} strokeWidth={2} />
          {/* tiny round ear */}
          <circle cx={22} cy={28} r={4} fill={face} stroke={faceLine} strokeWidth={1.5} />
          {/* face */}
          <circle cx={16} cy={36} r={2.6} fill="#2a2a2a" />
          <circle cx={16.8} cy={35} r={0.8} fill="#fff" />
          <circle cx={8} cy={40} r={2.4} fill="#3a2a25" />
          <path d="M10 43 q3 2 6 0" fill="none" stroke="#5a4636" strokeWidth={1.2} strokeLinecap="round" />
          <circle cx={23} cy={42} r={2.8} fill="#ffb0a0" opacity={0.7} />
          {/* tiny feet */}
          <ellipse cx={30} cy={52} rx={4} ry={2.6} fill={face} stroke={faceLine} strokeWidth={1} />
          <ellipse cx={54} cy={52} rx={4} ry={2.6} fill={face} stroke={faceLine} strokeWidth={1} />
          {/* a little fallen leaf on the spikes */}
          <path d="M50 18 q6 -4 10 0 q-4 4 -10 0 Z" fill="#8fc98a" stroke="#5a9a55" strokeWidth={1} />
          <path d="M50 18 q5 0 10 0" fill="none" stroke="#5a9a55" strokeWidth={0.8} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Sleeping fox (cozy curl)
  {
    kind: 'pet-fox-b',
    label: 'Sleepy Fox',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e07a3c',
    w: 104,
    h: 62,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.22)
      const cream = '#fff3e6'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 62">
          {/* curled-up body */}
          <ellipse cx={52} cy={42} rx={46} ry={18} fill={c} stroke={line} strokeWidth={2.5} />
          {/* big bushy tail wrapping around with white tip */}
          <path d="M86 42 C102 38 104 18 88 22 C96 28 90 40 78 44 Z" fill={c} stroke={line} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M94 21 C100 22 102 30 96 33 C94 28 93 24 94 21 Z" fill={cream} stroke={line} strokeWidth={1.4} />
          {/* curled head resting on the body */}
          <circle cx={28} cy={36} r={19} fill={c} stroke={line} strokeWidth={2.5} />
          {/* big triangular fox ears */}
          <path d="M12 24 L6 6 L26 18 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M44 24 L50 6 L30 18 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M14 21 L11 10 L21 17 Z" fill="#3a2a25" />
          <path d="M42 21 L45 10 L35 17 Z" fill="#3a2a25" />
          {/* cream cheek/snout */}
          <path d="M28 30 C16 30 12 48 22 50 C30 50 38 46 38 38 C38 32 34 30 28 30 Z" fill={cream} stroke={line} strokeWidth={1.4} />
          {/* sleeping eyes */}
          <path d="M18 36 q4 4 8 0" fill="none" stroke="#3a2a25" strokeWidth={2} strokeLinecap="round" />
          <path d="M30 36 q4 4 8 0" fill="none" stroke="#3a2a25" strokeWidth={2} strokeLinecap="round" />
          {/* little black nose + content mouth */}
          <ellipse cx={24} cy={45} rx={3.4} ry={2.6} fill="#2a2a2a" />
          <path d="M24 48 q3 3 6 1" fill="none" stroke="#3a2a25" strokeWidth={1.4} strokeLinecap="round" />
          {/* snooze z's */}
          <path d="M60 18 h8 l-8 8 h8" fill="none" stroke="#9aa6c4" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M72 8 h6 l-6 6 h6" fill="none" stroke="#9aa6c4" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
          {/* tucked paw */}
          <ellipse cx={48} cy={56} rx={8} ry={4} fill={cream} stroke={line} strokeWidth={1.5} />
        </svg>
      )
    },
  },
]
