import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * SEATING2 — a SECOND set of Bluey-inspired flat-vector seats, leaning cozy,
 * pastel and fairy-tale-sweet for a dollhouse. Every `kind` is suffixed '-b' so
 * it stays globally unique alongside the first SEATING set. The MAIN body uses
 * p.color (recolorable); secondary accents (legs, cushions, faces, bows) are
 * fixed warm tones. Each piece has a thin darker outline for gentle definition,
 * a charming tiny detail, and is drawn bottom-anchored so floor pieces "sit".
 *
 * `sh()` makes a slightly darker shade of the main color for outlines + soft
 * depth, so we keep one flat fill per shape.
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
const CREAM = '#fbe7cf'
const CREAM_D = '#d8c1a3'
const GOLD = '#f5d76e'
const GOLD_D = '#caa320'
const PINK = '#e7a6c4'
const PINK_D = '#c47a9c'

export const SEATING2: RoomStickerDef[] = [
  // ── Chaise lounge ──────────────────────────────────────────────────────
  {
    kind: 'chaise-lounge-b',
    label: 'Chaise lounge',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 140,
    h: 70,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 70">
          {/* legs */}
          <rect x="20" y="46" width="8" height="18" rx="3" fill={WOOD} />
          <rect x="112" y="46" width="8" height="18" rx="3" fill={WOOD} />
          <rect x="66" y="46" width="8" height="18" rx="3" fill={WOOD} />
          {/* long padded base */}
          <rect x="10" y="34" width="120" height="20" rx="10" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* raised back rest at one end */}
          <path d="M10 38 L10 16 Q10 8 22 8 L40 8 Q50 8 50 18 L50 40 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* seam piping */}
          <path d="M14 44 H126" stroke={d} strokeWidth="1.5" opacity="0.4" />
          {/* bolster pillow */}
          <rect x="14" y="22" width="30" height="14" rx="7" fill={GOLD} stroke={GOLD_D} strokeWidth="2" />
          <circle cx="16" cy="29" r="2.5" fill={GOLD_D} />
          <circle cx="42" cy="29" r="2.5" fill={GOLD_D} />
          {/* button tufts on the seat */}
          <circle cx="72" cy="44" r="2.3" fill={d} opacity="0.5" />
          <circle cx="92" cy="44" r="2.3" fill={d} opacity="0.5" />
          <circle cx="112" cy="44" r="2.3" fill={d} opacity="0.5" />
        </svg>
      )
    },
  },

  // ── Egg pod chair (hooded) ─────────────────────────────────────────────
  {
    kind: 'egg-pod-b',
    label: 'Egg pod chair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 84,
    h: 98,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 98">
          {/* little splayed feet */}
          <path d="M30 82 L20 94 M54 82 L64 94" stroke={WOOD_D} strokeWidth="5" strokeLinecap="round" />
          <rect x="36" y="70" width="12" height="16" rx="4" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
          {/* hooded pod shell */}
          <path d="M10 60 Q10 6 42 6 Q74 6 74 60 Q74 78 56 80 L28 80 Q10 78 10 60 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* cosy scooped opening */}
          <path d="M24 60 Q24 26 42 26 Q60 26 60 60 Q60 70 50 72 L34 72 Q24 70 24 60 Z" fill={d} opacity="0.32" />
          {/* round seat cushion */}
          <ellipse cx="42" cy="64" rx="19" ry="9" fill={CREAM} stroke={CREAM_D} strokeWidth="2" />
          {/* tiny star charm hanging in the hood */}
          <path d="M42 18 l2 4 4 .5 -3 3 .8 4.4 -3.8-2.2 -3.8 2.2 .8-4.4 -3-3 4-.5 z" fill={GOLD} stroke={GOLD_D} strokeWidth="1" />
        </svg>
      )
    },
  },

  // ── Rocking chair (heart back) ─────────────────────────────────────────
  {
    kind: 'rocking-chair-b',
    label: 'Rocking chair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 86,
    h: 92,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 86 92">
          {/* rocker curve */}
          <path d="M10 80 Q43 94 76 72" fill="none" stroke={WOOD_D} strokeWidth="6" strokeLinecap="round" />
          {/* legs */}
          <rect x="24" y="52" width="6" height="30" rx="3" fill={WOOD} transform="rotate(6 27 67)" />
          <rect x="54" y="50" width="6" height="28" rx="3" fill={WOOD} transform="rotate(-10 57 64)" />
          {/* seat */}
          <rect x="16" y="50" width="48" height="14" rx="6" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* back uprights */}
          <rect x="20" y="14" width="6" height="40" rx="3" fill={WOOD} />
          <rect x="54" y="14" width="6" height="40" rx="3" fill={WOOD} />
          {/* heart cut-out panel */}
          <rect x="22" y="16" width="36" height="34" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          <path d="M40 24 c-3-5-11-3-11 3 c0 4 7 8 11 11 c4-3 11-7 11-11 c0-6-8-8-11-3 z" fill={CREAM} stroke={CREAM_D} strokeWidth="1.5" />
          {/* armrest */}
          <path d="M58 52 Q72 50 72 64" fill="none" stroke={WOOD} strokeWidth="5" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Wingback chair ─────────────────────────────────────────────────────
  {
    kind: 'wingback-b',
    label: 'Wingback chair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 82,
    h: 96,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 82 96">
          {/* legs */}
          <rect x="16" y="76" width="8" height="16" rx="3" fill={WOOD} />
          <rect x="58" y="76" width="8" height="16" rx="3" fill={WOOD} />
          {/* tall winged back */}
          <path d="M10 60 L10 26 Q10 10 24 10 L58 10 Q72 10 72 26 L72 60 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* the two wings (folded forward) */}
          <path d="M10 30 Q4 30 6 46 L14 46 L14 30 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          <path d="M72 30 Q78 30 76 46 L68 46 L68 30 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* arms */}
          <rect x="6" y="44" width="16" height="36" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="60" y="44" width="16" height="36" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* seat */}
          <rect x="18" y="56" width="46" height="26" rx="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* diamond button tufting on back */}
          <path d="M30 22 l4 5 -4 5 -4-5 z M52 22 l4 5 -4 5 -4-5 z M41 34 l4 5 -4 5 -4-5 z" fill={d} opacity="0.3" />
          {/* seat cushion seam */}
          <rect x="24" y="58" width="34" height="14" rx="6" fill={d} opacity="0.28" />
        </svg>
      )
    },
  },

  // ── Futon (low fold-out) ───────────────────────────────────────────────
  {
    kind: 'futon-b',
    label: 'Futon',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 132,
    h: 66,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 66">
          {/* wooden frame legs */}
          <rect x="14" y="44" width="8" height="18" rx="3" fill={WOOD} transform="rotate(12 18 53)" />
          <rect x="110" y="44" width="8" height="18" rx="3" fill={WOOD} transform="rotate(-12 114 53)" />
          {/* low slanted back mattress */}
          <path d="M12 44 L18 18 Q19 12 26 12 L60 12 Q66 12 66 20 L66 44 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* seat mattress */}
          <rect x="10" y="40" width="112" height="18" rx="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* tufted channels */}
          <path d="M34 42 V56 M58 42 V56 M82 42 V56 M106 42 V56" stroke={d} strokeWidth="1.5" opacity="0.4" />
          <path d="M30 16 L60 16" stroke={d} strokeWidth="1.5" opacity="0.4" />
          {/* two throw pillows leaning */}
          <rect x="72" y="20" width="22" height="22" rx="7" fill={GOLD} stroke={GOLD_D} strokeWidth="2" transform="rotate(6 83 31)" />
          <rect x="96" y="22" width="20" height="20" rx="7" fill={PINK} stroke={PINK_D} strokeWidth="2" transform="rotate(-7 106 32)" />
        </svg>
      )
    },
  },

  // ── Floor poof set (two nesting poofs) ─────────────────────────────────
  {
    kind: 'poof-set-b',
    label: 'Floor poof set',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 96,
    h: 56,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 56">
          {/* back smaller poof */}
          <path d="M52 40 C50 30 58 24 70 24 C82 24 90 30 88 40 C86 46 78 48 70 48 C62 48 54 46 52 40 Z" fill={CREAM} stroke={CREAM_D} strokeWidth="2.5" />
          <ellipse cx="70" cy="27" rx="16" ry="5" fill={CREAM_D} opacity="0.4" />
          {/* front larger poof (main color) */}
          <path d="M6 44 C4 30 16 22 32 22 C48 22 60 30 58 44 C56 50 44 52 32 52 C20 52 8 50 6 44 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* top */}
          <ellipse cx="32" cy="26" rx="24" ry="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* gathered segments + center button */}
          <path d="M16 28 L13 48 M32 27 L32 51 M48 28 L51 48" stroke={d} strokeWidth="1.5" opacity="0.45" />
          <circle cx="32" cy="26" r="3" fill={d} opacity="0.5" />
          {/* corner tassels */}
          <circle cx="6" cy="44" r="3" fill={GOLD} />
          <circle cx="58" cy="44" r="3" fill={GOLD} />
        </svg>
      )
    },
  },

  // ── Bar stool (cushioned, swirl base) ──────────────────────────────────
  {
    kind: 'bar-stool-b',
    label: 'Bar stool',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 52,
    h: 98,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 52 98">
          {/* round disc foot */}
          <ellipse cx="26" cy="90" rx="18" ry="5" fill={METAL_D} />
          {/* curvy single post */}
          <rect x="22" y="34" width="8" height="54" rx="4" fill={METAL} stroke={METAL_D} strokeWidth="2" />
          {/* footrest ring */}
          <ellipse cx="26" cy="66" rx="12" ry="4" fill="none" stroke={METAL_D} strokeWidth="3" />
          {/* round padded seat */}
          <ellipse cx="26" cy="28" rx="22" ry="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          <ellipse cx="26" cy="23" rx="22" ry="9" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* piping + center button */}
          <ellipse cx="26" cy="23" rx="14" ry="5" fill={d} opacity="0.22" />
          <circle cx="26" cy="22" r="3" fill={d} opacity="0.5" />
        </svg>
      )
    },
  },

  // ── Deck chair (stripy folding) ────────────────────────────────────────
  {
    kind: 'deck-chair-b',
    label: 'Deck chair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 96,
    h: 80,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 80">
          {/* rear support frame */}
          <rect x="20" y="14" width="6" height="60" rx="3" fill={WOOD} transform="rotate(18 23 44)" />
          {/* front frame */}
          <rect x="70" y="38" width="6" height="38" rx="3" fill={WOOD} transform="rotate(-22 73 57)" />
          {/* cross brace */}
          <rect x="30" y="50" width="44" height="5" rx="2.5" fill={WOOD_D} transform="rotate(-4 52 52)" />
          {/* slung stripy fabric */}
          <path d="M30 18 L44 46 L66 50 L62 60 L40 56 L26 24 Z" fill={p.color} stroke={d} strokeWidth="2.5" strokeLinejoin="round" />
          {/* fabric stripes */}
          <path d="M32 24 L48 50 M38 22 L54 48 M44 20 L58 46" stroke={CREAM} strokeWidth="3" opacity="0.7" />
          {/* little wooden armrest */}
          <path d="M30 30 Q44 26 50 36" fill="none" stroke={WOOD} strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Theatre chairs (a tip-up pair) ─────────────────────────────────────
  {
    kind: 'theatre-chairs-b',
    label: 'Theatre chairs',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 120,
    h: 78,
    render: (p) => {
      const d = sh(p.color)
      const seat = (x: number) => (
        <g>
          {/* tall plush back */}
          <rect x={x + 6} y="10" width="40" height="40" rx="12" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* center channel */}
          <rect x={x + 22} y="14" width="8" height="32" rx="4" fill={d} opacity="0.28" />
          {/* folded-up seat pad */}
          <rect x={x + 8} y="44" width="36" height="14" rx="6" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x={x + 12} y="46" width="28" height="9" rx="4" fill={d} opacity="0.25" />
        </g>
      )
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 78">
          {/* shared armrest posts */}
          <rect x="2" y="46" width="10" height="26" rx="4" fill={WOOD_D} />
          <rect x="55" y="46" width="10" height="26" rx="4" fill={WOOD_D} />
          <rect x="108" y="46" width="10" height="26" rx="4" fill={WOOD_D} />
          {/* armrest tops */}
          <rect x="0" y="44" width="14" height="8" rx="4" fill={WOOD} />
          <rect x="53" y="44" width="14" height="8" rx="4" fill={WOOD} />
          <rect x="106" y="44" width="14" height="8" rx="4" fill={WOOD} />
          {seat(8)}
          {seat(62)}
          {/* tiny star number plates */}
          <circle cx="28" cy="64" r="5" fill={GOLD} stroke={GOLD_D} strokeWidth="1.5" />
          <circle cx="82" cy="64" r="5" fill={GOLD} stroke={GOLD_D} strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // ── Swing seat (WALL — hanging bench) ──────────────────────────────────
  {
    kind: 'swing-seat-b',
    label: 'Swing seat',
    category: 'seating',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 104,
    h: 92,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 92">
          {/* ceiling mounts */}
          <rect x="18" y="0" width="5" height="8" rx="2.5" fill={METAL_D} />
          <rect x="81" y="0" width="5" height="8" rx="2.5" fill={METAL_D} />
          {/* ropes */}
          <path d="M20 6 L24 50 M84 6 L80 50" stroke={WOOD_D} strokeWidth="3" strokeLinecap="round" />
          {/* slatted seat bench */}
          <rect x="14" y="48" width="76" height="16" rx="7" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* low back */}
          <rect x="14" y="36" width="76" height="14" rx="6" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* plank seams */}
          <path d="M18 56 H86 M30 38 V48 M52 38 V48 M74 38 V48" stroke={d} strokeWidth="1.5" opacity="0.4" />
          {/* fluffy cushion + heart pillow */}
          <rect x="18" y="44" width="68" height="10" rx="5" fill={CREAM} stroke={CREAM_D} strokeWidth="2" />
          <path d="M52 40 c-2.5-4-9-2.5-9 2.5 c0 3.4 6 6.6 9 9 c3-2.4 9-5.6 9-9 c0-5-6.5-6.5-9-2.5 z" fill={PINK} stroke={PINK_D} strokeWidth="1.4" />
          {/* fringe under seat */}
          <path d="M22 64 v6 M34 64 v6 M46 64 v6 M58 64 v6 M70 64 v6 M82 64 v6" stroke={d} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Bench with cushions ────────────────────────────────────────────────
  {
    kind: 'cushion-bench-b',
    label: 'Cushioned bench',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 124,
    h: 60,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 124 60">
          {/* turned wooden legs */}
          <rect x="16" y="34" width="9" height="22" rx="3" fill={WOOD} />
          <rect x="99" y="34" width="9" height="22" rx="3" fill={WOOD} />
          <circle cx="20.5" cy="40" r="5" fill={WOOD_L} />
          <circle cx="103.5" cy="40" r="5" fill={WOOD_L} />
          {/* seat slab */}
          <rect x="8" y="28" width="108" height="12" rx="6" fill={WOOD_L} stroke={WOOD_D} strokeWidth="2.5" />
          {/* long fluffy cushion (main color) */}
          <rect x="10" y="16" width="104" height="16" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* tufting */}
          <circle cx="30" cy="24" r="2.5" fill={d} opacity="0.5" />
          <circle cx="62" cy="24" r="2.5" fill={d} opacity="0.5" />
          <circle cx="94" cy="24" r="2.5" fill={d} opacity="0.5" />
          {/* two little accent pillows */}
          <rect x="14" y="6" width="20" height="18" rx="6" fill={GOLD} stroke={GOLD_D} strokeWidth="2" transform="rotate(-7 24 15)" />
          <rect x="90" y="6" width="20" height="18" rx="6" fill={PINK} stroke={PINK_D} strokeWidth="2" transform="rotate(7 100 15)" />
        </svg>
      )
    },
  },

  // ── Kids ride-on (bunny rocker) ────────────────────────────────────────
  {
    kind: 'kids-ride-on-b',
    label: 'Bunny rocker',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 92,
    h: 84,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 92 84">
          {/* rocker base */}
          <path d="M8 70 Q46 84 84 66" fill="none" stroke={WOOD_D} strokeWidth="6" strokeLinecap="round" />
          {/* chunky body */}
          <path d="M16 64 Q14 40 34 38 L62 38 Q80 40 78 62 Q76 70 46 70 Q18 70 16 64 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* saddle seat dip */}
          <ellipse cx="46" cy="42" rx="18" ry="6" fill={d} opacity="0.3" />
          {/* bunny head */}
          <circle cx="66" cy="30" r="15" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* long ears */}
          <path d="M60 18 Q56 2 62 4 Q66 8 64 20 Z" fill={p.color} stroke={d} strokeWidth="2" />
          <path d="M72 18 Q74 2 80 6 Q82 12 76 22 Z" fill={p.color} stroke={d} strokeWidth="2" />
          <path d="M61 16 Q59 8 61.5 8" fill={PINK} />
          <path d="M73 16 Q75 9 78 11" fill={PINK} />
          {/* sweet face */}
          <circle cx="62" cy="29" r="2" fill="#5b4633" />
          <circle cx="71" cy="29" r="2" fill="#5b4633" />
          <ellipse cx="66.5" cy="34" rx="2.2" ry="1.6" fill={PINK_D} />
          <path d="M63 37 Q66.5 40 70 37" fill="none" stroke="#5b4633" strokeWidth="1.4" strokeLinecap="round" />
          {/* grab handle */}
          <path d="M40 30 Q48 22 56 28" fill="none" stroke={WOOD} strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Donut floor cushion ────────────────────────────────────────────────
  {
    kind: 'donut-cushion-b',
    label: 'Donut cushion',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 78,
    h: 50,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 50">
          {/* squishy ring base */}
          <ellipse cx="39" cy="30" rx="36" ry="18" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* hole */}
          <ellipse cx="39" cy="30" rx="13" ry="6.5" fill={CREAM} stroke={d} strokeWidth="2" />
          {/* glossy icing top */}
          <path d="M5 26 Q5 14 39 14 Q73 14 73 26 Q73 18 60 18 Q39 12 18 18 Q5 18 5 26 Z" fill={GOLD} stroke={GOLD_D} strokeWidth="2" opacity="0.9" />
          {/* drips */}
          <path d="M14 23 q-2 6 1 8 M64 23 q2 6 -1 8 M30 22 q-1 5 1 7" fill="none" stroke={GOLD_D} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          {/* sprinkles */}
          <rect x="22" y="18" width="6" height="2.4" rx="1.2" fill={PINK} transform="rotate(20 25 19)" />
          <rect x="48" y="17" width="6" height="2.4" rx="1.2" fill="#7a9bd6" transform="rotate(-25 51 18)" />
          <rect x="35" y="20" width="6" height="2.4" rx="1.2" fill="#86c06a" transform="rotate(10 38 21)" />
          <rect x="54" y="22" width="6" height="2.4" rx="1.2" fill={PINK} transform="rotate(40 57 23)" />
        </svg>
      )
    },
  },

  // ── Picnic blanket seat ────────────────────────────────────────────────
  {
    kind: 'picnic-blanket-b',
    label: 'Picnic blanket',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 110,
    h: 60,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 60">
          {/* soft rumpled blanket */}
          <path d="M8 44 Q6 30 20 28 L88 26 Q104 26 102 42 Q104 52 86 52 L22 54 Q8 54 8 44 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* gingham check */}
          <path d="M28 28 V52 M48 27 V53 M68 27 V52 M88 27 V52" stroke={CREAM} strokeWidth="4" opacity="0.45" />
          <path d="M10 36 H102 M10 46 H102" stroke={CREAM} strokeWidth="4" opacity="0.45" />
          {/* picnic basket sitting on top */}
          <path d="M58 18 Q58 10 74 10 Q90 10 90 18 L88 30 Q74 32 60 30 Z" fill={WOOD} stroke={WOOD_D} strokeWidth="2.5" />
          <rect x="56" y="16" width="36" height="6" rx="3" fill={WOOD_L} />
          <path d="M62 10 Q74 0 86 10" fill="none" stroke={WOOD_D} strokeWidth="3" strokeLinecap="round" />
          {/* little apple on the blanket */}
          <circle cx="30" cy="40" r="6" fill="#86c06a" stroke="#5e8f48" strokeWidth="1.5" />
          <path d="M30 35 q1-3 3-2" fill="none" stroke="#5e8f48" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Cloud cuddle chair (whimsy) ────────────────────────────────────────
  {
    kind: 'cloud-chair-b',
    label: 'Cloud chair',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 96,
    h: 78,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 78">
          {/* little feet */}
          <rect x="24" y="62" width="8" height="12" rx="3" fill={CREAM} stroke={CREAM_D} strokeWidth="1.5" />
          <rect x="64" y="62" width="8" height="12" rx="3" fill={CREAM} stroke={CREAM_D} strokeWidth="1.5" />
          {/* puffy cloud back + arms */}
          <path d="M8 56 Q2 40 16 38 Q14 22 32 22 Q38 8 56 14 Q74 10 76 28 Q92 28 90 46 Q92 60 76 60 L20 62 Q8 62 8 56 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* seat hollow */}
          <path d="M22 56 Q20 44 34 44 L62 44 Q76 44 74 56 Q72 62 48 62 Q24 62 22 56 Z" fill={d} opacity="0.3" />
          {/* sleepy face */}
          <path d="M38 36 Q42 32 46 36" fill="none" stroke="#3c4a63" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M52 36 Q56 32 60 36" fill="none" stroke="#3c4a63" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="34" cy="40" rx="3" ry="2" fill={PINK} opacity="0.7" />
          <ellipse cx="64" cy="40" rx="3" ry="2" fill={PINK} opacity="0.7" />
          {/* tiny raindrop charm */}
          <path d="M48 6 q3 5 0 7 q-3-2 0-7 z" fill={CREAM} stroke={CREAM_D} strokeWidth="1" />
        </svg>
      )
    },
  },

  // ── Tea-party toadstool stool (cute small seat) ────────────────────────
  {
    kind: 'mushroom-stool-b',
    label: 'Mushroom stool',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 62,
    h: 66,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 62 66">
          {/* creamy stalk */}
          <path d="M20 34 Q20 60 31 62 Q42 60 42 34 Z" fill={CREAM} stroke={CREAM_D} strokeWidth="2.5" />
          {/* tiny door + window on the stalk */}
          <path d="M27 50 Q27 44 31 44 Q35 44 35 50 L35 58 L27 58 Z" fill={WOOD} stroke={WOOD_D} strokeWidth="1.4" />
          <circle cx="33" cy="50" r="0.9" fill={GOLD} />
          {/* rounded cap seat */}
          <path d="M4 36 Q4 14 31 14 Q58 14 58 36 Q44 30 31 30 Q18 30 4 36 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* cap dimple */}
          <ellipse cx="31" cy="20" rx="14" ry="4" fill="#ffffff" opacity="0.2" />
          {/* white polka spots */}
          <circle cx="18" cy="24" r="3.5" fill="#fff" />
          <circle cx="40" cy="22" r="4.5" fill="#fff" />
          <circle cx="31" cy="28" r="2.6" fill="#fff" />
        </svg>
      )
    },
  },

  // ── Royal throne (fairy-tale flourish) ─────────────────────────────────
  {
    kind: 'throne-b',
    label: 'Little throne',
    category: 'seating',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 72,
    h: 100,
    render: (p) => {
      const d = sh(p.color)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 100">
          {/* gilded legs */}
          <rect x="16" y="78" width="9" height="18" rx="3" fill={GOLD_D} />
          <rect x="47" y="78" width="9" height="18" rx="3" fill={GOLD_D} />
          {/* tall crown-topped back */}
          <path d="M14 60 L14 26 Q14 18 22 18 L50 18 Q58 18 58 26 L58 60 Z" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* crown finials on top */}
          <path d="M14 22 L14 10 L20 18 L26 8 L32 18 L36 8 L40 18 L46 8 L52 18 L58 10 L58 22 Z" fill={GOLD} stroke={GOLD_D} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="26" cy="9" r="2" fill={PINK} />
          <circle cx="36" cy="8" r="2.2" fill="#d6604d" />
          <circle cx="46" cy="9" r="2" fill="#5aa6c4" />
          {/* arms */}
          <rect x="8" y="52" width="12" height="30" rx="6" fill={p.color} stroke={d} strokeWidth="2.5" />
          <rect x="52" y="52" width="12" height="30" rx="6" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* plush seat */}
          <rect x="16" y="60" width="40" height="22" rx="8" fill={p.color} stroke={d} strokeWidth="2.5" />
          {/* diamond tuft + heart medallion */}
          <path d="M28 30 l4 5 -4 5 -4-5 z M44 30 l4 5 -4 5 -4-5 z" fill={d} opacity="0.3" />
          <path d="M36 44 c-2.5-4-9-2.5-9 2.5 c0 3.4 6 6.6 9 9 c3-2.4 9-5.6 9-9 c0-5-6.5-6.5-9-2.5 z" fill={GOLD} stroke={GOLD_D} strokeWidth="1.4" />
        </svg>
      )
    },
  },
]
