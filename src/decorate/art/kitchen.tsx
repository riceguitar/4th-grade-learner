import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * KITCHEN — Bluey-inspired flat-vector kitchen things. Big floor appliances
 * (fridge, stove, island, sink, cupboard) "sit" on the floor band; the
 * wall cupboard hangs. Small countertop props (kettle, mug, toaster…) are
 * also floor-surfaced so they perch on a counter. The MAIN body uses p.color
 * (recolorable); secondary accents (handles, dials, knobs, faces, steam) are
 * fixed warm/metal tones. Every piece has a thin darker outline for gentle
 * definition and a charming tiny detail.
 *
 * Convention: every render draws bottom-anchored in its viewBox. `sh()` makes a
 * slightly darker shade of the main color for the outline + a soft second fill,
 * keeping one flat fill per shape.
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

const METAL = '#c4ccd2'
const METAL_D = '#8b97a0'
const METAL_L = '#e2e7ea'
const STEEL = '#9aa7b0'
const STEEL_D = '#6f7d87'
const WOOD = '#b07a4e'
const WOOD_D = '#8a5d39'
const WOOD_L = '#c89668'
const DARK = '#4a4036'
const GLASS = '#cfe7ee'

export const KITCHEN: RoomStickerDef[] = [
  // ── Fridge ──────────────────────────────────────────────────────────────
  {
    kind: 'fridge',
    label: 'Fridge',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 78,
    h: 130,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 130">
          {/* little feet */}
          <rect x="14" y="120" width="10" height="8" rx="3" fill={DARK} />
          <rect x="54" y="120" width="10" height="8" rx="3" fill={DARK} />
          {/* body */}
          <rect x="8" y="6" width="62" height="118" rx="14" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* freezer/fridge split */}
          <path d="M10 50 H68" stroke={d} strokeWidth="2.5" opacity="0.6" />
          {/* freezer door panel */}
          <rect x="14" y="12" width="50" height="32" rx="8" fill={d} opacity="0.16" />
          {/* fridge door panel */}
          <rect x="14" y="56" width="50" height="60" rx="8" fill={d} opacity="0.16" />
          {/* handles */}
          <rect x="56" y="20" width="6" height="20" rx="3" fill={METAL} stroke={METAL_D} strokeWidth="1.5" />
          <rect x="56" y="62" width="6" height="40" rx="3" fill={METAL} stroke={METAL_D} strokeWidth="1.5" />
          {/* magnet + note charm */}
          <rect x="20" y="68" width="18" height="22" rx="3" fill="#fff" stroke={d} strokeWidth="1.5" transform="rotate(-5 29 79)" />
          <circle cx="22" cy="63" r="3" fill="#f0b429" />
        </svg>
      )
    },
  },

  // ── Stove / Oven ────────────────────────────────────────────────────────
  {
    kind: 'stove-oven',
    label: 'Stove',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8e0d4',
    w: 96,
    h: 100,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 100">
          {/* back control panel */}
          <rect x="10" y="4" width="76" height="18" rx="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          <circle cx="22" cy="13" r="4" fill={STEEL} stroke={STEEL_D} strokeWidth="1.5" />
          <circle cx="36" cy="13" r="4" fill={STEEL} stroke={STEEL_D} strokeWidth="1.5" />
          <circle cx="60" cy="13" r="4" fill={STEEL} stroke={STEEL_D} strokeWidth="1.5" />
          <circle cx="74" cy="13" r="4" fill={STEEL} stroke={STEEL_D} strokeWidth="1.5" />
          {/* cooktop */}
          <rect x="6" y="22" width="84" height="22" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* burners */}
          <circle cx="28" cy="33" r="8" fill={d} opacity="0.22" />
          <circle cx="28" cy="33" r="4" fill={DARK} />
          <circle cx="66" cy="33" r="8" fill={d} opacity="0.22" />
          <circle cx="66" cy="33" r="4" fill={DARK} />
          {/* oven body */}
          <rect x="8" y="44" width="80" height="50" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* oven door window */}
          <rect x="18" y="56" width="60" height="26" rx="7" fill={DARK} opacity="0.8" />
          <rect x="22" y="60" width="52" height="18" rx="5" fill={GLASS} opacity="0.5" />
          {/* handle bar */}
          <rect x="16" y="50" width="64" height="5" rx="2.5" fill={METAL} stroke={METAL_D} strokeWidth="1.5" />
          {/* feet */}
          <rect x="14" y="92" width="9" height="7" rx="3" fill={DARK} />
          <rect x="73" y="92" width="9" height="7" rx="3" fill={DARK} />
        </svg>
      )
    },
  },

  // ── Sink + Counter ──────────────────────────────────────────────────────
  {
    kind: 'sink-counter',
    label: 'Sink counter',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c89668',
    w: 124,
    h: 84,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 124 84">
          {/* cabinet body */}
          <rect x="8" y="26" width="108" height="54" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* cabinet doors */}
          <rect x="16" y="34" width="44" height="40" rx="5" fill={d} opacity="0.16" />
          <rect x="64" y="34" width="44" height="40" rx="5" fill={d} opacity="0.16" />
          <circle cx="55" cy="54" r="2.6" fill={WOOD_D} />
          <circle cx="69" cy="54" r="2.6" fill={WOOD_D} />
          {/* counter top slab */}
          <rect x="4" y="18" width="116" height="12" rx="6" fill="#efe7da" stroke="#cbbfa9" strokeWidth="2.5" />
          {/* sink basin (inset) */}
          <rect x="60" y="16" width="48" height="12" rx="5" fill={STEEL} stroke={STEEL_D} strokeWidth="2" />
          <rect x="66" y="19" width="36" height="7" rx="3" fill={STEEL_D} opacity="0.6" />
          {/* faucet */}
          <path d="M72 16 V8 Q72 4 78 4 Q88 4 88 12" fill="none" stroke={METAL} strokeWidth="4" strokeLinecap="round" />
          <circle cx="88" cy="13" r="2" fill={METAL_D} />
          {/* tap handle */}
          <rect x="66" y="13" width="8" height="4" rx="2" fill={METAL_D} />
          {/* a little soap bottle charm */}
          <rect x="32" y="6" width="9" height="12" rx="3" fill="#86c06a" stroke="#5f8f49" strokeWidth="1.5" />
          <rect x="35" y="2" width="3" height="5" rx="1.5" fill="#5f8f49" />
        </svg>
      )
    },
  },

  // ── Kitchen island ──────────────────────────────────────────────────────
  {
    kind: 'kitchen-island',
    label: 'Island',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 132,
    h: 82,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 82">
          {/* cabinet body */}
          <rect x="14" y="26" width="104" height="52" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* drawers */}
          <rect x="22" y="34" width="40" height="16" rx="4" fill={d} opacity="0.16" />
          <rect x="22" y="54" width="40" height="18" rx="4" fill={d} opacity="0.16" />
          <rect x="70" y="34" width="40" height="38" rx="4" fill={d} opacity="0.16" />
          <rect x="36" y="40" width="12" height="3" rx="1.5" fill={WOOD_D} />
          <rect x="36" y="61" width="12" height="3" rx="1.5" fill={WOOD_D} />
          <circle cx="90" cy="52" r="2.6" fill={WOOD_D} />
          {/* overhang butcher-block top */}
          <rect x="6" y="16" width="120" height="13" rx="6" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2.5" />
          <path d="M6 23 H126" stroke={WOOD_D} strokeWidth="1.5" opacity="0.4" />
          {/* a cute fruit bowl charm on top */}
          <path d="M44 16 Q56 22 68 16 Z" fill="#d6604d" stroke="#a8412f" strokeWidth="1.5" />
          <circle cx="50" cy="12" r="4" fill="#f0b429" />
          <circle cx="58" cy="11" r="4" fill="#e8806b" />
          <circle cx="64" cy="13" r="3.5" fill="#86c06a" />
        </svg>
      )
    },
  },

  // ── Cupboard (tall pantry) ──────────────────────────────────────────────
  {
    kind: 'cupboard',
    label: 'Cupboard',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b07a4e',
    w: 84,
    h: 126,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 126">
          {/* feet */}
          <rect x="14" y="116" width="10" height="8" rx="3" fill={WOOD_D} />
          <rect x="60" y="116" width="10" height="8" rx="3" fill={WOOD_D} />
          {/* body */}
          <rect x="8" y="6" width="68" height="112" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* two tall doors */}
          <rect x="14" y="12" width="26" height="100" rx="6" fill={d} opacity="0.16" />
          <rect x="44" y="12" width="26" height="100" rx="6" fill={d} opacity="0.16" />
          {/* glass top panels */}
          <rect x="18" y="18" width="18" height="30" rx="4" fill={GLASS} opacity="0.55" stroke={d} strokeWidth="1.5" />
          <rect x="48" y="18" width="18" height="30" rx="4" fill={GLASS} opacity="0.55" stroke={d} strokeWidth="1.5" />
          {/* little plates behind glass */}
          <ellipse cx="27" cy="40" rx="7" ry="3" fill="#fff" opacity="0.8" />
          <ellipse cx="57" cy="40" rx="7" ry="3" fill="#fff" opacity="0.8" />
          {/* knobs */}
          <circle cx="37" cy="62" r="3" fill={METAL} stroke={METAL_D} strokeWidth="1.5" />
          <circle cx="47" cy="62" r="3" fill={METAL} stroke={METAL_D} strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // ── Wall cupboard (WALL) ────────────────────────────────────────────────
  {
    kind: 'wall-cabinet',
    label: 'Wall cabinet',
    category: 'kitchen',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 96,
    h: 56,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 56">
          {/* body */}
          <rect x="6" y="6" width="84" height="44" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* doors */}
          <rect x="12" y="12" width="36" height="32" rx="5" fill={d} opacity="0.16" />
          <rect x="48" y="12" width="36" height="32" rx="5" fill={d} opacity="0.16" />
          {/* center seam */}
          <path d="M48 12 V44" stroke={d} strokeWidth="2" opacity="0.5" />
          {/* knobs */}
          <circle cx="42" cy="28" r="2.8" fill={METAL} stroke={METAL_D} strokeWidth="1.5" />
          <circle cx="54" cy="28" r="2.8" fill={METAL} stroke={METAL_D} strokeWidth="1.5" />
          {/* tiny mug charm on top edge */}
          <rect x="68" y="0" width="12" height="8" rx="2" fill="#e8806b" stroke="#b05a47" strokeWidth="1.5" />
          <path d="M80 2 q4 0 4 3 t-4 3" fill="none" stroke="#b05a47" strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // ── Microwave ───────────────────────────────────────────────────────────
  {
    kind: 'microwave',
    label: 'Microwave',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#9aa7b0',
    w: 96,
    h: 56,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 56">
          {/* body */}
          <rect x="6" y="8" width="84" height="44" rx="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* door window */}
          <rect x="14" y="16" width="48" height="28" rx="6" fill={DARK} opacity="0.82" />
          <rect x="18" y="20" width="40" height="20" rx="4" fill={GLASS} opacity="0.35" />
          {/* a little plate inside */}
          <ellipse cx="38" cy="38" rx="14" ry="3" fill="#fff" opacity="0.3" />
          {/* control panel */}
          <rect x="68" y="16" width="16" height="28" rx="4" fill={d} opacity="0.2" />
          <rect x="71" y="20" width="10" height="7" rx="2" fill="#7ad17a" />
          <circle cx="73" cy="33" r="1.6" fill={DARK} />
          <circle cx="79" cy="33" r="1.6" fill={DARK} />
          <circle cx="73" cy="39" r="1.6" fill={DARK} />
          <circle cx="79" cy="39" r="1.6" fill={DARK} />
          {/* handle */}
          <rect x="60" y="16" width="4" height="28" rx="2" fill={METAL} stroke={METAL_D} strokeWidth="1.2" />
        </svg>
      )
    },
  },

  // ── Kettle ──────────────────────────────────────────────────────────────
  {
    kind: 'kettle',
    label: 'Kettle',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 62,
    h: 64,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 62 64">
          {/* base plate */}
          <ellipse cx="31" cy="58" rx="20" ry="4" fill={STEEL_D} opacity="0.5" />
          {/* rounded body */}
          <path d="M12 32 Q12 56 31 56 Q50 56 50 32 Q50 22 31 22 Q12 22 12 32 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* spout */}
          <path d="M12 30 Q2 28 4 18" fill="none" stroke={p.color} strokeWidth="6" strokeLinecap="round" />
          <path d="M12 30 Q2 28 4 18" fill="none" stroke={d} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          {/* handle */}
          <path d="M31 22 Q31 8 44 10 Q52 12 50 26" fill="none" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
          {/* lid knob */}
          <circle cx="31" cy="20" r="4" fill={DARK} />
          {/* shine */}
          <ellipse cx="24" cy="34" rx="4" ry="8" fill="#fff" opacity="0.25" />
          {/* steam */}
          <path d="M6 14 q-3-4 0-8 M10 12 q-3-4 0-8" fill="none" stroke="#cfd8dc" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        </svg>
      )
    },
  },

  // ── Pot on stove ────────────────────────────────────────────────────────
  {
    kind: 'cooking-pot',
    label: 'Cooking pot',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 76,
    h: 60,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 76 60">
          {/* steam */}
          <path d="M30 12 q-4-5 0-10 M46 12 q4-5 0-10" fill="none" stroke="#cfd8dc" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          {/* pot body */}
          <path d="M12 30 L16 54 Q16 56 18 56 L58 56 Q60 56 60 54 L64 30 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* side handles */}
          <rect x="4" y="32" width="10" height="6" rx="3" fill={DARK} />
          <rect x="62" y="32" width="10" height="6" rx="3" fill={DARK} />
          {/* lid */}
          <ellipse cx="38" cy="28" rx="28" ry="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="38" cy="26" rx="28" ry="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* lid knob */}
          <circle cx="38" cy="24" r="4" fill={DARK} />
          {/* shine band */}
          <path d="M20 40 L22 52" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.22" />
        </svg>
      )
    },
  },

  // ── Mug ─────────────────────────────────────────────────────────────────
  {
    kind: 'mug',
    label: 'Mug',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 54,
    h: 56,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 54 56">
          {/* steam */}
          <path d="M20 12 q-3-4 0-8 M30 12 q3-4 0-8" fill="none" stroke="#cfd8dc" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          {/* handle */}
          <path d="M38 26 q14 0 14 12 t-14 10" fill="none" stroke={d} strokeWidth="6" strokeLinecap="round" />
          {/* mug body */}
          <path d="M8 22 L11 50 Q11 52 13 52 L37 52 Q39 52 39 50 L42 22 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* rim coffee */}
          <ellipse cx="25" cy="22" rx="17" ry="5" fill={d} opacity="0.3" />
          <ellipse cx="25" cy="22" rx="11" ry="3" fill="#6b4a2e" />
          {/* sweet face */}
          <circle cx="20" cy="36" r="1.8" fill={d} opacity="0.7" />
          <circle cx="30" cy="36" r="1.8" fill={d} opacity="0.7" />
          <path d="M21 41 Q25 44 29 41" fill="none" stroke={d} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </svg>
      )
    },
  },

  // ── Toaster ─────────────────────────────────────────────────────────────
  {
    kind: 'toaster',
    label: 'Toaster',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 72,
    h: 56,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 56">
          {/* feet */}
          <rect x="14" y="48" width="8" height="6" rx="2" fill={DARK} />
          <rect x="50" y="48" width="8" height="6" rx="2" fill={DARK} />
          {/* rounded body */}
          <rect x="6" y="16" width="60" height="34" rx="14" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* slot */}
          <rect x="16" y="12" width="40" height="8" rx="4" fill={DARK} />
          {/* toast popping up */}
          <path d="M26 14 Q26 2 36 2 Q46 2 46 14 Z" fill="#e6b06a" stroke="#c08a3e" strokeWidth="2" />
          <rect x="30" y="6" width="3" height="3" rx="1" fill="#9c6b2e" />
          <rect x="38" y="9" width="3" height="3" rx="1" fill="#9c6b2e" />
          {/* lever */}
          <rect x="60" y="24" width="6" height="10" rx="3" fill={METAL} stroke={METAL_D} strokeWidth="1.5" />
          {/* dial */}
          <circle cx="18" cy="38" r="4" fill={d} opacity="0.4" />
          {/* shine */}
          <rect x="12" y="22" width="6" height="14" rx="3" fill="#fff" opacity="0.2" />
        </svg>
      )
    },
  },

  // ── Blender ─────────────────────────────────────────────────────────────
  {
    kind: 'blender',
    label: 'Blender',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 56,
    h: 92,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 56 92">
          {/* motor base */}
          <path d="M10 70 Q10 86 28 86 Q46 86 46 70 L44 60 L12 60 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* control buttons */}
          <circle cx="20" cy="74" r="2.4" fill={d} opacity="0.5" />
          <circle cx="28" cy="76" r="2.4" fill={d} opacity="0.5" />
          <circle cx="36" cy="74" r="2.4" fill={d} opacity="0.5" />
          {/* jug */}
          <path d="M12 58 L16 18 Q16 14 20 14 L36 14 Q40 14 40 18 L44 58 Z" fill={GLASS} opacity="0.6" stroke={d} strokeWidth="2.5" />
          {/* smoothie fill */}
          <path d="M15 40 L16 56 L40 56 L41 40 Z" fill="#e7a6c4" opacity="0.85" />
          <circle cx="22" cy="48" r="2" fill="#d6604d" opacity="0.7" />
          <circle cx="32" cy="50" r="2" fill="#f0b429" opacity="0.7" />
          {/* spout + handle */}
          <path d="M40 18 q5 0 5 6" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round" />
          {/* lid */}
          <rect x="14" y="8" width="28" height="8" rx="4" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="25" y="2" width="6" height="6" rx="2" fill={d} />
        </svg>
      )
    },
  },

  // ── Coffee maker ────────────────────────────────────────────────────────
  {
    kind: 'coffee-maker',
    label: 'Coffee maker',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 66,
    h: 88,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 66 88">
          {/* tall back tower */}
          <rect x="8" y="6" width="26" height="76" rx="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* water window */}
          <rect x="13" y="14" width="9" height="34" rx="4" fill={GLASS} opacity="0.6" stroke={d} strokeWidth="1.5" />
          <rect x="13" y="34" width="9" height="14" rx="3" fill="#7aa6d6" opacity="0.5" />
          {/* power light */}
          <circle cx="28" cy="20" r="2.4" fill="#7ad17a" />
          {/* basket head reaching over */}
          <path d="M30 22 H58 Q62 22 62 28 L62 36 Q62 40 58 40 H44 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* warming plate */}
          <rect x="30" y="78" width="34" height="6" rx="3" fill={DARK} />
          {/* carafe */}
          <path d="M36 42 L34 74 Q34 78 38 78 L58 78 Q62 78 62 74 L60 42 Z" fill={GLASS} opacity="0.55" stroke={d} strokeWidth="2.5" />
          {/* coffee fill */}
          <path d="M37 56 L35 74 Q35 76 38 76 L58 76 Q61 76 61 74 L59 56 Z" fill="#5b3a22" opacity="0.85" />
          {/* carafe handle */}
          <path d="M60 46 q7 2 6 12 t-7 10" fill="none" stroke={d} strokeWidth="4" strokeLinecap="round" />
          {/* lid */}
          <rect x="34" y="38" width="28" height="6" rx="3" fill={d} opacity="0.7" />
        </svg>
      )
    },
  },

  // ── Dish rack ───────────────────────────────────────────────────────────
  {
    kind: 'dish-rack',
    label: 'Dish rack',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 90,
    h: 60,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 60">
          {/* drip tray base */}
          <rect x="8" y="44" width="74" height="12" rx="5" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* rack frame */}
          <rect x="12" y="22" width="66" height="22" rx="4" fill={d} opacity="0.14" stroke={d} strokeWidth="2" />
          {/* vertical wires holding plates */}
          <path d="M22 44 V22 M30 44 V22 M38 44 V22 M46 44 V22 M54 44 V22 M62 44 V22 M70 44 V22"
            stroke={d} strokeWidth="2" opacity="0.5" />
          {/* standing plates */}
          <ellipse cx="34" cy="22" rx="4" ry="16" fill="#fff" stroke={STEEL_D} strokeWidth="1.5" />
          <ellipse cx="48" cy="20" rx="4.5" ry="18" fill="#f5d76e" stroke="#caa320" strokeWidth="1.5" />
          <ellipse cx="62" cy="22" rx="4" ry="16" fill="#fff" stroke={STEEL_D} strokeWidth="1.5" />
          {/* a leaning bowl */}
          <path d="M16 30 Q22 42 28 30 Z" fill="#e8806b" stroke="#b05a47" strokeWidth="1.5" />
          {/* water droplets */}
          <circle cx="20" cy="51" r="1.6" fill={GLASS} />
          <circle cx="70" cy="51" r="1.6" fill={GLASS} />
        </svg>
      )
    },
  },

  // ── Fruit-stand counter ─────────────────────────────────────────────────
  {
    kind: 'fruit-stand',
    label: 'Fruit stand',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 90,
    h: 90,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 90 90">
          {/* pedestal stem */}
          <rect x="40" y="52" width="10" height="26" rx="4" fill={d} opacity="0.5" />
          {/* foot */}
          <ellipse cx="45" cy="80" rx="20" ry="6" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* tiered bowl */}
          <path d="M10 48 Q45 70 80 48 L74 56 Q45 74 16 56 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="45" cy="48" rx="35" ry="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="45" cy="46" rx="31" ry="8" fill={d} opacity="0.2" />
          {/* heaped fruit */}
          <circle cx="30" cy="40" r="9" fill="#d6604d" stroke="#a8412f" strokeWidth="1.5" />
          <circle cx="48" cy="38" r="10" fill="#86c06a" stroke="#5f8f49" strokeWidth="1.5" />
          <circle cx="64" cy="42" r="8" fill="#f0b429" stroke="#caa320" strokeWidth="1.5" />
          <circle cx="40" cy="30" r="7" fill="#e8806b" stroke="#b05a47" strokeWidth="1.5" />
          <circle cx="55" cy="29" r="6" fill="#b99fd6" stroke="#8d72b5" strokeWidth="1.5" />
          {/* a little leaf */}
          <path d="M40 23 Q44 16 50 20 Q46 24 40 23 Z" fill="#86c06a" stroke="#5f8f49" strokeWidth="1.2" />
          {/* banana on top */}
          <path d="M28 32 Q22 26 30 24 Q30 30 36 32 Z" fill="#f0d050" stroke="#caa320" strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // ── Rolling utensil cart ────────────────────────────────────────────────
  {
    kind: 'utensil-cart',
    label: 'Utensil cart',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 74,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 74 96">
          {/* wheels */}
          <circle cx="18" cy="86" r="6" fill={DARK} />
          <circle cx="56" cy="86" r="6" fill={DARK} />
          <circle cx="18" cy="86" r="2.4" fill={STEEL} />
          <circle cx="56" cy="86" r="2.4" fill={STEEL} />
          {/* frame uprights */}
          <rect x="14" y="26" width="5" height="56" rx="2.5" fill={STEEL} stroke={STEEL_D} strokeWidth="1.5" />
          <rect x="55" y="26" width="5" height="56" rx="2.5" fill={STEEL} stroke={STEEL_D} strokeWidth="1.5" />
          {/* three shelves */}
          <rect x="10" y="22" width="54" height="9" rx="4" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="10" y="48" width="54" height="9" rx="4" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="10" y="72" width="54" height="9" rx="4" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* push handle */}
          <path d="M64 26 q8 0 8 8 V48" fill="none" stroke={STEEL} strokeWidth="4" strokeLinecap="round" />
          {/* utensils jar on top */}
          <rect x="24" y="6" width="14" height="16" rx="4" fill={GLASS} opacity="0.6" stroke={d} strokeWidth="1.5" />
          <path d="M28 6 V0 M32 6 V-1 M35 7 V1" stroke={WOOD} strokeWidth="2.5" strokeLinecap="round" />
          {/* little jar charm on mid shelf */}
          <rect x="44" y="34" width="12" height="14" rx="3" fill="#f0b429" stroke="#caa320" strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // ── Spice rack (WALL) ───────────────────────────────────────────────────
  {
    kind: 'spice-rack',
    label: 'Spice rack',
    category: 'kitchen',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 84,
    h: 56,
    render: (p) => {
      const d = sh(p.color)
      const jar = (x: number, c: string, cd: string) => (
        <g key={x}>
          <rect x={x} y={18} width={12} height={18} rx={3} fill={c} stroke={cd} strokeWidth="1.5" />
          <rect x={x + 2} y={13} width={8} height={6} rx={2} fill={DARK} />
          <rect x={x + 2} y={26} width={8} height={7} rx={2} fill="#fff" opacity="0.4" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 56">
          {/* back board */}
          <rect x="6" y="6" width="72" height="44" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* wood grain */}
          <path d="M12 16 H72 M12 50 H72" stroke={d} strokeWidth="1.5" opacity="0.35" />
          {/* shelf lip */}
          <rect x="10" y="36" width="64" height="5" rx="2.5" fill={d} opacity="0.4" />
          {/* spice jars */}
          {jar(16, '#d6604d', '#a8412f')}
          {jar(32, '#86c06a', '#5f8f49')}
          {jar(48, '#f0b429', '#caa320')}
          {jar(64, '#b99fd6', '#8d72b5')}
        </svg>
      )
    },
  },

  // ── Stand mixer ─────────────────────────────────────────────────────────
  {
    kind: 'stand-mixer',
    label: 'Stand mixer',
    category: 'kitchen',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 72,
    h: 76,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 76">
          {/* base */}
          <path d="M12 66 Q12 72 24 72 L60 72 Q66 72 66 64 L64 56 L14 56 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* mixing bowl */}
          <path d="M16 56 Q16 70 34 70 Q52 70 52 56 Z" fill={METAL_L} stroke={METAL_D} strokeWidth="2.5" />
          <ellipse cx="34" cy="56" rx="18" ry="5" fill={METAL_D} opacity="0.4" />
          {/* upright arm */}
          <rect x="54" y="14" width="12" height="46" rx="5" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* motor head reaching over bowl */}
          <path d="M18 14 H58 Q66 14 66 24 L66 32 Q66 38 58 38 L24 38 Q18 38 18 30 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* speed dial */}
          <circle cx="60" cy="46" r="4" fill={d} opacity="0.4" />
          {/* beater */}
          <path d="M30 38 L28 52 M38 38 L40 52" stroke={METAL} strokeWidth="3" strokeLinecap="round" />
          {/* shine */}
          <ellipse cx="30" cy="24" rx="6" ry="8" fill="#fff" opacity="0.22" />
          {/* tiny logo dot */}
          <circle cx="48" cy="26" r="2.4" fill="#fff" opacity="0.6" />
        </svg>
      )
    },
  },
]
