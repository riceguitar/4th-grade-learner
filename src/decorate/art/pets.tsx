import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * PETS — flat, friendly "Bluey-ish" inline-SVG critters for the dollhouse.
 * Bottom-anchored in each viewBox so floor pets visibly "sit" on the floor.
 * The MAIN body uses p.color (recolorable); fixed accents for fur/faces/etc.
 *
 * The first two are Alana's REAL dogs — Boba (fluffy curly bichon) and Gizmo
 * (sleek straight maltese). Their coats are fixed white/grey; p.color recolors
 * their collar/accent so they stay recognizable while still being customizable.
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

export const PETS: RoomStickerDef[] = [
  // ---------------------------------------------------------------- Boba 
  // A small fluffy BICHON FRISE: round curly cloud-like coat, white with soft
  // grey shading, round black eyes + black nose, happy. Collar = p.color.
  {
    kind: 'pet-boba',
    label: 'Boba',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 96,
    h: 96,
    render: (p) => {
      const collar = p.color
      const collarLine = darken(collar, 0.22)
      const fur = '#ffffff'
      const shade = '#e3e6ea'
      const line = '#c9ced4'
      // a ring of fluffy bumps makes the cloud-like curly coat
      const bumps: [number, number, number][] = [
        [30, 50, 13], [22, 64, 13], [30, 78, 13], [48, 84, 14],
        [66, 78, 13], [74, 64, 13], [66, 50, 13], [48, 46, 14],
        [38, 60, 12], [58, 60, 12],
      ]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 96">
          {/* soft grey under-shade puffs (depth) */}
          {bumps.map(([cx, cy, r], i) => (
            <circle key={`s${i}`} cx={cx} cy={cy + 3} r={r} fill={shade} />
          ))}
          {/* white curly body puffs */}
          {bumps.map(([cx, cy, r], i) => (
            <circle key={`b${i}`} cx={cx} cy={cy} r={r} fill={fur} stroke={line} strokeWidth={1.5} />
          ))}
          {/* fluffy round head */}
          <circle cx={48} cy={36} r={24} fill={shade} />
          <circle cx={48} cy={33} r={23} fill={fur} stroke={line} strokeWidth={2} />
          {/* curly ears */}
          <circle cx={25} cy={34} r={11} fill={fur} stroke={line} strokeWidth={2} />
          <circle cx={71} cy={34} r={11} fill={fur} stroke={line} strokeWidth={2} />
          {/* top tuft */}
          <circle cx={42} cy={15} r={8} fill={fur} stroke={line} strokeWidth={1.5} />
          <circle cx={54} cy={15} r={8} fill={fur} stroke={line} strokeWidth={1.5} />
          {/* happy face */}
          <circle cx={40} cy={34} r={3.2} fill="#2a2a2a" />
          <circle cx={56} cy={34} r={3.2} fill="#2a2a2a" />
          <circle cx={41} cy={33} r={1} fill="#fff" />
          <circle cx={57} cy={33} r={1} fill="#fff" />
          <ellipse cx={48} cy={42} rx={4.2} ry={3.4} fill="#2a2a2a" />
          <path d="M48 45 q-5 5 -9 2 M48 45 q5 5 9 2" fill="none" stroke="#2a2a2a" strokeWidth={1.8} strokeLinecap="round" />
          {/* rosy cheeks */}
          <circle cx={31} cy={42} r={4} fill="#ffc6bd" opacity={0.7} />
          <circle cx={65} cy={42} r={4} fill="#ffc6bd" opacity={0.7} />
          {/* collar (recolorable) with little tag */}
          <path d="M30 56 q18 12 36 0" fill="none" stroke={collar} strokeWidth={6} strokeLinecap="round" />
          <path d="M30 56 q18 12 36 0" fill="none" stroke={collarLine} strokeWidth={2} strokeLinecap="round" opacity={0.5} />
          <circle cx={48} cy={64} r={4} fill={collar} stroke={collarLine} strokeWidth={1.5} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Gizmo 
  // A small silky MALTESE: smooth straight long WHITE coat, little top-knot bow,
  // big round dark eyes + black button nose, sweet. Collar = p.color.
  {
    kind: 'pet-gizmo',
    label: 'Gizmo',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 90,
    h: 96,
    render: (p) => {
      const bow = p.color
      const bowLine = darken(bow, 0.22)
      const fur = '#ffffff'
      const line = '#d7d2cc'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 96">
          {/* long silky straight body coat (smooth, flowing to floor) */}
          <path
            d="M45 40 C20 40 16 70 18 92 L26 92 L30 78 L36 92 L44 92 L48 78 L54 92 L62 92 L66 78 L72 92 L72 88 C76 66 70 40 45 40 Z"
            fill={fur}
            stroke={line}
            strokeWidth={2}
          />
          {/* a couple of subtle straight-hair seams (silky, not curly) */}
          <path d="M34 50 L31 88 M45 48 L45 86 M56 50 L59 88" fill="none" stroke={line} strokeWidth={1.4} opacity={0.7} />
          {/* round head with straight long ears framing the face */}
          <path d="M22 36 C22 16 32 8 45 8 C58 8 68 16 68 36 C68 56 58 60 45 60 C32 60 22 56 22 36 Z" fill={fur} stroke={line} strokeWidth={2} />
          {/* long straight ears */}
          <path d="M22 30 C12 34 12 54 18 62 C24 58 24 42 26 36 Z" fill={fur} stroke={line} strokeWidth={2} />
          <path d="M68 30 C78 34 78 54 72 62 C66 58 66 42 64 36 Z" fill={fur} stroke={line} strokeWidth={2} />
          {/* top-knot tuft + bow (recolorable accent) */}
          <ellipse cx={45} cy={11} rx={7} ry={6} fill={fur} stroke={line} strokeWidth={1.5} />
          <path d="M45 10 L36 5 L37 16 Z" fill={bow} stroke={bowLine} strokeWidth={1.4} />
          <path d="M45 10 L54 5 L53 16 Z" fill={bow} stroke={bowLine} strokeWidth={1.4} />
          <circle cx={45} cy={10} r={2.4} fill={bowLine} />
          {/* big round sweet eyes */}
          <circle cx={37} cy={34} r={4.2} fill="#3a2c25" />
          <circle cx={53} cy={34} r={4.2} fill="#3a2c25" />
          <circle cx={38.5} cy={32.5} r={1.4} fill="#fff" />
          <circle cx={54.5} cy={32.5} r={1.4} fill="#fff" />
          {/* button nose + soft smile */}
          <ellipse cx={45} cy={43} rx={3.6} ry={2.8} fill="#2a2a2a" />
          <path d="M45 46 q-4 4 -7 1 M45 46 q4 4 7 1" fill="none" stroke="#2a2a2a" strokeWidth={1.6} strokeLinecap="round" />
          <circle cx={31} cy={42} r={3.6} fill="#ffd2e0" opacity={0.7} />
          <circle cx={59} cy={42} r={3.6} fill="#ffd2e0" opacity={0.7} />
          {/* collar */}
          <path d="M30 56 q15 9 30 0" fill="none" stroke={bow} strokeWidth={5} strokeLinecap="round" />
          <circle cx={45} cy={62} r={3.4} fill={bow} stroke={bowLine} strokeWidth={1.3} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Cat sitting
  {
    kind: 'pet-cat-sit',
    label: 'Sitting Cat',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e0892f',
    w: 84,
    h: 100,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      const belly = darken(c, -0.18) // lighter belly
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 100">
          {/* curled tail */}
          <path d="M66 92 C84 88 82 66 70 70 C78 76 70 86 62 86 Z" fill={c} stroke={line} strokeWidth={2} />
          {/* body (sitting teardrop) */}
          <path d="M42 44 C20 44 18 76 22 94 L62 94 C66 76 64 44 42 44 Z" fill={c} stroke={line} strokeWidth={2.5} />
          <path d="M42 60 C32 60 30 82 34 94 L50 94 C54 82 52 60 42 60 Z" fill={belly} opacity={0.55} />
          {/* front paws */}
          <ellipse cx={33} cy={92} rx={7} ry={5} fill={belly} stroke={line} strokeWidth={1.5} />
          <ellipse cx={51} cy={92} rx={7} ry={5} fill={belly} stroke={line} strokeWidth={1.5} />
          {/* head */}
          <circle cx={42} cy={32} r={22} fill={c} stroke={line} strokeWidth={2.5} />
          {/* ears */}
          <path d="M24 20 L22 2 L40 14 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M60 20 L62 2 L44 14 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M27 16 L26 7 L34 13 Z" fill="#ffc6bd" />
          <path d="M57 16 L58 7 L50 13 Z" fill="#ffc6bd" />
          {/* face */}
          <ellipse cx={34} cy={32} rx={3.2} ry={4} fill="#2a2a2a" />
          <ellipse cx={50} cy={32} rx={3.2} ry={4} fill="#2a2a2a" />
          <circle cx={35} cy={30} r={1} fill="#fff" />
          <circle cx={51} cy={30} r={1} fill="#fff" />
          <path d="M42 38 l-2.5 3 h5 Z" fill="#e98b8b" />
          <path d="M42 41 q-4 4 -8 2 M42 41 q4 4 8 2" fill="none" stroke="#2a2a2a" strokeWidth={1.6} strokeLinecap="round" />
          {/* whiskers */}
          <path d="M30 36 L16 33 M30 39 L17 40 M54 36 L68 33 M54 39 L67 40" stroke={line} strokeWidth={1.2} strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Cat loaf
  {
    kind: 'pet-cat-loaf',
    label: 'Cat Loaf',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#9b6fb0',
    w: 108,
    h: 70,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 108 70">
          {/* tail wrapped along front */}
          <path d="M22 64 C8 64 8 50 22 50 L40 50 L40 60 L24 60 Z" fill={darken(c, 0.08)} stroke={line} strokeWidth={2} />
          {/* loaf body — a rounded bread block */}
          <rect x={16} y={26} width={76} height={40} rx={20} fill={c} stroke={line} strokeWidth={2.5} />
          {/* head merged on the right */}
          <circle cx={80} cy={36} r={22} fill={c} stroke={line} strokeWidth={2.5} />
          {/* ears */}
          <path d="M66 22 L62 8 L78 18 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M94 22 L98 8 L82 18 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          {/* sleepy content face */}
          <path d="M72 36 q4 4 8 0 M84 36 q4 4 8 0" fill="none" stroke="#2a2a2a" strokeWidth={2} strokeLinecap="round" />
          <path d="M82 42 l-2 2.5 h4 Z" fill="#e98b8b" />
          <path d="M82 44.5 q-3 3 -6 1 M82 44.5 q3 3 6 1" fill="none" stroke="#2a2a2a" strokeWidth={1.4} strokeLinecap="round" />
          {/* tucked-in paw hint */}
          <path d="M30 66 q6 -6 12 0" fill="none" stroke={line} strokeWidth={1.6} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Kitten
  {
    kind: 'pet-kitten',
    label: 'Kitten',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7d5a3a',
    w: 64,
    h: 70,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 70">
          {/* up tail */}
          <path d="M48 56 C62 56 60 36 50 40 C56 44 50 52 44 52 Z" fill={c} stroke={line} strokeWidth={2} />
          {/* small round body */}
          <ellipse cx={30} cy={52} rx={20} ry={16} fill={c} stroke={line} strokeWidth={2.5} />
          <ellipse cx={20} cy={66} rx={5} ry={3.5} fill={darken(c, -0.15)} stroke={line} strokeWidth={1.2} />
          <ellipse cx={40} cy={66} rx={5} ry={3.5} fill={darken(c, -0.15)} stroke={line} strokeWidth={1.2} />
          {/* big head (kittens = big heads) */}
          <circle cx={30} cy={28} r={20} fill={c} stroke={line} strokeWidth={2.5} />
          <path d="M16 16 L13 2 L30 12 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M44 16 L47 2 L30 12 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M19 13 L18 6 L26 11 Z" fill="#ffc6bd" />
          <path d="M41 13 L42 6 L34 11 Z" fill="#ffc6bd" />
          {/* big curious eyes */}
          <circle cx={23} cy={28} r={4.5} fill="#3a8a6a" />
          <circle cx={37} cy={28} r={4.5} fill="#3a8a6a" />
          <circle cx={23} cy={28} r={2} fill="#1c1c1c" />
          <circle cx={37} cy={28} r={2} fill="#1c1c1c" />
          <circle cx={24.5} cy={26.5} r={1} fill="#fff" />
          <circle cx={38.5} cy={26.5} r={1} fill="#fff" />
          <path d="M30 34 l-2 2.5 h4 Z" fill="#e98b8b" />
          <path d="M30 36.5 q-3 3 -6 1 M30 36.5 q3 3 6 1" fill="none" stroke="#2a2a2a" strokeWidth={1.4} strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Bunny
  {
    kind: 'pet-bunny',
    label: 'Bunny',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 64,
    h: 96,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 96">
          {/* tall ears */}
          <ellipse cx={24} cy={26} rx={7} ry={24} fill={c} stroke={line} strokeWidth={2} />
          <ellipse cx={40} cy={26} rx={7} ry={24} fill={c} stroke={line} strokeWidth={2} />
          <ellipse cx={24} cy={26} rx={3} ry={18} fill="#ffd2e0" />
          <ellipse cx={40} cy={26} rx={3} ry={18} fill="#ffd2e0" />
          {/* body */}
          <ellipse cx={32} cy={74} rx={22} ry={20} fill={c} stroke={line} strokeWidth={2.5} />
          {/* feet */}
          <ellipse cx={20} cy={92} rx={8} ry={4.5} fill={c} stroke={line} strokeWidth={1.8} />
          <ellipse cx={44} cy={92} rx={8} ry={4.5} fill={c} stroke={line} strokeWidth={1.8} />
          {/* head */}
          <circle cx={32} cy={50} r={18} fill={c} stroke={line} strokeWidth={2.5} />
          {/* face */}
          <circle cx={26} cy={50} r={3} fill="#3a2c25" />
          <circle cx={38} cy={50} r={3} fill="#3a2c25" />
          <circle cx={27} cy={49} r={1} fill="#fff" />
          <circle cx={39} cy={49} r={1} fill="#fff" />
          <path d="M32 55 l-2 2 h4 Z" fill="#e98b8b" />
          <path d="M32 57 q-3 3 -5 1 M32 57 q3 3 5 1" fill="none" stroke="#3a2c25" strokeWidth={1.5} strokeLinecap="round" />
          {/* buck teeth */}
          <rect x={30} y={60} width={4} height={4} rx={1} fill="#fff" stroke={line} strokeWidth={0.8} />
          <circle cx={20} cy={55} r={3.5} fill="#ffd2e0" opacity={0.7} />
          <circle cx={44} cy={55} r={3.5} fill="#ffd2e0" opacity={0.7} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Sleepy puppy
  {
    kind: 'pet-puppy',
    label: 'Sleepy Puppy',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 100,
    h: 64,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      const ear = darken(c, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 64">
          {/* curled-up sleeping body */}
          <ellipse cx={50} cy={44} rx={42} ry={18} fill={c} stroke={line} strokeWidth={2.5} />
          {/* tail tucked over */}
          <path d="M86 44 C98 40 96 28 86 32 C92 36 86 42 80 42 Z" fill={c} stroke={line} strokeWidth={2} />
          {/* curled head resting on body */}
          <circle cx={30} cy={38} r={20} fill={c} stroke={line} strokeWidth={2.5} />
          {/* floppy ear */}
          <path d="M18 26 C6 26 6 46 16 50 C24 48 22 32 26 30 Z" fill={ear} stroke={line} strokeWidth={2} />
          {/* closed sleepy eyes */}
          <path d="M22 38 q4 4 8 0" fill="none" stroke="#2a2a2a" strokeWidth={2} strokeLinecap="round" />
          <path d="M34 38 q4 4 8 0" fill="none" stroke="#2a2a2a" strokeWidth={2} strokeLinecap="round" />
          {/* nose + content mouth */}
          <ellipse cx={32} cy={46} rx={3.6} ry={2.8} fill="#2a2a2a" />
          <path d="M32 49 q3 3 6 1" fill="none" stroke="#2a2a2a" strokeWidth={1.5} strokeLinecap="round" />
          {/* little snore z's */}
          <path d="M58 18 h8 l-8 8 h8" fill="none" stroke="#9aa6c4" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M70 8 h6 l-6 6 h6" fill="none" stroke="#9aa6c4" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
          {/* paw */}
          <ellipse cx={52} cy={58} rx={8} ry={4} fill={ear} stroke={line} strokeWidth={1.5} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Fish bowl
  {
    kind: 'pet-fishbowl',
    label: 'Fish Bowl',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 70,
    h: 84,
    render: (p) => {
      const fish = p.color
      const fline = darken(fish, 0.22)
      const water = '#8fd0e6'
      const glass = '#cfeef8'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 84">
          {/* stand */}
          <rect x={22} y={74} width={26} height={8} rx={4} fill="#c4a06d" stroke="#a9744f" strokeWidth={2} />
          {/* glass bowl */}
          <path d="M35 18 C12 18 8 40 12 56 C16 72 54 72 58 56 C62 40 58 18 35 18 Z" fill={glass} stroke="#a9cfe0" strokeWidth={2.5} opacity={0.95} />
          {/* water */}
          <path d="M16 40 C14 56 18 68 35 68 C52 68 56 56 54 40 C46 46 24 46 16 40 Z" fill={water} opacity={0.85} />
          <path d="M16 40 C24 46 46 46 54 40" fill="none" stroke="#bfe6f2" strokeWidth={3} strokeLinecap="round" />
          {/* the fish (recolorable) */}
          <ellipse cx={34} cy={54} rx={11} ry={7} fill={fish} stroke={fline} strokeWidth={1.8} />
          <path d="M45 54 l9 -6 v12 Z" fill={fish} stroke={fline} strokeWidth={1.8} strokeLinejoin="round" />
          <path d="M30 48 l2 -5 4 5 Z" fill={fish} stroke={fline} strokeWidth={1.2} />
          <circle cx={28} cy={53} r={2} fill="#fff" />
          <circle cx={27.5} cy={53} r={1} fill="#1c1c1c" />
          {/* bubbles */}
          <circle cx={42} cy={40} r={2} fill="#fff" opacity={0.8} />
          <circle cx={46} cy={33} r={1.4} fill="#fff" opacity={0.7} />
          {/* pebbles */}
          <circle cx={24} cy={66} r={3} fill="#c4a06d" />
          <circle cx={34} cy={67} r={3.5} fill="#b08d5a" />
          <circle cx={44} cy={66} r={3} fill="#c4a06d" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Bird in cage
  {
    kind: 'pet-birdcage',
    label: 'Bird Cage',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 70,
    h: 104,
    render: (p) => {
      const bird = p.color
      const bline = darken(bird, 0.24)
      const cage = '#7d6a52'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 104">
          {/* hook ring on top */}
          <path d="M35 4 a6 6 0 1 1 0 12" fill="none" stroke={cage} strokeWidth={3} />
          {/* cage dome */}
          <path d="M35 14 C16 14 10 36 12 60 L58 60 C60 36 54 14 35 14 Z" fill="none" stroke={cage} strokeWidth={2.5} />
          {/* vertical bars */}
          <path d="M20 22 L18 60 M27 17 L26 60 M35 15 L35 60 M43 17 L44 60 M50 22 L52 60" fill="none" stroke={cage} strokeWidth={1.6} />
          {/* hoop band */}
          <path d="M13 40 q22 8 44 0" fill="none" stroke={cage} strokeWidth={1.6} />
          {/* base + perch */}
          <rect x={10} y={60} width={50} height={8} rx={3} fill={cage} />
          <rect x={14} y={86} width={42} height={6} rx={3} fill="#9b8568" stroke="#6b5740" strokeWidth={1.5} />
          <rect x={22} y={92} width={26} height={8} rx={3} fill={cage} />
          <line x1={35} y1={68} x2={35} y2={50} stroke={cage} strokeWidth={2} />
          {/* swing + the bird */}
          <ellipse cx={35} cy={48} rx={9} ry={8} fill={bird} stroke={bline} strokeWidth={1.8} />
          <circle cx={30} cy={42} r={6} fill={bird} stroke={bline} strokeWidth={1.6} />
          <path d="M42 46 l8 -3 -8 8 Z" fill={darken(bird, 0.12)} stroke={bline} strokeWidth={1.2} strokeLinejoin="round" />
          <path d="M24 42 l-4 1 4 2 Z" fill="#e8902f" />
          <circle cx={29} cy={41} r={1.6} fill="#1c1c1c" />
          <circle cx={29.5} cy={40.5} r={0.6} fill="#fff" />
          {/* musical note */}
          <path d="M52 30 v-10 l5 2 v10" fill="none" stroke="#9aa6c4" strokeWidth={1.6} />
          <circle cx={51} cy={30} r={2.2} fill="#9aa6c4" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Hamster
  {
    kind: 'pet-hamster',
    label: 'Hamster',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 60,
    h: 56,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.18)
      const belly = '#fff6e0'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 60 56">
          {/* round chubby body */}
          <ellipse cx={30} cy={34} rx={24} ry={20} fill={c} stroke={line} strokeWidth={2.5} />
          {/* pale belly */}
          <ellipse cx={30} cy={40} rx={15} ry={12} fill={belly} opacity={0.8} />
          {/* tiny ears */}
          <circle cx={16} cy={16} r={6} fill={c} stroke={line} strokeWidth={2} />
          <circle cx={44} cy={16} r={6} fill={c} stroke={line} strokeWidth={2} />
          <circle cx={16} cy={16} r={3} fill="#ffc6bd" />
          <circle cx={44} cy={16} r={3} fill="#ffc6bd" />
          {/* little hands holding a seed */}
          <circle cx={24} cy={46} r={4} fill={belly} stroke={line} strokeWidth={1.2} />
          <circle cx={36} cy={46} r={4} fill={belly} stroke={line} strokeWidth={1.2} />
          <ellipse cx={30} cy={44} rx={3} ry={4.5} fill="#c4a06d" stroke="#a9744f" strokeWidth={1} />
          {/* face */}
          <circle cx={22} cy={28} r={2.8} fill="#2a2a2a" />
          <circle cx={38} cy={28} r={2.8} fill="#2a2a2a" />
          <circle cx={22.8} cy={27} r={0.9} fill="#fff" />
          <circle cx={38.8} cy={27} r={0.9} fill="#fff" />
          <ellipse cx={30} cy={33} rx={2.2} ry={1.6} fill="#e98b8b" />
          {/* cheek pouches */}
          <circle cx={15} cy={34} r={6} fill={c} stroke={line} strokeWidth={1.5} />
          <circle cx={45} cy={34} r={6} fill={c} stroke={line} strokeWidth={1.5} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Guinea pig
  {
    kind: 'pet-guineapig',
    label: 'Guinea Pig',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 92,
    h: 56,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      const patch = '#fff6e0'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 56">
          {/* long loaf body */}
          <ellipse cx={48} cy={34} rx={40} ry={20} fill={c} stroke={line} strokeWidth={2.5} />
          {/* white rump patch (typical 2-tone) */}
          <path d="M60 16 C82 16 90 52 60 52 C56 40 56 28 60 16 Z" fill={patch} stroke={line} strokeWidth={1.5} opacity={0.95} />
          {/* rounded head end (left) */}
          <ellipse cx={18} cy={32} rx={16} ry={16} fill={c} stroke={line} strokeWidth={2.5} />
          {/* floppy little ears */}
          <ellipse cx={12} cy={20} rx={5} ry={4} fill={darken(c, 0.15)} stroke={line} strokeWidth={1.5} transform="rotate(-20 12 20)" />
          <ellipse cx={26} cy={18} rx={5} ry={4} fill={darken(c, 0.15)} stroke={line} strokeWidth={1.5} transform="rotate(20 26 18)" />
          {/* face */}
          <circle cx={10} cy={32} r={2.6} fill="#2a2a2a" />
          <circle cx={22} cy={32} r={2.6} fill="#2a2a2a" />
          <circle cx={10.7} cy={31} r={0.8} fill="#fff" />
          <circle cx={22.7} cy={31} r={0.8} fill="#fff" />
          <ellipse cx={16} cy={38} rx={2.4} ry={1.8} fill="#e98b8b" />
          <path d="M16 40 v3" stroke={line} strokeWidth={1.2} />
          {/* tiny feet */}
          <ellipse cx={34} cy={52} rx={5} ry={3} fill={darken(c, 0.18)} />
          <ellipse cx={58} cy={52} rx={5} ry={3} fill={patch} stroke={line} strokeWidth={1} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Parrot
  {
    kind: 'pet-parrot',
    label: 'Parrot',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 70,
    h: 100,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.22)
      const wing = darken(c, 0.16)
      const stand = '#8d6a4a'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 100">
          {/* T-stand perch */}
          <rect x={32} y={50} width={6} height={42} fill={stand} stroke="#6b5740" strokeWidth={1.5} />
          <rect x={14} y={48} width={42} height={7} rx={3} fill={stand} stroke="#6b5740" strokeWidth={1.5} />
          <ellipse cx={35} cy={92} rx={20} ry={5} fill="#6b5740" />
          {/* tail */}
          <path d="M34 44 L40 88 L28 86 Z" fill={wing} stroke={line} strokeWidth={1.8} strokeLinejoin="round" />
          {/* body */}
          <ellipse cx={34} cy={38} rx={18} ry={22} fill={c} stroke={line} strokeWidth={2.5} />
          {/* wing */}
          <path d="M30 22 C16 26 16 48 28 54 C34 46 34 30 30 22 Z" fill={wing} stroke={line} strokeWidth={2} />
          {/* belly tint */}
          <path d="M40 26 C50 30 50 50 38 54 C42 44 42 34 40 26 Z" fill="#f4d27a" opacity={0.7} />
          {/* head */}
          <circle cx={36} cy={18} r={14} fill={c} stroke={line} strokeWidth={2.5} />
          {/* face patch + eye */}
          <circle cx={40} cy={16} r={6} fill="#fff" />
          <circle cx={41} cy={16} r={3} fill="#1c1c1c" />
          <circle cx={42} cy={15} r={1} fill="#fff" />
          {/* hooked beak */}
          <path d="M48 18 C58 16 58 26 48 26 C46 23 46 21 48 18 Z" fill="#e8902f" stroke="#c4761f" strokeWidth={1.5} strokeLinejoin="round" />
          <path d="M48 23 q5 1 6 3" fill="none" stroke="#c4761f" strokeWidth={1.2} />
          {/* head crest feathers */}
          <path d="M30 8 q-4 -8 2 -6 M34 6 q-2 -9 4 -6 M38 6 q0 -9 6 -5" fill="none" stroke="#e8557a" strokeWidth={3} strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Turtle
  {
    kind: 'pet-turtle',
    label: 'Turtle',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 96,
    h: 56,
    render: (p) => {
      const shell = p.color
      const line = darken(shell, 0.22)
      const skin = '#8fc98a'
      const skinLine = darken(skin, 0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 56">
          {/* legs */}
          <ellipse cx={26} cy={48} rx={8} ry={5} fill={skin} stroke={skinLine} strokeWidth={1.8} />
          <ellipse cx={62} cy={48} rx={8} ry={5} fill={skin} stroke={skinLine} strokeWidth={1.8} />
          {/* tail */}
          <path d="M14 36 l-8 4 8 3 Z" fill={skin} stroke={skinLine} strokeWidth={1.5} strokeLinejoin="round" />
          {/* neck + head reaching right */}
          <rect x={66} y={28} width={14} height={9} rx={4} fill={skin} stroke={skinLine} strokeWidth={1.8} />
          <circle cx={84} cy={30} r={10} fill={skin} stroke={skinLine} strokeWidth={2} />
          <circle cx={87} cy={28} r={2} fill="#1c1c1c" />
          <circle cx={87.8} cy={27.3} r={0.7} fill="#fff" />
          <path d="M86 34 q4 2 7 0" fill="none" stroke={skinLine} strokeWidth={1.3} strokeLinecap="round" />
          <circle cx={80} cy={26} r={3.5} fill="#ffd2a0" opacity={0.6} />
          {/* dome shell */}
          <path d="M16 40 C16 16 70 16 70 40 Z" fill={shell} stroke={line} strokeWidth={2.5} />
          <ellipse cx={43} cy={40} rx={28} ry={4} fill={darken(shell, 0.1)} />
          {/* shell scute pattern */}
          <path d="M43 22 L33 38 L53 38 Z" fill={darken(shell, 0.12)} stroke={line} strokeWidth={1.5} strokeLinejoin="round" />
          <path d="M25 38 q4 -12 12 -14 M61 38 q-4 -12 -12 -14" fill="none" stroke={line} strokeWidth={1.5} />
          <circle cx={43} cy={32} r={2.5} fill={darken(shell, 0.2)} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Goldfish (loose, no bowl)
  {
    kind: 'pet-fish',
    label: 'Goldfish',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8902f',
    w: 80,
    h: 56,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.22)
      const fin = darken(c, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 56">
          {/* little water puddle so it sits */}
          <ellipse cx={40} cy={50} rx={30} ry={5} fill="#9bd3e0" opacity={0.7} />
          {/* tail fins */}
          <path d="M16 28 C2 16 2 40 16 36 C8 32 8 30 16 28 Z" fill={fin} stroke={line} strokeWidth={1.6} strokeLinejoin="round" />
          <path d="M16 30 C4 26 4 48 18 40 Z" fill={fin} stroke={line} strokeWidth={1.6} strokeLinejoin="round" />
          {/* body */}
          <ellipse cx={44} cy={30} rx={26} ry={17} fill={c} stroke={line} strokeWidth={2.5} />
          {/* top fin */}
          <path d="M40 14 q8 -8 16 0 q-8 4 -16 0 Z" fill={fin} stroke={line} strokeWidth={1.6} />
          {/* belly fin */}
          <path d="M44 46 q6 6 12 2 q-6 -4 -12 -2 Z" fill={fin} stroke={line} strokeWidth={1.4} />
          {/* scales hint */}
          <path d="M40 22 q4 4 0 8 M48 20 q4 5 0 10 M56 22 q4 4 0 8" fill="none" stroke={line} strokeWidth={1.2} opacity={0.6} />
          {/* face */}
          <circle cx={62} cy={26} r={4} fill="#fff" />
          <circle cx={63} cy={26} r={2.2} fill="#1c1c1c" />
          <circle cx={64} cy={25} r={0.8} fill="#fff" />
          <path d="M66 34 q4 1 6 -1" fill="none" stroke={line} strokeWidth={1.5} strokeLinecap="round" />
          {/* bubbles */}
          <circle cx={72} cy={18} r={2} fill="#9bd3e0" opacity={0.8} />
          <circle cx={76} cy={12} r={1.4} fill="#9bd3e0" opacity={0.7} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Parrot's pal: Budgie on swing? -> make a Pony? Keep pets: a Pup playing
  // ---------------------------------------------------------------- Begging dog
  {
    kind: 'pet-pup-beg',
    label: 'Begging Pup',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 70,
    h: 100,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      const ear = darken(c, 0.18)
      const belly = '#fff6e8'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 100">
          {/* wagging tail */}
          <path d="M52 84 C66 78 66 60 56 66 C62 72 56 80 48 80 Z" fill={c} stroke={line} strokeWidth={2} />
          {/* haunches sitting */}
          <path d="M20 64 C12 64 12 92 22 94 L48 94 C58 92 58 64 50 64 Z" fill={c} stroke={line} strokeWidth={2.5} />
          {/* belly */}
          <ellipse cx={35} cy={78} rx={13} ry={16} fill={belly} opacity={0.85} />
          {/* begging front paws up */}
          <ellipse cx={28} cy={70} rx={5} ry={9} fill={c} stroke={line} strokeWidth={1.8} />
          <ellipse cx={42} cy={70} rx={5} ry={9} fill={c} stroke={line} strokeWidth={1.8} />
          <circle cx={28} cy={62} r={4} fill={belly} stroke={line} strokeWidth={1.2} />
          <circle cx={42} cy={62} r={4} fill={belly} stroke={line} strokeWidth={1.2} />
          {/* head */}
          <circle cx={35} cy={36} r={22} fill={c} stroke={line} strokeWidth={2.5} />
          {/* snout muzzle */}
          <ellipse cx={35} cy={44} rx={11} ry={9} fill={belly} stroke={line} strokeWidth={1.5} />
          {/* floppy ears */}
          <ellipse cx={14} cy={32} rx={7} ry={14} fill={ear} stroke={line} strokeWidth={2} transform="rotate(-12 14 32)" />
          <ellipse cx={56} cy={32} rx={7} ry={14} fill={ear} stroke={line} strokeWidth={2} transform="rotate(12 56 32)" />
          {/* happy face */}
          <circle cx={28} cy={32} r={3.2} fill="#2a2a2a" />
          <circle cx={42} cy={32} r={3.2} fill="#2a2a2a" />
          <circle cx={29} cy={31} r={1} fill="#fff" />
          <circle cx={43} cy={31} r={1} fill="#fff" />
          <ellipse cx={35} cy={40} rx={3.6} ry={2.8} fill="#2a2a2a" />
          <path d="M35 43 q-4 5 -7 2 M35 43 q4 5 7 2" fill="none" stroke="#2a2a2a" strokeWidth={1.6} strokeLinecap="round" />
          {/* tongue */}
          <path d="M35 47 q-3 5 0 7 q3 -2 0 -7" fill="#f08a98" stroke="#d76d7b" strokeWidth={1} />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Tabby cat curled (sleeping)
  {
    kind: 'pet-cat-sleep',
    label: 'Sleepy Cat',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 100,
    h: 60,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      const stripe = darken(c, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 60">
          {/* curled circle body */}
          <ellipse cx={50} cy={40} rx={44} ry={18} fill={c} stroke={line} strokeWidth={2.5} />
          {/* tail curving across the front */}
          <path d="M88 40 C100 40 100 56 84 56 C70 56 60 54 56 52 C66 52 80 50 88 40 Z" fill={c} stroke={line} strokeWidth={2} />
          <path d="M70 50 q8 1 14 -2 M60 52 q6 1 10 -1" fill="none" stroke={stripe} strokeWidth={2} strokeLinecap="round" />
          {/* tabby stripes on back */}
          <path d="M40 24 q2 6 0 10 M52 22 q2 7 0 12 M64 24 q2 6 0 10" fill="none" stroke={stripe} strokeWidth={2.4} strokeLinecap="round" />
          {/* head tucked left */}
          <circle cx={22} cy={36} r={18} fill={c} stroke={line} strokeWidth={2.5} />
          <path d="M10 26 L7 14 L22 22 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M34 26 L37 14 L22 22 Z" fill={c} stroke={line} strokeWidth={2} strokeLinejoin="round" />
          <path d="M12 22 L11 16 L18 20 Z" fill="#ffc6bd" />
          <path d="M32 22 L33 16 L26 20 Z" fill="#ffc6bd" />
          {/* sleeping eyes */}
          <path d="M14 36 q3 3 6 0 M24 36 q3 3 6 0" fill="none" stroke="#2a2a2a" strokeWidth={2} strokeLinecap="round" />
          <path d="M22 42 l-2 2 h4 Z" fill="#e98b8b" />
          {/* whiskers */}
          <path d="M12 40 L2 38 M12 43 L3 45 M32 40 L42 38 M32 43 L41 45" stroke={line} strokeWidth={1.1} strokeLinecap="round" />
          {/* z's */}
          <path d="M40 14 h7 l-7 7 h7" fill="none" stroke="#9aa6c4" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Pet bed (cozy) — bonus accessory
  {
    kind: 'pet-bed',
    label: 'Pet Bed',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 96,
    h: 48,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.2)
      const cushion = darken(c, -0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 48">
          {/* outer bolster ring */}
          <ellipse cx={48} cy={36} rx={44} ry={11} fill={c} stroke={line} strokeWidth={2.5} />
          {/* inner cushion */}
          <ellipse cx={48} cy={32} rx={34} ry={9} fill={cushion} stroke={line} strokeWidth={1.8} />
          {/* raised back rim */}
          <path d="M4 36 C4 18 92 18 92 36 C92 26 80 22 48 22 C16 22 4 26 4 36 Z" fill={c} stroke={line} strokeWidth={2.5} />
          {/* stitching detail */}
          <path d="M14 28 q34 -8 68 0" fill="none" stroke={line} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.7} />
          {/* a little bone on the cushion */}
          <g transform="translate(40 31)">
            <circle cx={-8} cy={-2} r={3} fill="#fff6e0" stroke="#d8cba8" strokeWidth={1} />
            <circle cx={-8} cy={3} r={3} fill="#fff6e0" stroke="#d8cba8" strokeWidth={1} />
            <circle cx={12} cy={-2} r={3} fill="#fff6e0" stroke="#d8cba8" strokeWidth={1} />
            <circle cx={12} cy={3} r={3} fill="#fff6e0" stroke="#d8cba8" strokeWidth={1} />
            <rect x={-8} y={-2.5} width={20} height={5} rx={2} fill="#fff6e0" stroke="#d8cba8" strokeWidth={1} />
          </g>
        </svg>
      )
    },
  },

  // ---------------------------------------------------------------- Mouse (tiny prop)
  {
    kind: 'pet-mouse',
    label: 'Little Mouse',
    category: 'pets',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 60,
    h: 44,
    render: (p) => {
      const c = p.color
      const line = darken(c, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 60 44">
          {/* curly tail */}
          <path d="M44 36 C58 36 56 22 48 26 C54 28 50 34 44 34 Z" fill="none" stroke={line} strokeWidth={2.5} strokeLinecap="round" />
          {/* body */}
          <ellipse cx={28} cy={32} rx={20} ry={12} fill={c} stroke={line} strokeWidth={2.5} />
          {/* big round ears */}
          <circle cx={16} cy={16} r={9} fill={c} stroke={line} strokeWidth={2} />
          <circle cx={32} cy={16} r={9} fill={c} stroke={line} strokeWidth={2} />
          <circle cx={16} cy={16} r={5} fill="#ffd2e0" />
          <circle cx={32} cy={16} r={5} fill="#ffd2e0" />
          {/* face on left-ish, pointed nose */}
          <circle cx={12} cy={30} r={2.4} fill="#2a2a2a" />
          <circle cx={12.7} cy={29.2} r={0.7} fill="#fff" />
          <circle cx={6} cy={32} r={2} fill="#ff9fb6" />
          <path d="M6 32 L1 30 M6 33 L1 35 M6 34 L2 37" stroke={line} strokeWidth={0.8} strokeLinecap="round" />
          {/* holding cheese */}
          <path d="M22 38 l8 -3 0 6 Z" fill="#f7d268" stroke="#d9af3e" strokeWidth={1.2} strokeLinejoin="round" />
          <circle cx={26} cy={37} r={0.9} fill="#d9af3e" />
          <circle cx={27} cy={39} r={0.7} fill="#d9af3e" />
        </svg>
      )
    },
  },
]
