import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * tables — Bluey-inspired flat-vector tables for the dollhouse decorator.
 * One flat fill per shape (props.color is the recolorable MAIN body / wood),
 * a darker shade of that fill for gentle outlines + depth, and fixed accents
 * for the charming little extras. Floor pieces are drawn bottom-anchored so
 * they "sit" on the floor; the one wall piece hangs.
 */

/** Darken a #rrggbb hex by a factor (0..1) — used for outlines & a 2nd shade. */
function shade(hex: string, f: number): string {
  const h = hex.replace('#', '')
  const n =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h
  const r = Math.round(parseInt(n.slice(0, 2), 16) * (1 - f))
  const g = Math.round(parseInt(n.slice(2, 4), 16) * (1 - f))
  const b = Math.round(parseInt(n.slice(4, 6), 16) * (1 - f))
  const to = (v: number) => v.toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

export const TABLES: RoomStickerDef[] = [
  // ── Coffee table ──────────────────────────────────────────────────────────
  {
    kind: 'table-coffee',
    label: 'Coffee Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 130,
    h: 78,
    render: (p) => {
      const o = shade(p.color, 0.28)
      const d = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 78">
          {/* legs */}
          <rect x="20" y="42" width="11" height="32" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="99" y="42" width="11" height="32" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* apron */}
          <rect x="14" y="40" width="102" height="14" rx="5" fill={d} stroke={o} strokeWidth="2.5" />
          {/* top */}
          <rect x="6" y="28" width="118" height="18" rx="9" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* lower shelf */}
          <rect x="22" y="56" width="86" height="8" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* a tiny book + cup on top */}
          <rect x="22" y="20" width="22" height="9" rx="2" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="2" />
          <rect x="92" y="18" width="13" height="11" rx="3" fill="#fff3e0" stroke="#c9b79c" strokeWidth="2" />
          <path d="M105 21 q6 2 0 6" fill="none" stroke="#c9b79c" strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── Round dining table ────────────────────────────────────────────────────
  {
    kind: 'table-dining-round',
    label: 'Round Dining Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 120,
    h: 96,
    render: (p) => {
      const o = shade(p.color, 0.28)
      const d = shade(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 96">
          {/* central pedestal */}
          <rect x="52" y="40" width="16" height="38" rx="6" fill={d} stroke={o} strokeWidth="2.5" />
          {/* splayed base feet */}
          <path d="M40 86 q20 -14 40 0" fill="none" stroke={o} strokeWidth="3" strokeLinecap="round" />
          <rect x="30" y="78" width="22" height="11" rx="5" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="68" y="78" width="22" height="11" rx="5" fill={d} stroke={o} strokeWidth="2.5" />
          {/* round top */}
          <ellipse cx="60" cy="32" rx="54" ry="22" fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx="60" cy="29" rx="44" ry="15" fill={shade(p.color, -0.08)} opacity="0.5" />
          {/* a sweet little flower vase in the middle */}
          <rect x="54" y="14" width="12" height="14" rx="3" fill="#4fb0a5" stroke={shade('#4fb0a5', 0.3)} strokeWidth="2" />
          <circle cx="56" cy="11" r="4" fill="#e8806b" />
          <circle cx="64" cy="9" r="4" fill="#f0b429" />
          <circle cx="60" cy="13" r="4" fill="#e7a6c4" />
        </svg>
      )
    },
  },

  // ── Side table ────────────────────────────────────────────────────────────
  {
    kind: 'table-side',
    label: 'Side Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 64,
    h: 84,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 64 84">
          {/* legs */}
          <rect x="12" y="30" width="8" height="50" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="44" y="30" width="8" height="50" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* small lower shelf */}
          <rect x="14" y="58" width="36" height="7" rx="3" fill={d} stroke={o} strokeWidth="2.5" />
          {/* top */}
          <rect x="4" y="22" width="56" height="13" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* little potted plant on top */}
          <rect x="24" y="10" width="16" height="11" rx="3" fill="#e8806b" stroke={shade('#e8806b', 0.3)} strokeWidth="2" />
          <path d="M32 11 q-7 -10 -1 -9 M32 11 q7 -9 1 -8 M32 12 V4" fill="none" stroke="#86c06a" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    },
  },

  // ── Desk ──────────────────────────────────────────────────────────────────
  {
    kind: 'table-desk',
    label: 'Desk',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 140,
    h: 86,
    render: (p) => {
      const o = shade(p.color, 0.28)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 86">
          {/* left legs */}
          <rect x="14" y="34" width="10" height="48" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* drawer pedestal (right) */}
          <rect x="94" y="34" width="40" height="48" rx="6" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="100" y="42" width="28" height="13" rx="3" fill={p.color} stroke={o} strokeWidth="2" />
          <rect x="100" y="60" width="28" height="13" rx="3" fill={p.color} stroke={o} strokeWidth="2" />
          <circle cx="114" cy="48.5" r="2.5" fill={o} />
          <circle cx="114" cy="66.5" r="2.5" fill={o} />
          {/* top */}
          <rect x="6" y="24" width="128" height="14" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* a cute desk lamp + pencil cup */}
          <rect x="22" y="14" width="11" height="11" rx="3" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.3)} strokeWidth="2" />
          <line x1="27" y1="12" x2="22" y2="20" stroke="#f0b429" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="33" y1="11" x2="27" y2="12" stroke="#f0b429" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="34" cy="10" r="3" fill="#f5d76e" />
        </svg>
      )
    },
  },

  // ── Nightstand ────────────────────────────────────────────────────────────
  {
    kind: 'table-nightstand',
    label: 'Nightstand',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 66,
    h: 78,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 66 78">
          {/* short legs */}
          <rect x="12" y="64" width="9" height="12" rx="3" fill={o} />
          <rect x="45" y="64" width="9" height="12" rx="3" fill={o} />
          {/* body with two drawers */}
          <rect x="8" y="20" width="50" height="48" rx="8" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="14" y="28" width="38" height="15" rx="4" fill={d} stroke={o} strokeWidth="2" />
          <rect x="14" y="47" width="38" height="15" rx="4" fill={d} stroke={o} strokeWidth="2" />
          <circle cx="33" cy="35.5" r="3" fill="#fff3e0" stroke={o} strokeWidth="1.5" />
          <circle cx="33" cy="54.5" r="3" fill="#fff3e0" stroke={o} strokeWidth="1.5" />
          {/* a tiny alarm clock */}
          <rect x="24" y="8" width="18" height="13" rx="4" fill="#e8806b" stroke={shade('#e8806b', 0.3)} strokeWidth="2" />
          <circle cx="28" cy="6" r="2.5" fill={shade('#e8806b', 0.3)} />
          <circle cx="38" cy="6" r="2.5" fill={shade('#e8806b', 0.3)} />
          <circle cx="33" cy="14.5" r="3.5" fill="#fff3e0" />
        </svg>
      )
    },
  },

  // ── Kids activity table ───────────────────────────────────────────────────
  {
    kind: 'table-kids',
    label: 'Activity Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 104,
    h: 72,
    render: (p) => {
      const o = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 72">
          {/* chunky splayed legs */}
          <rect x="14" y="34" width="12" height="36" rx="6" fill={o} transform="rotate(-8 20 52)" />
          <rect x="78" y="34" width="12" height="36" rx="6" fill={o} transform="rotate(8 84 52)" />
          {/* rounded chunky top */}
          <rect x="6" y="22" width="92" height="22" rx="11" fill={p.color} stroke={o} strokeWidth="3" />
          {/* primary-color building blocks on top */}
          <rect x="22" y="8" width="14" height="14" rx="3" fill="#d6604d" stroke={shade('#d6604d', 0.3)} strokeWidth="2" />
          <rect x="44" y="8" width="14" height="14" rx="3" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.3)} strokeWidth="2" />
          <polygon points="71,8 79,22 63,22" fill="#86c06a" stroke={shade('#86c06a', 0.3)} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
    },
  },

  // ── Console table ─────────────────────────────────────────────────────────
  {
    kind: 'table-console',
    label: 'Console Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 134,
    h: 84,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 134 84">
          {/* tall slim legs */}
          <rect x="16" y="30" width="9" height="50" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="109" y="30" width="9" height="50" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* lower stretcher shelf */}
          <rect x="18" y="60" width="98" height="8" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* slim top */}
          <rect x="8" y="22" width="118" height="12" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* a lamp + framed photo decor */}
          <rect x="28" y="6" width="14" height="16" rx="3" fill="#f5d76e" stroke={shade('#f5d76e', 0.3)} strokeWidth="2" />
          <rect x="33" y="2" width="4" height="6" rx="2" fill={shade('#f5d76e', 0.3)} />
          <rect x="92" y="8" width="18" height="14" rx="2" fill="#4fb0a5" stroke={shade('#4fb0a5', 0.3)} strokeWidth="2" />
          <circle cx="101" cy="15" r="3.5" fill="#fff3e0" />
        </svg>
      )
    },
  },

  // ── Vanity with mirror ────────────────────────────────────────────────────
  {
    kind: 'table-vanity',
    label: 'Vanity & Mirror',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 96,
    h: 132,
    render: (p) => {
      const o = shade(p.color, 0.28)
      const d = shade(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 132">
          {/* round mirror */}
          <circle cx="48" cy="34" r="28" fill={p.color} stroke={o} strokeWidth="3" />
          <circle cx="48" cy="34" r="20" fill="#dff0f5" stroke={shade('#dff0f5', 0.18)} strokeWidth="2" />
          <path d="M38 24 q8 -4 14 2" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          {/* legs */}
          <rect x="16" y="92" width="9" height="36" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="71" y="92" width="9" height="36" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* table body + center drawer */}
          <rect x="10" y="82" width="76" height="20" rx="7" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="36" y="87" width="24" height="10" rx="3" fill={d} stroke={o} strokeWidth="2" />
          <circle cx="48" cy="92" r="2.5" fill="#fff3e0" stroke={o} strokeWidth="1.5" />
          {/* little stool */}
          <rect x="38" y="112" width="20" height="9" rx="4" fill="#f0b429" stroke={shade('#f0b429', 0.3)} strokeWidth="2" />
          <rect x="40" y="120" width="5" height="9" rx="2" fill={shade('#f0b429', 0.3)} />
          <rect x="51" y="120" width="5" height="9" rx="2" fill={shade('#f0b429', 0.3)} />
        </svg>
      )
    },
  },

  // ── Picnic table ──────────────────────────────────────────────────────────
  {
    kind: 'table-picnic',
    label: 'Picnic Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 138,
    h: 80,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 138 80">
          {/* A-frame legs */}
          <path d="M28 32 L16 76 M28 32 L40 76" stroke={o} strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M110 32 L98 76 M110 32 L122 76" stroke={o} strokeWidth="8" strokeLinecap="round" fill="none" />
          {/* bench seats */}
          <rect x="6" y="56" width="50" height="9" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="82" y="56" width="50" height="9" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* plank top */}
          <rect x="10" y="28" width="118" height="16" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          <line x1="10" y1="36" x2="128" y2="36" stroke={o} strokeWidth="1.5" opacity="0.6" />
          {/* a cheerful watermelon slice */}
          <path d="M58 28 a14 14 0 0 1 22 0 Z" fill="#d6604d" stroke={shade('#d6604d', 0.3)} strokeWidth="2" />
          <path d="M61 28 a11 11 0 0 1 16 0 Z" fill="#e8806b" opacity="0" />
          <circle cx="65" cy="24" r="1.4" fill="#3a2a1a" />
          <circle cx="69" cy="22" r="1.4" fill="#3a2a1a" />
          <circle cx="73" cy="24" r="1.4" fill="#3a2a1a" />
        </svg>
      )
    },
  },

  // ── Tea trolley / bar cart ────────────────────────────────────────────────
  {
    kind: 'table-trolley',
    label: 'Tea Trolley',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 96,
    h: 96,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 96">
          {/* frame uprights */}
          <rect x="16" y="20" width="7" height="58" rx="3" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="73" y="20" width="7" height="58" rx="3" fill={d} stroke={o} strokeWidth="2.5" />
          {/* two shelves */}
          <rect x="10" y="20" width="76" height="11" rx="5" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="14" y="50" width="68" height="9" rx="4" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* wheels */}
          <circle cx="20" cy="82" r="8" fill={shade(p.color, 0.45)} stroke={o} strokeWidth="2.5" />
          <circle cx="76" cy="82" r="8" fill={shade(p.color, 0.45)} stroke={o} strokeWidth="2.5" />
          <circle cx="20" cy="82" r="2.5" fill="#fff3e0" />
          <circle cx="76" cy="82" r="2.5" fill="#fff3e0" />
          {/* teapot + cup on top shelf */}
          <ellipse cx="36" cy="13" rx="11" ry="8" fill="#e8806b" stroke={shade('#e8806b', 0.3)} strokeWidth="2" />
          <path d="M47 12 q7 -1 4 5" fill="none" stroke={shade('#e8806b', 0.3)} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="33" y="3" width="6" height="4" rx="2" fill={shade('#e8806b', 0.3)} />
          <rect x="58" y="9" width="11" height="8" rx="3" fill="#fff3e0" stroke="#c9b79c" strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── Bedside round drum table ─────────────────────────────────────────────
  {
    kind: 'table-drum',
    label: 'Drum Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 70,
    h: 80,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 70 80">
          {/* drum body */}
          <rect x="14" y="30" width="42" height="44" rx="14" fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx="35" cy="30" rx="21" ry="8" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="2.5" />
          {/* drawer line + knob */}
          <line x1="18" y1="50" x2="52" y2="50" stroke={o} strokeWidth="2" opacity="0.7" />
          <circle cx="35" cy="44" r="3" fill="#fff3e0" stroke={o} strokeWidth="1.5" />
          {/* gentle base shading */}
          <ellipse cx="35" cy="74" rx="21" ry="5" fill={d} opacity="0.5" />
          {/* a stacked-books accent */}
          <rect x="22" y="16" width="26" height="7" rx="2" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="1.8" />
          <rect x="25" y="9" width="22" height="7" rx="2" fill="#f5d76e" stroke={shade('#f5d76e', 0.3)} strokeWidth="1.8" />
        </svg>
      )
    },
  },

  // ── Folding card / craft table ────────────────────────────────────────────
  {
    kind: 'table-folding',
    label: 'Folding Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 120,
    h: 78,
    render: (p) => {
      const o = shade(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 78">
          {/* X-folding legs */}
          <line x1="24" y1="34" x2="48" y2="74" stroke={o} strokeWidth="7" strokeLinecap="round" />
          <line x1="48" y1="34" x2="24" y2="74" stroke={o} strokeWidth="7" strokeLinecap="round" />
          <line x1="72" y1="34" x2="96" y2="74" stroke={o} strokeWidth="7" strokeLinecap="round" />
          <line x1="96" y1="34" x2="72" y2="74" stroke={o} strokeWidth="7" strokeLinecap="round" />
          {/* tabletop */}
          <rect x="8" y="24" width="104" height="14" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* a friendly little board game */}
          <rect x="44" y="12" width="20" height="12" rx="2" fill="#fff3e0" stroke="#c9b79c" strokeWidth="2" />
          <rect x="47" y="15" width="3" height="3" fill="#d6604d" />
          <rect x="53" y="15" width="3" height="3" fill="#86c06a" />
          <rect x="59" y="15" width="3" height="3" fill="#f0b429" />
          <rect x="50" y="20" width="3" height="3" fill="#5aa6c4" />
          <rect x="56" y="20" width="3" height="3" fill="#e7a6c4" />
        </svg>
      )
    },
  },

  // ── Workbench ─────────────────────────────────────────────────────────────
  {
    kind: 'table-workbench',
    label: 'Workbench',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 132,
    h: 84,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 84">
          {/* sturdy legs */}
          <rect x="16" y="34" width="13" height="46" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="103" y="34" width="13" height="46" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* lower tool shelf */}
          <rect x="20" y="60" width="92" height="10" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* thick top */}
          <rect x="6" y="22" width="120" height="16" rx="5" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* pegboard tools accent */}
          <rect x="40" y="6" width="9" height="16" rx="2" fill="#d6604d" stroke={shade('#d6604d', 0.3)} strokeWidth="2" />
          <path d="M70 22 V8 q0 -4 5 -4 t5 4" fill="none" stroke="#5aa6c4" strokeWidth="4" strokeLinecap="round" />
          <rect x="92" y="14" width="16" height="8" rx="2" fill="#f0b429" stroke={shade('#f0b429', 0.3)} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── Nesting tables ────────────────────────────────────────────────────────
  {
    kind: 'table-nesting',
    label: 'Nesting Tables',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 116,
    h: 76,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      const lite = shade(p.color, -0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 76">
          {/* back (taller) table */}
          <rect x="18" y="34" width="7" height="34" rx="3" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="58" y="34" width="7" height="34" rx="3" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="10" y="26" width="62" height="11" rx="5" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* front (shorter) table */}
          <rect x="62" y="48" width="7" height="24" rx="3" fill={shade(lite, 0.18)} stroke={o} strokeWidth="2.5" />
          <rect x="98" y="48" width="7" height="24" rx="3" fill={shade(lite, 0.18)} stroke={o} strokeWidth="2.5" />
          <rect x="56" y="40" width="54" height="11" rx="5" fill={lite} stroke={o} strokeWidth="2.5" />
          {/* tiny mug on the tall one */}
          <rect x="34" y="16" width="12" height="11" rx="3" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.3)} strokeWidth="2" />
          <path d="M46 19 q5 2 0 5" fill="none" stroke={shade('#5aa6c4', 0.3)} strokeWidth="2" />
        </svg>
      )
    },
  },

  // ── Round bistro table ────────────────────────────────────────────────────
  {
    kind: 'table-bistro',
    label: 'Bistro Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 78,
    h: 100,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 78 100">
          {/* slim pedestal */}
          <rect x="34" y="36" width="10" height="50" rx="5" fill={d} stroke={o} strokeWidth="2.5" />
          {/* round disc base */}
          <ellipse cx="39" cy="90" rx="22" ry="7" fill={d} stroke={o} strokeWidth="2.5" />
          {/* small round top */}
          <ellipse cx="39" cy="30" rx="34" ry="13" fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx="39" cy="27" rx="26" ry="8" fill={shade(p.color, -0.08)} opacity="0.5" />
          {/* a coffee + croissant */}
          <ellipse cx="28" cy="24" rx="6" ry="3.5" fill="#fff3e0" stroke="#c9b79c" strokeWidth="1.8" />
          <path d="M48 22 q6 -4 11 0 q-3 4 -11 0 Z" fill="#f0b429" stroke={shade('#f0b429', 0.3)} strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      )
    },
  },

  // ── Changing table ────────────────────────────────────────────────────────
  {
    kind: 'table-changing',
    label: 'Changing Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 110,
    h: 100,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 100">
          {/* legs */}
          <rect x="14" y="78" width="10" height="18" rx="4" fill={o} />
          <rect x="86" y="78" width="10" height="18" rx="4" fill={o} />
          {/* lower open shelf with baskets */}
          <rect x="12" y="60" width="86" height="22" rx="6" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="20" y="64" width="30" height="15" rx="4" fill="#f0b429" stroke={shade('#f0b429', 0.3)} strokeWidth="2" />
          <rect x="58" y="64" width="30" height="15" rx="4" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.3)} strokeWidth="2" />
          {/* padded top with raised side rails */}
          <rect x="8" y="30" width="94" height="22" rx="9" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="8" y="22" width="12" height="20" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="90" y="22" width="12" height="20" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* a cozy little cushion + heart */}
          <rect x="42" y="34" width="26" height="14" rx="6" fill="#fff3e0" stroke="#e6cfae" strokeWidth="2" />
          <path d="M55 46 q-6 -5 -6 -9 a3.5 3.5 0 0 1 6 -1 a3.5 3.5 0 0 1 6 1 q0 4 -6 9 Z" fill="#e8806b" />
        </svg>
      )
    },
  },

  // ── Floating wall shelf-table ─────────────────────────────────────────────
  {
    kind: 'table-wall-shelf',
    label: 'Wall Shelf',
    category: 'tables',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 96,
    h: 64,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 96 64">
          {/* bracket supports (hang from wall) */}
          <path d="M20 8 L20 22 L8 8 Z" fill={d} stroke={o} strokeWidth="2" strokeLinejoin="round" />
          <path d="M76 8 L76 22 L88 8 Z" fill={d} stroke={o} strokeWidth="2" strokeLinejoin="round" />
          {/* the shelf plank */}
          <rect x="4" y="6" width="88" height="12" rx="5" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* little items resting on it */}
          <rect x="16" y="-6" width="13" height="12" rx="3" fill="#4fb0a5" stroke={shade('#4fb0a5', 0.3)} strokeWidth="2" />
          <path d="M22 -6 q-6 -9 -1 -8 M22 -6 q6 -8 1 -7 M22 -5 V-12" fill="none" stroke="#86c06a" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="48" cy="0" r="6" fill="#e8806b" stroke={shade('#e8806b', 0.3)} strokeWidth="2" />
          <rect x="62" y="-8" width="18" height="14" rx="2" fill="#f5d76e" stroke={shade('#f5d76e', 0.3)} strokeWidth="2" />
          <line x1="62" y1="-1" x2="80" y2="-1" stroke={shade('#f5d76e', 0.3)} strokeWidth="1.5" />
        </svg>
      )
    },
  },
]
