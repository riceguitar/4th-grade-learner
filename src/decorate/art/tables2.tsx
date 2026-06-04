import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * tables2 — a SECOND set of Bluey-inspired flat-vector tables, leaning extra
 * cozy + sweet for a dollhouse (tea sets, craft nooks, fairy-tale stumps, snug
 * little nesting tables). Same kit rules: props.color is the recolorable MAIN
 * body / wood, a darker shade of that fill makes the gentle outlines + depth,
 * and fixed accents carry the charming extras. Floor pieces are bottom-anchored
 * so they "sit"; the one wall piece hangs. Every `kind` ends with '-b' to stay
 * globally unique against the first set.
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
  const to = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

export const TABLES2: RoomStickerDef[] = [
  // ── Tea table set (low table + two pouffe stools + teapot) ────────────────
  {
    kind: 'table-tea-set-b',
    label: 'Tea Table Set',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 138,
    h: 86,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 138 86">
          {/* two little round pouffe stools */}
          <ellipse cx="22" cy="74" rx="16" ry="9" fill={d} stroke={o} strokeWidth="2.5" />
          <ellipse cx="22" cy="70" rx="16" ry="8" fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx="116" cy="74" rx="16" ry="9" fill={d} stroke={o} strokeWidth="2.5" />
          <ellipse cx="116" cy="70" rx="16" ry="8" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* low table legs */}
          <rect x="50" y="46" width="9" height="30" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="79" y="46" width="9" height="30" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* round low top */}
          <ellipse cx="69" cy="40" rx="40" ry="15" fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx="69" cy="37" rx="31" ry="10" fill={shade(p.color, -0.08)} opacity="0.5" />
          {/* teapot + two cups */}
          <ellipse cx="60" cy="26" rx="11" ry="8" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.3)} strokeWidth="2" />
          <path d="M71 25 q7 -1 4 5" fill="none" stroke={shade('#5aa6c4', 0.3)} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="57" y="16" width="6" height="4" rx="2" fill={shade('#5aa6c4', 0.3)} />
          <rect x="82" y="22" width="9" height="7" rx="3" fill="#fff3e0" stroke="#c9b79c" strokeWidth="1.8" />
          <rect x="48" y="33" width="9" height="6" rx="3" fill="#fff3e0" stroke="#c9b79c" strokeWidth="1.8" />
        </svg>
      )
    },
  },

  // ── Art / craft table (tilted board + paint pots) ─────────────────────────
  {
    kind: 'table-craft-b',
    label: 'Craft Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 132,
    h: 92,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 92">
          {/* legs */}
          <rect x="18" y="42" width="11" height="44" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="103" y="42" width="11" height="44" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* paper-roll bin under one side */}
          <rect x="34" y="62" width="64" height="18" rx="6" fill={d} stroke={o} strokeWidth="2.5" />
          <circle cx="50" cy="71" r="6" fill="#f5d76e" stroke={shade('#f5d76e', 0.3)} strokeWidth="2" />
          <circle cx="82" cy="71" r="6" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="2" />
          {/* broad top */}
          <rect x="8" y="32" width="116" height="14" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* a sheet of paper with a happy painting */}
          <rect x="24" y="12" width="34" height="22" rx="3" fill="#fff3e0" stroke="#e6cfae" strokeWidth="2" />
          <path d="M30 30 q11 -16 22 0" fill="none" stroke="#86c06a" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="48" cy="18" r="3.5" fill="#f0b429" />
          {/* paint pots + brush */}
          <rect x="70" y="20" width="9" height="14" rx="2" fill="#d6604d" stroke={shade('#d6604d', 0.3)} strokeWidth="2" />
          <rect x="84" y="20" width="9" height="14" rx="2" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.3)} strokeWidth="2" />
          <line x1="102" y1="32" x2="110" y2="14" stroke="#a9744f" strokeWidth="3" strokeLinecap="round" />
          <circle cx="110" cy="13" r="3.5" fill="#b99fd6" />
        </svg>
      )
    },
  },

  // ── Round bistro (cafe pedestal) ──────────────────────────────────────────
  {
    kind: 'table-bistro-round-b',
    label: 'Cafe Bistro',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 80,
    h: 104,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 80 104">
          {/* curvy pedestal */}
          <path d="M40 38 q-6 26 0 50 q6 -24 0 -50 Z" fill={d} stroke={o} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="35" y="40" width="10" height="46" rx="5" fill={d} stroke={o} strokeWidth="2.5" />
          {/* round disc base + little feet */}
          <ellipse cx="40" cy="92" rx="24" ry="8" fill={d} stroke={o} strokeWidth="2.5" />
          <circle cx="22" cy="94" r="4" fill={o} />
          <circle cx="58" cy="94" r="4" fill={o} />
          {/* small round top */}
          <ellipse cx="40" cy="32" rx="35" ry="13" fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx="40" cy="29" rx="27" ry="8" fill={shade(p.color, -0.08)} opacity="0.5" />
          {/* hot cocoa + a heart cookie */}
          <ellipse cx="30" cy="24" rx="7" ry="4" fill="#fff3e0" stroke="#c9b79c" strokeWidth="1.8" />
          <circle cx="30" cy="23" r="2.5" fill="#c98a5e" />
          <path d="M55 25 q-4 -5 -4 -8 a2.6 2.6 0 0 1 4 -0.6 a2.6 2.6 0 0 1 4 0.6 q0 3 -4 8 Z" fill="#e8806b" />
        </svg>
      )
    },
  },

  // ── Drafting / drawing desk (angled top) ──────────────────────────────────
  {
    kind: 'table-drafting-b',
    label: 'Drafting Desk',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 126,
    h: 100,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 126 100">
          {/* back uprights + cross brace */}
          <rect x="22" y="30" width="10" height="62" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="94" y="30" width="10" height="62" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="26" y="64" width="74" height="8" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* angled drafting board */}
          <path d="M14 50 L104 24 L110 36 L20 62 Z" fill={p.color} stroke={o} strokeWidth="2.5" strokeLinejoin="round" />
          {/* lip rail at bottom of board */}
          <rect x="16" y="56" width="92" height="6" rx="3" fill={d} stroke={o} strokeWidth="2" transform="rotate(-16 62 59)" />
          {/* a sheet pinned with a drawn star */}
          <rect x="40" y="32" width="30" height="22" rx="2" fill="#fff3e0" stroke="#e6cfae" strokeWidth="2" transform="rotate(-16 55 43)" />
          <polygon points="55,36 57,42 63,42 58,46 60,52 55,48 50,52 52,46 47,42 53,42" fill="#f0b429" transform="rotate(-16 55 43)" />
          {/* pencil in the rail */}
          <line x1="80" y1="50" x2="92" y2="46" stroke="#f5d76e" strokeWidth="3" strokeLinecap="round" />
          <circle cx="92" cy="46" r="2.5" fill="#3a2a1a" />
        </svg>
      )
    },
  },

  // ── Nesting tables (cute stacked trio) ────────────────────────────────────
  {
    kind: 'table-nesting-trio-b',
    label: 'Nesting Trio',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 130,
    h: 82,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      const mid = shade(p.color, -0.1)
      const lite = shade(p.color, -0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 82">
          {/* tall back table */}
          <rect x="14" y="34" width="6" height="40" rx="3" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="50" y="34" width="6" height="40" rx="3" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="8" y="26" width="54" height="10" rx="5" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* middle table */}
          <rect x="54" y="46" width="6" height="28" rx="3" fill={shade(mid, 0.18)} stroke={o} strokeWidth="2.5" />
          <rect x="88" y="46" width="6" height="28" rx="3" fill={shade(mid, 0.18)} stroke={o} strokeWidth="2.5" />
          <rect x="48" y="38" width="50" height="10" rx="5" fill={mid} stroke={o} strokeWidth="2.5" />
          {/* front (smallest) table */}
          <rect x="92" y="56" width="6" height="20" rx="3" fill={shade(lite, 0.18)} stroke={o} strokeWidth="2.5" />
          <rect x="118" y="56" width="6" height="20" rx="3" fill={shade(lite, 0.18)} stroke={o} strokeWidth="2.5" />
          <rect x="86" y="48" width="42" height="10" rx="5" fill={lite} stroke={o} strokeWidth="2.5" />
          {/* a small candle on the tall one */}
          <rect x="28" y="14" width="12" height="12" rx="3" fill="#f5d76e" stroke={shade('#f5d76e', 0.3)} strokeWidth="2" />
          <path d="M34 14 q-3 -4 0 -6 q3 4 0 6 Z" fill="#e8806b" />
        </svg>
      )
    },
  },

  // ── Dressing table (oval mirror + stool + perfume) ────────────────────────
  {
    kind: 'table-dressing-b',
    label: 'Dressing Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 100,
    h: 138,
    render: (p) => {
      const o = shade(p.color, 0.28)
      const d = shade(p.color, 0.12)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 100 138">
          {/* oval mirror on a slim stand */}
          <rect x="47" y="60" width="6" height="28" rx="3" fill={d} stroke={o} strokeWidth="2" />
          <ellipse cx="50" cy="36" rx="26" ry="32" fill={p.color} stroke={o} strokeWidth="3" />
          <ellipse cx="50" cy="36" rx="18" ry="24" fill="#dff0f5" stroke={shade('#dff0f5', 0.18)} strokeWidth="2" />
          <path d="M40 24 q8 -5 15 2" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          {/* little bulbs around the mirror */}
          <circle cx="26" cy="20" r="3" fill="#f5d76e" />
          <circle cx="74" cy="20" r="3" fill="#f5d76e" />
          <circle cx="22" cy="52" r="3" fill="#f5d76e" />
          <circle cx="78" cy="52" r="3" fill="#f5d76e" />
          {/* legs */}
          <rect x="16" y="98" width="9" height="34" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="75" y="98" width="9" height="34" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* table body + drawers */}
          <rect x="10" y="86" width="80" height="22" rx="7" fill={p.color} stroke={o} strokeWidth="2.5" />
          <rect x="16" y="91" width="28" height="12" rx="3" fill={d} stroke={o} strokeWidth="2" />
          <rect x="56" y="91" width="28" height="12" rx="3" fill={d} stroke={o} strokeWidth="2" />
          <circle cx="30" cy="97" r="2.5" fill="#fff3e0" stroke={o} strokeWidth="1.2" />
          <circle cx="70" cy="97" r="2.5" fill="#fff3e0" stroke={o} strokeWidth="1.2" />
          {/* round stool */}
          <ellipse cx="50" cy="118" rx="15" ry="7" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="2.5" />
          <rect x="40" y="124" width="5" height="9" rx="2" fill={shade('#e7a6c4', 0.3)} />
          <rect x="55" y="124" width="5" height="9" rx="2" fill={shade('#e7a6c4', 0.3)} />
          {/* perfume bottle on top */}
          <rect x="44" y="78" width="9" height="9" rx="2" fill="#4fb0a5" stroke={shade('#4fb0a5', 0.3)} strokeWidth="1.8" />
          <rect x="47" y="73" width="3" height="5" rx="1" fill={shade('#4fb0a5', 0.3)} />
        </svg>
      )
    },
  },

  // ── Kitchen island table (with stools + fruit bowl) ───────────────────────
  {
    kind: 'table-kitchen-island-b',
    label: 'Kitchen Island',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 148,
    h: 96,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 148 96">
          {/* island block body */}
          <rect x="18" y="40" width="92" height="46" rx="8" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* cabinet doors */}
          <rect x="26" y="48" width="36" height="32" rx="5" fill={d} stroke={o} strokeWidth="2" />
          <rect x="66" y="48" width="36" height="32" rx="5" fill={d} stroke={o} strokeWidth="2" />
          <circle cx="58" cy="64" r="2.6" fill="#fff3e0" stroke={o} strokeWidth="1.2" />
          <circle cx="70" cy="64" r="2.6" fill="#fff3e0" stroke={o} strokeWidth="1.2" />
          {/* overhang worktop */}
          <rect x="10" y="32" width="108" height="11" rx="5" fill={shade(p.color, -0.12)} stroke={o} strokeWidth="2.5" />
          {/* two breakfast stools tucked at the overhang */}
          <ellipse cx="124" cy="50" rx="11" ry="5" fill="#f0b429" stroke={shade('#f0b429', 0.3)} strokeWidth="2.5" />
          <rect x="122" y="54" width="5" height="30" rx="2" fill={shade('#f0b429', 0.3)} />
          <ellipse cx="124" cy="84" rx="11" ry="4" fill={shade('#f0b429', 0.3)} />
          {/* fruit bowl on top */}
          <path d="M44 32 q12 10 24 0 Z" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="50" cy="28" r="5" fill="#d6604d" />
          <circle cx="60" cy="27" r="5" fill="#86c06a" />
          <circle cx="55" cy="24" r="4.5" fill="#f0b429" />
        </svg>
      )
    },
  },

  // ── Foosball-ish kids game table ──────────────────────────────────────────
  {
    kind: 'table-foosball-b',
    label: 'Foosball Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 132,
    h: 84,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 84">
          {/* legs */}
          <rect x="18" y="48" width="12" height="34" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="102" y="48" width="12" height="34" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* table cabinet */}
          <rect x="12" y="26" width="108" height="28" rx="8" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* green pitch */}
          <rect x="22" y="32" width="88" height="16" rx="4" fill="#86c06a" stroke={shade('#86c06a', 0.3)} strokeWidth="2" />
          <line x1="66" y1="32" x2="66" y2="48" stroke="#fff3e0" strokeWidth="2" />
          <circle cx="66" cy="40" r="4" fill="none" stroke="#fff3e0" strokeWidth="2" />
          {/* player rods + little figures */}
          <line x1="38" y1="22" x2="38" y2="58" stroke={shade('#cfd6da', 0.05)} strokeWidth="3" strokeLinecap="round" />
          <line x1="94" y1="22" x2="94" y2="58" stroke={shade('#cfd6da', 0.05)} strokeWidth="3" strokeLinecap="round" />
          <rect x="34" y="36" width="8" height="9" rx="2" fill="#5aa6c4" />
          <rect x="90" y="36" width="8" height="9" rx="2" fill="#f0b429" />
          {/* handle knobs on the sides */}
          <circle cx="38" cy="18" r="4" fill="#7a9bd6" stroke={shade('#7a9bd6', 0.3)} strokeWidth="1.5" />
          <circle cx="94" cy="18" r="4" fill="#7a9bd6" stroke={shade('#7a9bd6', 0.3)} strokeWidth="1.5" />
        </svg>
      )
    },
  },

  // ── Tree-stump side table (fairy-tale) ────────────────────────────────────
  {
    kind: 'table-stump-b',
    label: 'Stump Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 72,
    h: 84,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 72 84">
          {/* bark trunk */}
          <rect x="16" y="28" width="40" height="50" rx="12" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* bark texture lines */}
          <path d="M24 36 q3 18 -1 38 M36 34 q2 20 0 42 M48 36 q-3 18 1 38" fill="none" stroke={d} strokeWidth="2" opacity="0.7" />
          {/* sawn top with growth rings */}
          <ellipse cx="36" cy="28" rx="22" ry="9" fill={shade(p.color, -0.12)} stroke={o} strokeWidth="2.5" />
          <ellipse cx="36" cy="28" rx="14" ry="5.5" fill="none" stroke={d} strokeWidth="1.6" opacity="0.7" />
          <ellipse cx="36" cy="28" rx="7" ry="3" fill="none" stroke={d} strokeWidth="1.6" opacity="0.7" />
          {/* a sweet toadstool sitting on top */}
          <path d="M40 24 a8 6 0 0 1 16 0 Z" fill="#d6604d" stroke={shade('#d6604d', 0.3)} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="46" cy="20" r="1.6" fill="#fff3e0" />
          <circle cx="52" cy="21" r="1.4" fill="#fff3e0" />
          <rect x="46" y="24" width="4" height="6" rx="2" fill="#fff3e0" stroke="#e6cfae" strokeWidth="1.2" />
        </svg>
      )
    },
  },

  // ── Ottoman / pouffe table (tufted, with tray) ────────────────────────────
  {
    kind: 'table-ottoman-b',
    label: 'Ottoman Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#a9744f',
    w: 104,
    h: 72,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 72">
          {/* little splayed feet */}
          <rect x="20" y="58" width="8" height="11" rx="3" fill={o} transform="rotate(-10 24 63)" />
          <rect x="76" y="58" width="8" height="11" rx="3" fill={o} transform="rotate(10 80 63)" />
          {/* plump tufted body */}
          <rect x="10" y="28" width="84" height="34" rx="16" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* tuft buttons */}
          <circle cx="30" cy="42" r="2.4" fill={d} />
          <circle cx="52" cy="42" r="2.4" fill={d} />
          <circle cx="74" cy="42" r="2.4" fill={d} />
          <circle cx="41" cy="52" r="2.4" fill={d} />
          <circle cx="63" cy="52" r="2.4" fill={d} />
          {/* a serving tray with snacks resting on top */}
          <rect x="30" y="18" width="44" height="11" rx="4" fill="#fff3e0" stroke="#e6cfae" strokeWidth="2" />
          <circle cx="40" cy="16" r="4.5" fill="#e8806b" stroke={shade('#e8806b', 0.3)} strokeWidth="1.6" />
          <rect x="50" y="10" width="10" height="9" rx="3" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.3)} strokeWidth="1.6" />
          <path d="M60 12 q4 1 2 4" fill="none" stroke={shade('#5aa6c4', 0.3)} strokeWidth="1.6" />
        </svg>
      )
    },
  },

  // ── Lego / brick build table (raised lip + studs) ─────────────────────────
  {
    kind: 'table-brick-b',
    label: 'Brick Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 116,
    h: 78,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 116 78">
          {/* chunky rounded legs */}
          <rect x="16" y="42" width="12" height="34" rx="6" fill={o} />
          <rect x="88" y="42" width="12" height="34" rx="6" fill={o} />
          {/* low storage bin between legs */}
          <rect x="30" y="58" width="56" height="16" rx="6" fill={d} stroke={o} strokeWidth="2.5" />
          {/* loose bricks peeking out */}
          <rect x="36" y="62" width="12" height="9" rx="2" fill="#d6604d" />
          <rect x="52" y="62" width="12" height="9" rx="2" fill="#5aa6c4" />
          <rect x="68" y="62" width="12" height="9" rx="2" fill="#86c06a" />
          {/* baseplate top with a raised lip */}
          <rect x="8" y="24" width="100" height="22" rx="8" fill={p.color} stroke={o} strokeWidth="3" />
          {/* rows of studs */}
          <circle cx="22" cy="22" r="3.5" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="1.4" />
          <circle cx="38" cy="22" r="3.5" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="1.4" />
          <circle cx="54" cy="22" r="3.5" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="1.4" />
          <circle cx="70" cy="22" r="3.5" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="1.4" />
          <circle cx="86" cy="22" r="3.5" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="1.4" />
          {/* a tiny built tower */}
          <rect x="46" y="6" width="11" height="9" rx="2" fill="#7a9bd6" stroke={shade('#7a9bd6', 0.3)} strokeWidth="1.6" />
          <rect x="48" y="-1" width="11" height="9" rx="2" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="1.6" />
        </svg>
      )
    },
  },

  // ── Breakfast bar (counter + two tall stools) ─────────────────────────────
  {
    kind: 'table-breakfast-bar-b',
    label: 'Breakfast Bar',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 142,
    h: 102,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 142 102">
          {/* counter back panel + bracket */}
          <rect x="14" y="34" width="14" height="58" rx="5" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="20" y="50" width="60" height="8" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* bar worktop */}
          <rect x="8" y="26" width="92" height="12" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* two tall round stools */}
          <ellipse cx="58" cy="48" rx="13" ry="6" fill="#e8806b" stroke={shade('#e8806b', 0.3)} strokeWidth="2.5" />
          <rect x="56" y="52" width="5" height="40" rx="2" fill={shade('#e8806b', 0.3)} />
          <ellipse cx="58" cy="92" rx="13" ry="5" fill={shade('#e8806b', 0.3)} />
          <ellipse cx="112" cy="56" rx="13" ry="6" fill="#86c06a" stroke={shade('#86c06a', 0.3)} strokeWidth="2.5" />
          <rect x="110" y="60" width="5" height="32" rx="2" fill={shade('#86c06a', 0.3)} />
          <ellipse cx="112" cy="92" rx="13" ry="5" fill={shade('#86c06a', 0.3)} />
          {/* a juice glass + bowl on the bar */}
          <rect x="30" y="14" width="9" height="13" rx="2" fill="#f0b429" stroke={shade('#f0b429', 0.3)} strokeWidth="1.8" opacity="0.95" />
          <ellipse cx="64" cy="24" rx="9" ry="4" fill="#fff3e0" stroke="#c9b79c" strokeWidth="1.8" />
          <circle cx="62" cy="22" r="2.3" fill="#d6604d" />
          <circle cx="67" cy="22" r="2.3" fill="#e7a6c4" />
        </svg>
      )
    },
  },

  // ── Cozy round storytime table (cushions tucked under) ────────────────────
  {
    kind: 'table-storytime-b',
    label: 'Storytime Table',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 124,
    h: 88,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 124 88">
          {/* floor cushions tucked around */}
          <rect x="10" y="60" width="26" height="20" rx="9" fill="#e7a6c4" stroke={shade('#e7a6c4', 0.3)} strokeWidth="2.5" />
          <rect x="88" y="60" width="26" height="20" rx="9" fill="#86c06a" stroke={shade('#86c06a', 0.3)} strokeWidth="2.5" />
          {/* central pedestal */}
          <rect x="54" y="44" width="16" height="34" rx="6" fill={d} stroke={o} strokeWidth="2.5" />
          <ellipse cx="62" cy="80" rx="20" ry="6" fill={d} stroke={o} strokeWidth="2.5" />
          {/* round top */}
          <ellipse cx="62" cy="38" rx="42" ry="15" fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx="62" cy="35" rx="33" ry="10" fill={shade(p.color, -0.08)} opacity="0.5" />
          {/* an open storybook + lamp glow */}
          <path d="M44 30 q9 -5 17 0 q8 -5 17 0 l0 8 q-9 -4 -17 0 q-8 -4 -17 0 Z" fill="#fff3e0" stroke="#e6cfae" strokeWidth="2" strokeLinejoin="round" />
          <line x1="61" y1="30" x2="61" y2="38" stroke="#e6cfae" strokeWidth="1.6" />
          {/* a tiny star sitting on the corner */}
          <polygon points="34,22 36,27 41,27 37,30 39,35 34,32 29,35 31,30 27,27 32,27" fill="#f0b429" />
        </svg>
      )
    },
  },

  // ── Toy kitchen play table (little stove + pot) ───────────────────────────
  {
    kind: 'table-play-kitchen-b',
    label: 'Play Kitchen',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 110,
    h: 104,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.14)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 110 104">
          {/* short feet */}
          <rect x="18" y="90" width="10" height="12" rx="3" fill={o} />
          <rect x="82" y="90" width="10" height="12" rx="3" fill={o} />
          {/* body */}
          <rect x="12" y="44" width="86" height="50" rx="10" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* oven door + window */}
          <rect x="22" y="58" width="40" height="30" rx="6" fill={d} stroke={o} strokeWidth="2" />
          <rect x="28" y="64" width="28" height="14" rx="4" fill="#fff3e0" stroke={o} strokeWidth="1.6" opacity="0.9" />
          <rect x="30" y="54" width="24" height="4" rx="2" fill={shade(p.color, -0.12)} />
          {/* side cupboard */}
          <rect x="68" y="58" width="22" height="30" rx="5" fill={d} stroke={o} strokeWidth="2" />
          <circle cx="73" cy="73" r="2.4" fill="#fff3e0" stroke={o} strokeWidth="1.2" />
          {/* cooktop with knobs */}
          <rect x="12" y="38" width="86" height="8" rx="4" fill={shade(p.color, -0.12)} stroke={o} strokeWidth="2.5" />
          <circle cx="44" cy="34" r="6" fill={d} stroke={o} strokeWidth="1.8" />
          <circle cx="44" cy="34" r="2.5" fill="#d6604d" />
          <circle cx="24" cy="50" r="2.6" fill="#f0b429" />
          <circle cx="86" cy="50" r="2.6" fill="#f0b429" />
          {/* a little pot on the stove */}
          <rect x="60" y="26" width="18" height="11" rx="3" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.3)} strokeWidth="2" />
          <rect x="64" y="22" width="10" height="3" rx="1.5" fill={shade('#5aa6c4', 0.3)} />
          <path d="M66 22 q-2 -6 1 -9 M71 22 q2 -6 -1 -9" fill="none" stroke="#dfe7ea" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        </svg>
      )
    },
  },

  // ── Lemonade stand table (front-of-shop, with sign) ───────────────────────
  {
    kind: 'table-lemonade-b',
    label: 'Lemonade Stand',
    category: 'tables',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 120,
    h: 120,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.15)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 120">
          {/* stand legs */}
          <rect x="20" y="56" width="11" height="56" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          <rect x="89" y="56" width="11" height="56" rx="4" fill={d} stroke={o} strokeWidth="2.5" />
          {/* front counter panel */}
          <rect x="18" y="66" width="84" height="36" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* sign board */}
          <rect x="26" y="74" width="68" height="22" rx="5" fill="#fff3e0" stroke="#e6cfae" strokeWidth="2" />
          <circle cx="42" cy="85" r="6" fill="#f5d76e" stroke={shade('#f5d76e', 0.35)} strokeWidth="1.6" />
          <line x1="56" y1="81" x2="86" y2="81" stroke="#86c06a" strokeWidth="3" strokeLinecap="round" />
          <line x1="56" y1="89" x2="80" y2="89" stroke="#5aa6c4" strokeWidth="3" strokeLinecap="round" />
          {/* counter top */}
          <rect x="12" y="56" width="96" height="12" rx="6" fill={shade(p.color, -0.1)} stroke={o} strokeWidth="2.5" />
          {/* striped awning */}
          <path d="M10 36 L110 36 L100 56 L20 56 Z" fill="#d6604d" stroke={shade('#d6604d', 0.3)} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M34 36 L28 56 M58 36 L54 56 M82 36 L80 56" stroke="#fff3e0" strokeWidth="6" />
          {/* a jug of lemonade + a cup on the counter */}
          <path d="M44 40 q10 8 20 0 Z" fill="#86c06a" opacity="0" />
          <rect x="44" y="40" width="16" height="16" rx="4" fill="#fff3e0" stroke="#e6cfae" strokeWidth="2" />
          <rect x="46" y="44" width="12" height="9" rx="2" fill="#f5d76e" />
          <circle cx="52" cy="48" r="2" fill="#86c06a" />
          <rect x="68" y="46" width="9" height="10" rx="2" fill="#f5d76e" stroke={shade('#f5d76e', 0.35)} strokeWidth="1.6" />
        </svg>
      )
    },
  },

  // ── Wall-mounted fold-down desk (the one wall piece) ──────────────────────
  {
    kind: 'table-folddown-wall-b',
    label: 'Fold-Down Desk',
    category: 'tables',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 104,
    h: 70,
    render: (p) => {
      const o = shade(p.color, 0.3)
      const d = shade(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 104 70">
          {/* wall cabinet box */}
          <rect x="14" y="2" width="76" height="22" rx="6" fill={d} stroke={o} strokeWidth="2.5" />
          {/* hinge line */}
          <line x1="14" y1="24" x2="90" y2="24" stroke={o} strokeWidth="2" />
          {/* the folded-down writing leaf */}
          <rect x="10" y="24" width="84" height="14" rx="6" fill={p.color} stroke={o} strokeWidth="2.5" />
          {/* support arms */}
          <line x1="22" y1="38" x2="30" y2="24" stroke={o} strokeWidth="3" strokeLinecap="round" />
          <line x1="82" y1="38" x2="74" y2="24" stroke={o} strokeWidth="3" strokeLinecap="round" />
          {/* little items in the cubby + on the leaf */}
          <rect x="22" y="8" width="14" height="12" rx="2" fill="#e8806b" stroke={shade('#e8806b', 0.3)} strokeWidth="1.8" />
          <rect x="40" y="8" width="14" height="12" rx="2" fill="#5aa6c4" stroke={shade('#5aa6c4', 0.3)} strokeWidth="1.8" />
          <rect x="60" y="10" width="20" height="10" rx="2" fill="#fff3e0" stroke="#e6cfae" strokeWidth="1.8" />
          {/* a pencil cup on the leaf */}
          <rect x="44" y="14" width="11" height="10" rx="3" fill="#f5d76e" stroke={shade('#f5d76e', 0.3)} strokeWidth="1.8" />
          <line x1="48" y1="14" x2="46" y2="6" stroke="#d6604d" strokeWidth="2" strokeLinecap="round" />
          <line x1="52" y1="14" x2="54" y2="7" stroke="#5aa6c4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
  },
]
