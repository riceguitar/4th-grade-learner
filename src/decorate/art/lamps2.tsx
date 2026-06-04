import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * lamps2 — a SECOND set of Bluey-inspired flat-vector light stickers, leaning
 * extra cozy + sweet for a 10-year-old's dollhouse (pastel, animals, fairy-tale,
 * snug). Same kit rules as the first set: bold rounded shapes, one flat fill per
 * shape (+ a gentle second shade), a thin darker outline, warm cheerful colors,
 * and a charming tiny detail. The MAIN body uses p.color; fixed accents handle
 * poles, bases, flames and wood.
 *
 * Every `kind` here ends in '-b' so it never collides with the first lamp set.
 * Floor pieces are bottom-anchored so they "sit"; wall pieces hang and are
 * marked surface:'wall'.
 */

// Shared fixed accents.
const WOOD = '#c8915e'
const WOOD_DK = '#a4724a'
const METAL = '#9aa4ad'
const METAL_DK = '#7a838b'
const BRASS = '#d8b25e'
const BRASS_DK = '#a8853f'
const GLOW = '#fff3c4'
const FLAME = '#ffb347'
const FLAME_CORE = '#ffe08a'
const SOFT = '#000'

export const LAMPS2: RoomStickerDef[] = [
  // -------------------------------------------------------- tripod floor lamp
  {
    kind: 'lamp-tripod-cone-b',
    label: 'Tripod Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 104,
    h: 152,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 104 152">
        {/* three splayed wooden legs */}
        <line x1="52" y1="62" x2="20" y2="144" stroke={WOOD} strokeWidth="6" strokeLinecap="round" />
        <line x1="52" y1="62" x2="84" y2="144" stroke={WOOD} strokeWidth="6" strokeLinecap="round" />
        <line x1="52" y1="62" x2="52" y2="148" stroke={WOOD_DK} strokeWidth="6" strokeLinecap="round" />
        {/* binding ring + feet */}
        <circle cx="52" cy="74" r="5" fill={BRASS} stroke={BRASS_DK} strokeWidth="2" />
        <circle cx="20" cy="145" r="3.5" fill={WOOD_DK} />
        <circle cx="84" cy="145" r="3.5" fill={WOOD_DK} />
        <circle cx="52" cy="149" r="3.5" fill={WOOD_DK} />
        {/* cone shade (main color) */}
        <path
          d="M22 56 Q52 6 82 56 Q82 60 76 60 L28 60 Q22 60 22 56 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* rim shade + highlight */}
        <rect x="25" y="55" width="54" height="6" rx="3" fill={SOFT} fillOpacity="0.12" />
        <path d="M52 12 Q38 36 32 56 L42 56 Q46 34 52 14 Z" fill="#fff" fillOpacity="0.18" />
        {/* glow */}
        <ellipse cx="52" cy="61" rx="20" ry="4" fill={GLOW} />
      </svg>
    ),
  },

  // -------------------------------------------------------------- banker lamp
  {
    kind: 'lamp-banker-b',
    label: 'Banker Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 100,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 100 96">
        {/* weighted oval base */}
        <ellipse cx="50" cy="86" rx="26" ry="7" fill={BRASS} stroke={BRASS_DK} strokeWidth="2.5" />
        {/* brass column */}
        <rect x="46" y="46" width="8" height="40" rx="4" fill={BRASS} stroke={BRASS_DK} strokeWidth="2" />
        {/* pull chain */}
        <line x1="68" y1="40" x2="68" y2="58" stroke={BRASS_DK} strokeWidth="1.5" />
        <circle cx="68" cy="60" r="2" fill={BRASS} stroke={BRASS_DK} strokeWidth="1" />
        {/* shade arm */}
        <rect x="24" y="40" width="52" height="6" rx="3" fill={BRASS} stroke={BRASS_DK} strokeWidth="1.5" />
        {/* domed glass shade (main color) */}
        <path
          d="M18 40 Q18 18 50 18 Q82 18 82 40 Q82 42 78 42 L22 42 Q18 42 18 40 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* glossy band + highlight */}
        <path d="M22 32 Q50 22 78 32" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="34" cy="28" rx="6" ry="4" fill="#fff" fillOpacity="0.28" transform="rotate(-18 34 28)" />
        {/* warm under-glow */}
        <ellipse cx="50" cy="44" rx="22" ry="3.5" fill={GLOW} />
      </svg>
    ),
  },

  // ----------------------------------------------------- paper-balloon lamp
  {
    kind: 'lamp-paper-balloon-b',
    label: 'Paper Balloon Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 104,
    h: 140,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 104 140">
        {/* cord */}
        <line x1="52" y1="0" x2="52" y2="18" stroke={METAL_DK} strokeWidth="2.5" />
        {/* soft halo */}
        <ellipse cx="52" cy="68" rx="50" ry="46" fill={p.color} fillOpacity="0.18" />
        {/* round paper balloon (main color) */}
        <path
          d="M52 22
             Q96 22 96 66
             Q96 104 52 112
             Q8 104 8 66
             Q8 22 52 22 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.16"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* concertina ribs */}
        <path d="M10 50 Q52 62 94 50" fill="none" stroke={SOFT} strokeOpacity="0.08" strokeWidth="2" />
        <path d="M8 68 Q52 82 96 68" fill="none" stroke={SOFT} strokeOpacity="0.08" strokeWidth="2" />
        <path d="M11 86 Q52 98 93 86" fill="none" stroke={SOFT} strokeOpacity="0.08" strokeWidth="2" />
        {/* caps */}
        <ellipse cx="52" cy="22" rx="12" ry="4" fill={METAL} stroke={METAL_DK} strokeWidth="1.5" />
        <ellipse cx="52" cy="112" rx="12" ry="4" fill={METAL} stroke={METAL_DK} strokeWidth="1.5" />
        {/* a sweet little paper star sticker */}
        <path d="M70 44 l2.4 4.8 5.3 .8 -3.8 3.7 .9 5.3 -4.8 -2.5 -4.8 2.5 .9 -5.3 -3.8 -3.7 5.3 -.8 Z" fill="#fff" fillOpacity="0.55" />
        {/* glow */}
        <circle cx="38" cy="50" r="12" fill="#fff" fillOpacity="0.38" />
      </svg>
    ),
  },

  // -------------------------------------------------------------- jellyfish lamp
  {
    kind: 'lamp-jellyfish-b',
    label: 'Jellyfish Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 90,
    h: 130,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 90 130">
        {/* base puddle of light */}
        <ellipse cx="45" cy="120" rx="24" ry="7" fill={p.color} fillOpacity="0.22" />
        {/* tentacles (wavy, soft) */}
        <g stroke={p.color} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.85">
          <path d="M28 70 Q24 92 30 116" />
          <path d="M38 72 Q34 96 38 118" />
          <path d="M48 72 Q52 96 46 118" />
          <path d="M58 70 Q64 92 58 114" />
        </g>
        <g stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.4">
          <path d="M28 70 Q24 92 30 116" />
          <path d="M48 72 Q52 96 46 118" />
        </g>
        {/* glow halo */}
        <ellipse cx="45" cy="44" rx="40" ry="36" fill={p.color} fillOpacity="0.18" />
        {/* dome bell (main color) */}
        <path
          d="M11 56 Q11 14 45 14 Q79 14 79 56 Q79 62 71 62 L19 62 Q11 62 11 56 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.16"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* frilly bell rim */}
        <path d="M16 60 q5 8 10 0 q5 8 10 0 q5 8 10 0 q5 8 10 0 q5 8 8 -2" fill={p.color} stroke={SOFT} strokeOpacity="0.14" strokeWidth="2" strokeLinejoin="round" />
        {/* dome highlight + sweet face */}
        <ellipse cx="32" cy="30" rx="9" ry="6" fill="#fff" fillOpacity="0.3" transform="rotate(-20 32 30)" />
        <circle cx="36" cy="40" r="2.4" fill={SOFT} fillOpacity="0.55" />
        <circle cx="54" cy="40" r="2.4" fill={SOFT} fillOpacity="0.55" />
        <path d="M40 47 Q45 51 50 47" fill="none" stroke={SOFT} strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <circle cx="31" cy="46" r="3" fill="#ffb3c8" fillOpacity="0.6" />
        <circle cx="59" cy="46" r="3" fill="#ffb3c8" fillOpacity="0.6" />
      </svg>
    ),
  },

  // ------------------------------------------------------------------ moon lamp
  {
    kind: 'lamp-crescent-moon-b',
    label: 'Crescent Moon',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 92,
    h: 116,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 92 116">
        {/* wooden ring stand */}
        <circle cx="46" cy="62" r="42" fill="none" stroke={WOOD} strokeWidth="6" />
        <circle cx="46" cy="62" r="42" fill="none" stroke={WOOD_DK} strokeWidth="2" opacity="0.4" strokeDasharray="0 6 260" />
        <ellipse cx="46" cy="106" rx="22" ry="5" fill={WOOD_DK} fillOpacity="0.35" />
        {/* soft halo */}
        <circle cx="46" cy="56" r="34" fill={p.color} fillOpacity="0.2" />
        {/* crescent moon (main color) */}
        <path
          d="M58 24
             Q30 30 30 56
             Q30 82 58 88
             Q40 74 40 56
             Q40 38 58 24 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.16"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* sleepy face */}
        <path d="M40 50 Q43 53 46 50" fill="none" stroke="#9a7a3a" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="38" cy="60" r="3" fill="#ffc6a0" fillOpacity="0.7" />
        <path d="M36 56 Q40 60 44 56" fill="none" stroke="#9a7a3a" strokeWidth="2" strokeLinecap="round" />
        {/* tiny twinkling star */}
        <path d="M68 38 l1.6 3.4 3.6 .5 -2.6 2.6 .6 3.6 -3.2 -1.7 -3.2 1.7 .6 -3.6 -2.6 -2.6 3.6 -.5 Z" fill="#fff" fillOpacity="0.7" />
      </svg>
    ),
  },

  // --------------------------------------------------------- rainbow night light
  {
    kind: 'lamp-rainbow-night-b',
    label: 'Rainbow Night Light',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 110,
    h: 86,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 110 86">
        {/* soft glow */}
        <ellipse cx="55" cy="62" rx="50" ry="22" fill={GLOW} fillOpacity="0.3" />
        {/* base bar */}
        <rect x="20" y="68" width="70" height="10" rx="5" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        {/* rainbow arcs — outermost band uses main color */}
        <g fill="none" strokeLinecap="round">
          <path d="M16 68 A39 39 0 0 1 94 68" stroke={p.color} strokeWidth="10" />
          <path d="M27 68 A28 28 0 0 1 83 68" stroke="#f5d76e" strokeWidth="10" />
          <path d="M38 68 A17 17 0 0 1 72 68" stroke="#86c06a" strokeWidth="10" />
        </g>
        {/* two little clouds at the feet */}
        <g stroke={SOFT} strokeOpacity="0.1" strokeWidth="2" fill="#fff">
          <circle cx="20" cy="66" r="9" />
          <circle cx="30" cy="68" r="7" />
          <circle cx="90" cy="66" r="9" />
          <circle cx="80" cy="68" r="7" />
        </g>
        {/* happy cloud face on the left puff */}
        <circle cx="18" cy="64" r="1.6" fill={SOFT} fillOpacity="0.5" />
        <circle cx="24" cy="64" r="1.6" fill={SOFT} fillOpacity="0.5" />
        <path d="M18 68 Q21 71 24 68" fill="none" stroke={SOFT} strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },

  // --------------------------------------------------------------- candle cluster
  {
    kind: 'lamp-candle-cluster-b',
    label: 'Candle Cluster',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 96,
    h: 104,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 96 104">
        {/* round tray */}
        <ellipse cx="48" cy="94" rx="40" ry="9" fill={BRASS} stroke={BRASS_DK} strokeWidth="2.5" />
        <ellipse cx="48" cy="91" rx="34" ry="6" fill={BRASS_DK} fillOpacity="0.25" />
        {/* tall candle (main color) */}
        <rect x="20" y="42" width="20" height="48" rx="7" fill={p.color} stroke={SOFT} strokeOpacity="0.14" strokeWidth="2.5" />
        <ellipse cx="30" cy="42" rx="10" ry="3.5" fill="#fff" fillOpacity="0.25" />
        <rect x="23" y="48" width="4" height="34" rx="2" fill="#fff" fillOpacity="0.16" />
        {/* medium candle */}
        <rect x="44" y="56" width="18" height="34" rx="6" fill={p.color} stroke={SOFT} strokeOpacity="0.14" strokeWidth="2.5" />
        <ellipse cx="53" cy="56" rx="9" ry="3" fill="#fff" fillOpacity="0.25" />
        {/* short candle */}
        <rect x="64" y="64" width="16" height="26" rx="6" fill={p.color} stroke={SOFT} strokeOpacity="0.14" strokeWidth="2.5" />
        <ellipse cx="72" cy="64" rx="8" ry="3" fill="#fff" fillOpacity="0.25" />
        {/* wicks + flames */}
        <g>
          <rect x="28.5" y="34" width="3" height="9" rx="1.5" fill="#5a4632" />
          <ellipse cx="30" cy="28" rx="5" ry="9" fill={FLAME} />
          <ellipse cx="30" cy="30" rx="2.4" ry="5" fill={FLAME_CORE} />
        </g>
        <g>
          <rect x="51.5" y="48" width="3" height="9" rx="1.5" fill="#5a4632" />
          <ellipse cx="53" cy="43" rx="4.5" ry="8" fill={FLAME} />
          <ellipse cx="53" cy="45" rx="2.1" ry="4.4" fill={FLAME_CORE} />
        </g>
        <g>
          <rect x="70.5" y="56" width="3" height="9" rx="1.5" fill="#5a4632" />
          <ellipse cx="72" cy="51" rx="4.2" ry="7.5" fill={FLAME} />
          <ellipse cx="72" cy="53" rx="2" ry="4.2" fill={FLAME_CORE} />
        </g>
      </svg>
    ),
  },

  // ------------------------------------------------------------------ lava-ish lamp
  {
    kind: 'lamp-lava-tall-b',
    label: 'Lava Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 68,
    h: 144,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 68 144">
        {/* base cone */}
        <path d="M14 138 L54 138 L48 108 L20 108 Z" fill={BRASS} stroke={BRASS_DK} strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="34" cy="138" rx="20" ry="4" fill={BRASS_DK} fillOpacity="0.35" />
        <rect x="20" y="116" width="28" height="3" rx="1.5" fill={BRASS_DK} fillOpacity="0.4" />
        {/* glow halo */}
        <ellipse cx="34" cy="64" rx="26" ry="44" fill={p.color} fillOpacity="0.15" />
        {/* glass vessel (main color) */}
        <path
          d="M22 108 Q17 60 34 28 Q51 60 46 108 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.14"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* floating blobs */}
        <ellipse cx="34" cy="92" rx="9" ry="11" fill={FLAME} fillOpacity="0.85" />
        <ellipse cx="29" cy="68" rx="6" ry="7" fill={FLAME_CORE} fillOpacity="0.9" />
        <ellipse cx="38" cy="52" rx="4.5" ry="5.5" fill={FLAME} fillOpacity="0.8" />
        <circle cx="32" cy="100" r="3" fill={FLAME_CORE} fillOpacity="0.9" />
        <circle cx="40" cy="80" r="2.4" fill={FLAME_CORE} fillOpacity="0.8" />
        {/* highlight streak */}
        <path d="M27 100 Q23 62 31 34" fill="none" stroke="#fff" strokeOpacity="0.32" strokeWidth="3" strokeLinecap="round" />
        {/* cap */}
        <path d="M26 28 L42 28 L39 16 L29 16 Z" fill={BRASS} stroke={BRASS_DK} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="34" cy="13" r="3" fill={BRASS} stroke={BRASS_DK} strokeWidth="1.5" />
      </svg>
    ),
  },

  // ------------------------------------------------------ garland string (wall)
  {
    kind: 'lamp-garland-string-b',
    label: 'Light Garland',
    category: 'lamps',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 150,
    h: 64,
    render: (p) => {
      // pennant + bulb garland on a single gentle swag
      const bulbs: { x: number; y: number }[] = [
        { x: 16, y: 18 }, { x: 38, y: 30 }, { x: 60, y: 37 },
        { x: 82, y: 37 }, { x: 104, y: 30 }, { x: 126, y: 20 },
      ]
      const flags: { x: number; y: number; c: string }[] = [
        { x: 27, y: 25, c: '#ffd1dc' }, { x: 49, y: 34, c: '#fff' },
        { x: 71, y: 38, c: '#cfe8ff' }, { x: 93, y: 34, c: '#ffe6a8' },
        { x: 115, y: 25, c: '#d8c2ef' },
      ]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 150 64">
          {/* swag wire */}
          <path d="M6 10 Q75 56 144 10" fill="none" stroke="#9a8a6a" strokeWidth="2.5" strokeLinecap="round" />
          {/* hanging triangle pennants */}
          {flags.map((f, i) => (
            <polygon
              key={`f${i}`}
              points={`${f.x - 7},${f.y} ${f.x + 7},${f.y} ${f.x},${f.y + 14}`}
              fill={f.c}
              stroke={SOFT}
              strokeOpacity="0.1"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          ))}
          {/* glowing bulbs — every other uses main color */}
          {bulbs.map((b, i) => {
            const c = i % 2 === 0 ? p.color : '#ffe08a'
            return (
              <g key={`b${i}`}>
                <rect x={b.x - 1.8} y={b.y - 6} width="3.6" height="3.6" rx="1" fill="#8a7a5a" />
                <circle cx={b.x} cy={b.y + 1} r="7" fill={c} fillOpacity="0.25" />
                <circle cx={b.x} cy={b.y + 1} r="4.5" fill={c} stroke={SOFT} strokeOpacity="0.12" strokeWidth="1.5" />
                <circle cx={b.x - 1.4} cy={b.y - 0.4} r="1.4" fill="#fff" fillOpacity="0.8" />
              </g>
            )
          })}
        </svg>
      )
    },
  },

  // ------------------------------------------------------------ wall sconce (wall)
  {
    kind: 'lamp-wall-sconce-b',
    label: 'Wall Sconce',
    category: 'lamps',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 84,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 84 96">
        {/* wall plate */}
        <rect x="8" y="30" width="14" height="40" rx="6" fill={BRASS} stroke={BRASS_DK} strokeWidth="2.5" />
        <circle cx="15" cy="38" r="2" fill={BRASS_DK} />
        <circle cx="15" cy="62" r="2" fill={BRASS_DK} />
        {/* curved arm */}
        <path d="M20 50 Q40 50 48 36" fill="none" stroke={BRASS} strokeWidth="5" strokeLinecap="round" />
        <path d="M20 50 Q40 50 48 36" fill="none" stroke={BRASS_DK} strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        {/* little decorative curl */}
        <path d="M24 56 Q30 64 24 68" fill="none" stroke={BRASS} strokeWidth="3.5" strokeLinecap="round" />
        {/* trumpet shade (main color) */}
        <path
          d="M34 28 Q48 26 62 28 Q70 28 70 22 Q70 8 52 8 Q34 8 34 22 Q34 28 34 28 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M40 12 Q38 22 40 27 L48 27 Q45 20 48 11 Z" fill="#fff" fillOpacity="0.18" />
        {/* warm glow spilling down */}
        <ellipse cx="52" cy="30" rx="16" ry="3.5" fill={GLOW} />
        <path d="M40 30 Q52 50 64 30 Z" fill={GLOW} fillOpacity="0.22" />
      </svg>
    ),
  },

  // ----------------------------------------------------------------- salt lamp
  {
    kind: 'lamp-salt-crystal-b',
    label: 'Salt Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 78,
    h: 104,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 78 104">
        {/* wooden base */}
        <rect x="18" y="86" width="42" height="12" rx="5" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        <rect x="22" y="89" width="34" height="3" rx="1.5" fill={WOOD_DK} fillOpacity="0.3" />
        {/* warm glow */}
        <ellipse cx="39" cy="52" rx="32" ry="40" fill={p.color} fillOpacity="0.2" />
        {/* chunky crystal rock (main color) — irregular faceted lump */}
        <path
          d="M30 86
             L20 56 L26 30 L40 16
             L54 28 L60 54 L52 86 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* facet shading */}
        <path d="M40 16 L54 28 L60 54 L48 50 L44 28 Z" fill={SOFT} fillOpacity="0.08" />
        <path d="M30 86 L20 56 L28 52 L34 84 Z" fill="#fff" fillOpacity="0.14" />
        {/* facet seams */}
        <path d="M40 16 L44 50 L52 86" fill="none" stroke={SOFT} strokeOpacity="0.1" strokeWidth="1.5" />
        <path d="M26 30 L44 50 L60 54" fill="none" stroke={SOFT} strokeOpacity="0.1" strokeWidth="1.5" />
        {/* glowy core highlight */}
        <ellipse cx="40" cy="52" rx="10" ry="14" fill="#fff" fillOpacity="0.22" />
      </svg>
    ),
  },

  // ----------------------------------------------------- fairy terrarium light
  {
    kind: 'lamp-fairy-terrarium-b',
    label: 'Fairy Terrarium',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 88,
    h: 122,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 88 122">
        {/* wooden saucer */}
        <ellipse cx="44" cy="112" rx="30" ry="8" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        {/* glass jar (main color, translucent) */}
        <path
          d="M16 40 Q16 36 20 36 L68 36 Q72 36 72 40 L72 100 Q72 110 60 110 L28 110 Q16 110 16 100 Z"
          fill={p.color}
          fillOpacity="0.55"
          stroke={SOFT}
          strokeOpacity="0.16"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* soil mound */}
        <path d="M20 100 Q44 90 68 100 L68 104 Q44 110 20 104 Z" fill={WOOD_DK} fillOpacity="0.7" />
        {/* tiny mushroom + grass inside */}
        <rect x="36" y="86" width="4" height="12" rx="2" fill="#f3e6d2" />
        <ellipse cx="38" cy="84" rx="8" ry="5" fill="#e8806b" stroke="#c25340" strokeWidth="1.5" />
        <circle cx="35" cy="83" r="1.4" fill="#fff" />
        <circle cx="41" cy="84" r="1.2" fill="#fff" />
        <path d="M50 98 Q52 88 50 84" fill="none" stroke="#86c06a" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M56 98 Q58 90 56 86" fill="none" stroke="#86c06a" strokeWidth="2.5" strokeLinecap="round" />
        {/* fairy lights coiled inside */}
        <g fill={FLAME_CORE}>
          <circle cx="26" cy="58" r="2.6" />
          <circle cx="40" cy="50" r="2.6" />
          <circle cx="56" cy="58" r="2.6" />
          <circle cx="62" cy="72" r="2.6" />
          <circle cx="30" cy="74" r="2.6" />
          <circle cx="46" cy="66" r="2.6" />
        </g>
        <g fill={GLOW} fillOpacity="0.4">
          <circle cx="26" cy="58" r="5" />
          <circle cx="40" cy="50" r="5" />
          <circle cx="56" cy="58" r="5" />
          <circle cx="62" cy="72" r="5" />
          <circle cx="30" cy="74" r="5" />
          <circle cx="46" cy="66" r="5" />
        </g>
        {/* cork lid */}
        <rect x="28" y="26" width="32" height="14" rx="5" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" />
        {/* jar highlight */}
        <rect x="24" y="44" width="5" height="48" rx="2.5" fill="#fff" fillOpacity="0.25" />
      </svg>
    ),
  },

  // ---------------------------------------------------- bunny night-light (cute)
  {
    kind: 'lamp-bunny-night-b',
    label: 'Bunny Light',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 86,
    h: 110,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 86 110">
        {/* soft glow */}
        <ellipse cx="43" cy="70" rx="38" ry="34" fill={p.color} fillOpacity="0.2" />
        {/* ears (main color) */}
        <path d="M28 56 Q20 18 32 16 Q42 22 38 56 Z" fill={p.color} stroke={SOFT} strokeOpacity="0.16" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M58 56 Q66 18 54 16 Q44 22 48 56 Z" fill={p.color} stroke={SOFT} strokeOpacity="0.16" strokeWidth="2.5" strokeLinejoin="round" />
        {/* inner ears */}
        <path d="M30 50 Q26 26 33 24 Q38 28 35 50 Z" fill="#fff" fillOpacity="0.5" />
        <path d="M56 50 Q60 26 53 24 Q48 28 51 50 Z" fill="#fff" fillOpacity="0.5" />
        {/* round body/head (main color) */}
        <circle cx="43" cy="70" r="33" fill={p.color} stroke={SOFT} strokeOpacity="0.16" strokeWidth="2.5" />
        {/* belly highlight */}
        <ellipse cx="32" cy="58" rx="10" ry="8" fill="#fff" fillOpacity="0.28" transform="rotate(-15 32 58)" />
        {/* sleepy face */}
        <path d="M30 66 Q35 71 40 66" fill="none" stroke="#8a5a6a" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M46 66 Q51 71 56 66" fill="none" stroke="#8a5a6a" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="28" cy="76" r="4.5" fill="#ffb3c8" fillOpacity="0.65" />
        <circle cx="58" cy="76" r="4.5" fill="#ffb3c8" fillOpacity="0.65" />
        <path d="M40 74 Q43 77 46 74" fill="none" stroke="#8a5a6a" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="43" cy="73" rx="2.6" ry="2" fill="#a86a7a" />
        {/* whiskers */}
        <g stroke="#8a5a6a" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round">
          <line x1="20" y1="74" x2="32" y2="76" />
          <line x1="54" y1="76" x2="66" y2="74" />
        </g>
      </svg>
    ),
  },

  // ------------------------------------------------------- toadstool fairy lamp
  {
    kind: 'lamp-toadstool-cottage-b',
    label: 'Toadstool Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 92,
    h: 122,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 92 122">
        {/* grass base */}
        <ellipse cx="46" cy="114" rx="30" ry="7" fill="#86c06a" stroke="#6ba455" strokeWidth="2" />
        {/* glowing stalk = little cottage */}
        <path d="M30 112 Q29 70 46 64 Q63 70 62 112 Z" fill="#fbeede" stroke={SOFT} strokeOpacity="0.12" strokeWidth="2.5" strokeLinejoin="round" />
        {/* round door */}
        <path d="M40 112 L40 96 Q46 88 52 96 L52 112 Z" fill={WOOD} stroke={WOOD_DK} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="49" cy="102" r="1.6" fill={WOOD_DK} />
        {/* glowing windows */}
        <circle cx="35" cy="88" r="4" fill={GLOW} stroke={WOOD_DK} strokeWidth="1.5" />
        <circle cx="57" cy="88" r="4" fill={GLOW} stroke={WOOD_DK} strokeWidth="1.5" />
        {/* cap (main color) */}
        <path
          d="M8 66 Q8 22 46 22 Q84 22 84 66 Q84 72 74 72 L18 72 Q8 72 8 66 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* cap underside shade */}
        <path d="M12 66 Q12 68 18 68 L74 68 Q80 68 80 66 Q46 76 12 66 Z" fill={SOFT} fillOpacity="0.1" />
        {/* polka dots */}
        <ellipse cx="30" cy="44" rx="8" ry="7" fill="#fff" fillOpacity="0.9" />
        <ellipse cx="58" cy="40" rx="6.5" ry="6" fill="#fff" fillOpacity="0.9" />
        <ellipse cx="46" cy="56" rx="5" ry="4.5" fill="#fff" fillOpacity="0.9" />
        <ellipse cx="18" cy="58" rx="4" ry="3.5" fill="#fff" fillOpacity="0.85" />
        <ellipse cx="72" cy="56" rx="4" ry="3.5" fill="#fff" fillOpacity="0.85" />
      </svg>
    ),
  },

  // -------------------------------------------------------- hot-air balloon lamp
  {
    kind: 'lamp-hotair-balloon-b',
    label: 'Balloon Lamp',
    category: 'lamps',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 96,
    h: 138,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 96 138">
        {/* glow */}
        <ellipse cx="48" cy="56" rx="44" ry="46" fill={p.color} fillOpacity="0.16" />
        {/* balloon envelope (main color) */}
        <path
          d="M48 14
             Q86 14 86 54
             Q86 82 62 98
             L34 98
             Q10 82 10 54
             Q10 14 48 14 Z"
          fill={p.color}
          stroke={SOFT}
          strokeOpacity="0.16"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* vertical stripe panels (lighter + darker) */}
        <path d="M48 14 Q40 56 34 98 L40 98 Q44 56 48 14 Z" fill="#fff" fillOpacity="0.18" />
        <path d="M62 17 Q66 56 60 96 L54 97 Q60 56 56 16 Z" fill={SOFT} fillOpacity="0.07" />
        {/* scalloped bottom band */}
        <path d="M30 96 q4.5 8 9 0 q4.5 8 9 0 q4.5 8 9 0 q4.5 8 9 0" fill="none" stroke={SOFT} strokeOpacity="0.12" strokeWidth="2" />
        {/* ropes */}
        <line x1="38" y1="98" x2="40" y2="116" stroke={WOOD_DK} strokeWidth="1.8" />
        <line x1="58" y1="98" x2="56" y2="116" stroke={WOOD_DK} strokeWidth="1.8" />
        {/* wicker basket = warm glowing lamp */}
        <path d="M38 116 L58 116 L55 132 L41 132 Z" fill={WOOD} stroke={WOOD_DK} strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="41" y1="122" x2="55" y2="122" stroke={WOOD_DK} strokeWidth="1" opacity="0.5" />
        <line x1="42" y1="127" x2="54" y2="127" stroke={WOOD_DK} strokeWidth="1" opacity="0.5" />
        <ellipse cx="48" cy="116" rx="9" ry="3" fill={GLOW} />
        {/* highlight */}
        <ellipse cx="30" cy="36" rx="8" ry="11" fill="#fff" fillOpacity="0.22" transform="rotate(-18 30 36)" />
      </svg>
    ),
  },

  // ------------------------------------------------------ heart fairy-light (wall)
  {
    kind: 'lamp-heart-string-b',
    label: 'Heart Lights',
    category: 'lamps',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 144,
    h: 66,
    render: (p) => {
      const hearts: { x: number; y: number; c: string }[] = [
        { x: 22, y: 22, c: '#fff' }, { x: 50, y: 34, c: '#ffe6a8' },
        { x: 78, y: 36, c: '#cfe8ff' }, { x: 106, y: 30, c: '#fff' },
        { x: 130, y: 18, c: '#ffe6a8' },
      ]
      // small heart path, drawn around (cx, cy)
      const heart = (cx: number, cy: number) =>
        `M${cx} ${cy + 6} C${cx - 7} ${cy - 1} ${cx - 6} ${cy - 7} ${cx - 2} ${cy - 5} ` +
        `C${cx - 1} ${cy - 4} ${cx} ${cy - 3} ${cx} ${cy - 2} ` +
        `C${cx} ${cy - 3} ${cx + 1} ${cy - 4} ${cx + 2} ${cy - 5} ` +
        `C${cx + 6} ${cy - 7} ${cx + 7} ${cy - 1} ${cx} ${cy + 6} Z`
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 144 66">
          {/* swag wire */}
          <path d="M6 10 Q72 56 138 8" fill="none" stroke="#b89aae" strokeWidth="2.5" strokeLinecap="round" />
          {hearts.map((h, i) => {
            const c = i % 2 === 0 ? p.color : h.c
            return (
              <g key={i}>
                <line x1={h.x} y1={h.y - 8} x2={h.x} y2={h.y - 4} stroke="#b89aae" strokeWidth="1.6" />
                {/* halo */}
                <path d={heart(h.x, h.y + 2)} fill={c} fillOpacity="0.22" transform={`translate(${-h.x * 0.18} ${-h.y * 0.18}) scale(1.18)`} />
                {/* heart bulb */}
                <path d={heart(h.x, h.y)} fill={c} stroke={SOFT} strokeOpacity="0.12" strokeWidth="1.3" strokeLinejoin="round" />
                <circle cx={h.x - 2} cy={h.y - 2} r="1.1" fill="#fff" fillOpacity="0.8" />
              </g>
            )
          })}
        </svg>
      )
    },
  },
]
