import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * SEATING — Bluey-inspired flat-vector seats. Floor-anchored furniture that
 * "sits" on the floor band; the wall-mounted swing hangs. The MAIN body uses
 * p.color (recolorable); secondary accents (legs, pillows, faces, stitching)
 * are fixed warm tones. Each piece has a thin darker outline for gentle
 * definition and a charming tiny detail.
 *
 * Convention: every render draws bottom-anchored in its viewBox so the feet/legs
 * land on the floor. `sh()` makes a slightly darker shade of the main color for
 * the outline + a soft second fill, keeping one flat fill per shape.
 */

/** A darker shade of a #rrggbb hex, for outlines + gentle depth. */
function sh(hex: string, k = 0.74): string {
  const n = hex.replace('#', '')
  const r = Math.round(parseInt(n.slice(0, 2), 16) * k)
  const g = Math.round(parseInt(n.slice(2, 4), 16) * k)
  const b = Math.round(parseInt(n.slice(4, 6), 16) * k)
  const h = (v: number) => v.toString(16).padStart(2, '0')
  return `#${h(r)}${h(g)}${h(b)}`
}

const WOOD = '#b07a4e'
const WOOD_D = '#8a5d39'
const WOOD_L = '#c89668'
const METAL = '#9aa7b0'
const METAL_D = '#6f7d87'

export const SEATING: RoomStickerDef[] = [
  // ── Sofa ───────────────────────────────────────────────────────────────
  {
    kind: 'sofa-comfy',
    label: 'Sofa',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 140,
    h: 78,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 78">
          {/* back */}
          <rect x="10" y="14" width="120" height="34" rx="14" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* arms */}
          <rect x="6" y="30" width="22" height="38" rx="11" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="112" y="30" width="22" height="38" rx="11" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* seat base */}
          <rect x="18" y="40" width="104" height="28" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* cushions */}
          <rect x="26" y="36" width="40" height="20" rx="8" fill={d} opacity="0.35" />
          <rect x="74" y="36" width="40" height="20" rx="8" fill={d} opacity="0.35" />
          {/* tiny throw pillow */}
          <rect x="30" y="22" width="24" height="22" rx="7" fill="#f5d76e" stroke="#caa320" strokeWidth="2" transform="rotate(-8 42 33)" />
          {/* feet */}
          <rect x="20" y="66" width="9" height="9" rx="3" fill={WOOD} />
          <rect x="111" y="66" width="9" height="9" rx="3" fill={WOOD} />
        </svg>
      )
    },
  },

  // ── Loveseat ───────────────────────────────────────────────────────────
  {
    kind: 'loveseat',
    label: 'Loveseat',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 104,
    h: 74,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 74">
          <rect x="10" y="12" width="84" height="32" rx="14" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="6" y="28" width="20" height="36" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="78" y="28" width="20" height="36" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="18" y="38" width="68" height="26" rx="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* two seat cushions */}
          <rect x="24" y="35" width="26" height="18" rx="7" fill={d} opacity="0.32" />
          <rect x="54" y="35" width="26" height="18" rx="7" fill={d} opacity="0.32" />
          {/* heart detail */}
          <path d="M52 20 c-3-5-11-3-11 3 c0 4 7 8 11 11 c4-3 11-7 11-11 c0-6-8-8-11-3 z" fill="#e7a6c4" stroke="#c47a9c" strokeWidth="1.5" />
          <rect x="18" y="62" width="8" height="9" rx="3" fill={WOOD} />
          <rect x="78" y="62" width="8" height="9" rx="3" fill={WOOD} />
        </svg>
      )
    },
  },

  // ── Armchair ───────────────────────────────────────────────────────────
  {
    kind: 'armchair',
    label: 'Armchair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 84,
    h: 82,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 82">
          <rect x="14" y="10" width="56" height="40" rx="18" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="8" y="32" width="20" height="40" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="56" y="32" width="20" height="40" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="20" y="42" width="44" height="30" rx="11" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* seat cushion */}
          <rect x="26" y="40" width="32" height="18" rx="8" fill={d} opacity="0.32" />
          {/* button tuft */}
          <circle cx="42" cy="26" r="3" fill={d} opacity="0.45" />
          {/* feet */}
          <rect x="14" y="70" width="8" height="9" rx="3" fill={WOOD} />
          <rect x="62" y="70" width="8" height="9" rx="3" fill={WOOD} />
        </svg>
      )
    },
  },

  // ── Beanbag ────────────────────────────────────────────────────────────
  {
    kind: 'beanbag',
    label: 'Beanbag',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 84,
    h: 70,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 70">
          {/* squishy blob base */}
          <path d="M10 50 C6 30 22 14 42 14 C62 14 78 30 74 50 C72 62 58 66 42 66 C26 66 12 62 10 50 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* seat dip */}
          <ellipse cx="42" cy="30" rx="20" ry="9" fill={d} opacity="0.3" />
          {/* seam stitches */}
          <path d="M42 14 L42 30" stroke={d} strokeWidth="2" strokeLinecap="round" strokeDasharray="3 4" opacity="0.6" />
          {/* top knob handle */}
          <circle cx="42" cy="13" r="5" fill={d} />
        </svg>
      )
    },
  },

  // ── Stool ──────────────────────────────────────────────────────────────
  {
    kind: 'stool',
    label: 'Stool',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 60,
    h: 64,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 60 64">
          {/* legs */}
          <rect x="14" y="26" width="6" height="34" rx="3" fill={WOOD} transform="rotate(7 17 43)" />
          <rect x="40" y="26" width="6" height="34" rx="3" fill={WOOD} transform="rotate(-7 43 43)" />
          {/* cross brace */}
          <rect x="16" y="44" width="28" height="4" rx="2" fill={WOOD_D} />
          {/* round seat */}
          <ellipse cx="30" cy="22" rx="24" ry="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="30" cy="19" rx="24" ry="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* dimple */}
          <ellipse cx="30" cy="18" rx="9" ry="3.5" fill={d} opacity="0.3" />
        </svg>
      )
    },
  },

  // ── Dining chair ───────────────────────────────────────────────────────
  {
    kind: 'dining-chair',
    label: 'Dining chair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 56,
    h: 86,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 56 86">
          {/* back uprights */}
          <rect x="14" y="8" width="6" height="44" rx="3" fill={WOOD} />
          <rect x="36" y="8" width="6" height="44" rx="3" fill={WOOD} />
          {/* back slats */}
          <rect x="14" y="14" width="28" height="7" rx="3.5" fill={p.color} stroke={d} strokeWidth="2" />
          <rect x="14" y="26" width="28" height="7" rx="3.5" fill={p.color} stroke={d} strokeWidth="2" />
          {/* seat */}
          <rect x="8" y="46" width="40" height="14" rx="6" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* front legs */}
          <rect x="11" y="58" width="6" height="24" rx="3" fill={WOOD} />
          <rect x="39" y="58" width="6" height="24" rx="3" fill={WOOD} />
          {/* leg brace */}
          <rect x="13" y="70" width="30" height="4" rx="2" fill={WOOD_D} />
        </svg>
      )
    },
  },

  // ── Rocking chair ──────────────────────────────────────────────────────
  {
    kind: 'rocking-chair',
    label: 'Rocking chair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 84,
    h: 90,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 90">
          {/* rocker curve */}
          <path d="M10 78 Q42 92 74 70" fill="none" stroke={WOOD_D} strokeWidth="6" strokeLinecap="round" />
          {/* legs */}
          <rect x="22" y="50" width="6" height="30" rx="3" fill={WOOD} transform="rotate(6 25 65)" />
          <rect x="52" y="48" width="6" height="28" rx="3" fill={WOOD} transform="rotate(-10 55 62)" />
          {/* tall curved back */}
          <path d="M20 54 L20 16 Q20 8 28 8 L40 8 Q48 8 48 16 L48 54 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* seat */}
          <rect x="16" y="48" width="46" height="14" rx="6" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* armrest */}
          <path d="M48 52 Q66 50 66 64" fill="none" stroke={WOOD} strokeWidth="5" strokeLinecap="round" />
          {/* knitted blanket detail */}
          <rect x="24" y="22" width="20" height="22" rx="4" fill={d} opacity="0.28" />
          <path d="M27 28 h14 M27 34 h14 M27 40 h14" stroke={d} strokeWidth="1.5" opacity="0.4" />
        </svg>
      )
    },
  },

  // ── Bench ──────────────────────────────────────────────────────────────
  {
    kind: 'bench',
    label: 'Bench',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 122,
    h: 58,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 122 58">
          {/* legs */}
          <rect x="16" y="30" width="8" height="24" rx="3" fill={WOOD} />
          <rect x="98" y="30" width="8" height="24" rx="3" fill={WOOD} />
          {/* seat slab */}
          <rect x="8" y="22" width="106" height="14" rx="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* plank seams */}
          <path d="M8 29 H114" stroke={d} strokeWidth="1.5" opacity="0.4" />
          {/* little cushion */}
          <rect x="74" y="14" width="32" height="12" rx="6" fill="#f5d76e" stroke="#caa320" strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── Pouffe / Ottoman ───────────────────────────────────────────────────
  {
    kind: 'pouffe',
    label: 'Pouffe',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 76,
    h: 52,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 76 52">
          {/* puffy round drum */}
          <path d="M10 38 C8 24 22 16 38 16 C54 16 68 24 66 38 C64 46 52 48 38 48 C24 48 12 46 10 38 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* top */}
          <ellipse cx="38" cy="20" rx="28" ry="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          <circle cx="38" cy="20" r="3" fill={d} opacity="0.5" />
          {/* gathered seams (segments) */}
          <path d="M20 22 L17 42 M38 23 L38 47 M56 22 L59 42" stroke={d} strokeWidth="1.5" opacity="0.45" />
          {/* feet */}
          <rect x="18" y="46" width="6" height="6" rx="2" fill={WOOD} />
          <rect x="52" y="46" width="6" height="6" rx="2" fill={WOOD} />
        </svg>
      )
    },
  },

  // ── Papasan ────────────────────────────────────────────────────────────
  {
    kind: 'papasan',
    label: 'Papasan',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 90,
    h: 78,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 78">
          {/* rattan base bowl */}
          <path d="M16 58 Q45 74 74 58 L70 64 Q45 76 20 64 Z" fill={WOOD_D} />
          <rect x="26" y="56" width="6" height="16" rx="3" fill={WOOD} />
          <rect x="58" y="56" width="6" height="16" rx="3" fill={WOOD} />
          {/* round basket frame */}
          <ellipse cx="45" cy="38" rx="40" ry="26" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
          {/* big squishy cushion */}
          <ellipse cx="45" cy="36" rx="33" ry="20" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* center dip + radiating tufts */}
          <ellipse cx="45" cy="35" rx="12" ry="6" fill={d} opacity="0.28" />
          <path d="M45 35 L20 30 M45 35 L70 30 M45 35 L28 48 M45 35 L62 48" stroke={d} strokeWidth="1.5" opacity="0.4" />
        </svg>
      )
    },
  },

  // ── Floor cushion ──────────────────────────────────────────────────────
  {
    kind: 'floor-cushion',
    label: 'Floor cushion',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 66,
    h: 40,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 66 40">
          {/* plump square pillow */}
          <path d="M8 30 C6 18 14 12 33 12 C52 12 60 18 58 30 C56 36 44 38 33 38 C22 38 10 36 8 30 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* top sheen */}
          <ellipse cx="33" cy="16" rx="22" ry="5" fill="#ffffff" opacity="0.18" />
          {/* center button */}
          <circle cx="33" cy="24" r="3.5" fill={d} opacity="0.55" />
          {/* corner tassels */}
          <circle cx="9" cy="30" r="3" fill="#f5d76e" />
          <circle cx="57" cy="30" r="3" fill="#f5d76e" />
        </svg>
      )
    },
  },

  // ── Hanging swing chair (WALL) ─────────────────────────────────────────
  {
    kind: 'swing-chair',
    label: 'Swing chair',
    category: 'seating',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 74,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 74 96">
          {/* mounting hook */}
          <rect x="34" y="0" width="6" height="10" rx="3" fill={METAL_D} />
          <circle cx="37" cy="4" r="4" fill={METAL} stroke={METAL_D} strokeWidth="2" />
          {/* ropes */}
          <path d="M37 8 L16 56 M37 8 L58 56" stroke={WOOD_D} strokeWidth="3" strokeLinecap="round" />
          {/* egg/teardrop basket seat */}
          <path d="M16 54 Q16 86 37 90 Q58 86 58 54 Q58 42 37 42 Q16 42 16 54 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* rattan weave hint */}
          <path d="M22 56 h30 M21 64 h32 M23 72 h28" stroke={d} strokeWidth="1.5" opacity="0.4" />
          {/* cozy cushion */}
          <path d="M22 50 Q37 44 52 50 Q52 60 37 62 Q22 60 22 50 Z" fill="#f5d76e" stroke="#caa320" strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── Window seat ────────────────────────────────────────────────────────
  {
    kind: 'window-seat',
    label: 'Window seat',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 116,
    h: 66,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 66">
          {/* built-in box base */}
          <rect x="10" y="30" width="96" height="32" rx="6" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2.5" />
          {/* paneled front */}
          <rect x="22" y="38" width="32" height="18" rx="4" fill={WOOD} opacity="0.5" />
          <rect x="62" y="38" width="32" height="18" rx="4" fill={WOOD} opacity="0.5" />
          {/* long bench cushion */}
          <rect x="8" y="20" width="100" height="16" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* tufting */}
          <circle cx="34" cy="28" r="2.5" fill={d} opacity="0.5" />
          <circle cx="58" cy="28" r="2.5" fill={d} opacity="0.5" />
          <circle cx="82" cy="28" r="2.5" fill={d} opacity="0.5" />
          {/* leaning throw pillows */}
          <rect x="12" y="6" width="22" height="22" rx="6" fill="#f5d76e" stroke="#caa320" strokeWidth="2" transform="rotate(-6 23 17)" />
          <rect x="82" y="8" width="20" height="20" rx="6" fill="#e7a6c4" stroke="#c47a9c" strokeWidth="2" transform="rotate(7 92 18)" />
        </svg>
      )
    },
  },

  // ── Gaming chair ───────────────────────────────────────────────────────
  {
    kind: 'gaming-chair',
    label: 'Gaming chair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 72,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 96">
          {/* star base */}
          <path d="M36 78 L14 90 M36 78 L58 90 M36 78 L36 92 M36 78 L20 84 M36 78 L52 84" stroke={METAL_D} strokeWidth="4" strokeLinecap="round" />
          <circle cx="14" cy="91" r="4" fill={METAL} />
          <circle cx="58" cy="91" r="4" fill={METAL} />
          <circle cx="36" cy="93" r="4" fill={METAL} />
          {/* gas piston */}
          <rect x="32" y="62" width="8" height="18" rx="3" fill={METAL} stroke={METAL_D} strokeWidth="2" />
          {/* tall racing back */}
          <rect x="16" y="8" width="40" height="50" rx="14" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* bolster wings (fixed accent) */}
          <rect x="12" y="14" width="12" height="40" rx="6" fill="#3a3a3a" />
          <rect x="48" y="14" width="12" height="40" rx="6" fill="#3a3a3a" />
          {/* center stripe + stitching */}
          <rect x="30" y="14" width="12" height="36" rx="5" fill={d} opacity="0.3" />
          <path d="M36 16 V48" stroke="#fff" strokeWidth="1.5" strokeDasharray="2 3" opacity="0.5" />
          {/* headrest pillow */}
          <rect x="24" y="4" width="24" height="14" rx="6" fill="#3a3a3a" />
          {/* seat */}
          <rect x="16" y="54" width="40" height="14" rx="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* armrests */}
          <rect x="8" y="50" width="10" height="8" rx="3" fill="#3a3a3a" />
          <rect x="54" y="50" width="10" height="8" rx="3" fill="#3a3a3a" />
        </svg>
      )
    },
  },

  // ── Toadstool seat (whimsy) ────────────────────────────────────────────
  {
    kind: 'toadstool-seat',
    label: 'Toadstool seat',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 64,
    h: 64,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 64">
          {/* creamy stem you sit on */}
          <path d="M22 34 Q22 58 32 60 Q42 58 42 34 Z" fill="#fbe7cf" stroke="#d8c1a3" strokeWidth="2.5" />
          {/* red domed cap (cushion top) */}
          <path d="M6 36 Q6 14 32 14 Q58 14 58 36 Q45 30 32 30 Q19 30 6 36 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* white spots */}
          <circle cx="20" cy="24" r="4" fill="#fff" />
          <circle cx="40" cy="22" r="5" fill="#fff" />
          <circle cx="32" cy="30" r="3" fill="#fff" />
          {/* sweet face */}
          <circle cx="27" cy="44" r="1.8" fill="#7d5a3a" />
          <circle cx="37" cy="44" r="1.8" fill="#7d5a3a" />
          <path d="M28 48 Q32 51 36 48" fill="none" stroke="#7d5a3a" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Hammock chair (WALL) ───────────────────────────────────────────────
  {
    kind: 'hammock-chair',
    label: 'Hammock chair',
    category: 'seating',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 80,
    h: 92,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 92">
          {/* ceiling mount */}
          <rect x="37" y="0" width="6" height="8" rx="3" fill={METAL_D} />
          {/* spreader bar */}
          <rect x="10" y="22" width="60" height="6" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
          {/* gathered ropes to bar */}
          <path d="M40 4 L14 24 M40 4 L66 24" stroke={WOOD_D} strokeWidth="2.5" strokeLinecap="round" />
          {/* hanging fabric sling */}
          <path d="M12 26 Q12 70 40 84 Q68 70 68 26 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* woven stripes */}
          <path d="M18 40 h44 M16 52 h48 M20 64 h40" stroke={d} strokeWidth="2" opacity="0.4" />
          {/* fringe tassels */}
          <path d="M20 80 v6 M30 83 v6 M40 84 v6 M50 83 v6 M60 80 v6" stroke={d} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Footstool / Ottoman (low rectangle) ────────────────────────────────
  {
    kind: 'footstool',
    label: 'Footstool',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 70,
    h: 44,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 44">
          {/* legs */}
          <rect x="12" y="26" width="7" height="14" rx="3" fill={WOOD} transform="rotate(10 15 33)" />
          <rect x="51" y="26" width="7" height="14" rx="3" fill={WOOD} transform="rotate(-10 55 33)" />
          {/* padded top */}
          <rect x="8" y="12" width="54" height="18" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* button tufts */}
          <circle cx="22" cy="21" r="2.5" fill={d} opacity="0.5" />
          <circle cx="35" cy="21" r="2.5" fill={d} opacity="0.5" />
          <circle cx="48" cy="21" r="2.5" fill={d} opacity="0.5" />
          {/* piping */}
          <path d="M8 27 H62" stroke={d} strokeWidth="1.5" opacity="0.4" />
        </svg>
      )
    },
  },

  // ── Bar stool ──────────────────────────────────────────────────────────
  {
    kind: 'bar-stool',
    label: 'Bar stool',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 54,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 54 96">
          {/* tall legs */}
          <rect x="12" y="34" width="6" height="56" rx="3" fill={METAL} transform="rotate(5 15 62)" />
          <rect x="36" y="34" width="6" height="56" rx="3" fill={METAL} transform="rotate(-5 39 62)" />
          {/* footrest ring */}
          <rect x="13" y="68" width="28" height="5" rx="2.5" fill={METAL_D} />
          {/* round padded seat */}
          <ellipse cx="27" cy="26" rx="22" ry="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="27" cy="22" rx="22" ry="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* center button */}
          <circle cx="27" cy="21" r="3" fill={d} opacity="0.5" />
        </svg>
      )
    },
  },

  // ── Egg chair ──────────────────────────────────────────────────────────
  {
    kind: 'egg-chair',
    label: 'Egg chair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 84,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 96">
          {/* pedestal */}
          <path d="M30 78 L18 92 M54 78 L66 92" stroke={METAL_D} strokeWidth="5" strokeLinecap="round" />
          <rect x="36" y="64" width="12" height="18" rx="4" fill={METAL} stroke={METAL_D} strokeWidth="2" />
          {/* swooping egg shell */}
          <path d="M10 56 Q10 8 42 8 Q74 8 74 56 Q74 72 60 74 L24 74 Q10 72 10 56 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* scooped interior */}
          <path d="M22 56 Q22 24 42 24 Q62 24 62 56 Q62 66 52 68 L32 68 Q22 66 22 56 Z" fill={d} opacity="0.3" />
          {/* round cushion */}
          <ellipse cx="42" cy="62" rx="20" ry="9" fill="#f5d76e" stroke="#caa320" strokeWidth="2" />
        </svg>
      )
    },
  },
]
