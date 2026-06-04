import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * rugs — flat, top-down "Bluey-ish" rugs for the dollhouse floor.
 *
 * Each rug is drawn as a low, wide shape that visually "lies" on the floor:
 * the artwork is bottom-anchored in its viewBox so the rug settles onto the
 * floor band. The MAIN body uses p.color (recolorable); borders use a darker
 * shade of that fill, and small motifs use fixed, cheerful accents.
 *
 * Style notes:
 *  - ONE flat fill per shape (+ an optional subtle darker shade for depth).
 *  - Generous rounded corners; a thin darker outline for gentle definition.
 *  - Tiny charming details: stitches, fringe/tassels, dots, scallops, stars.
 *  - No <image>, no external assets, no web fonts — pure inline SVG shapes.
 */

/* ---- color helpers (no deps): shade a hex toward black/white ---- */
function clamp(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)))
}
function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '').trim()
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map((v) => clamp(v).toString(16).padStart(2, '0')).join('')
}
/** Darken (amt 0..1) — used for the friendly outline / border. */
function darken(hex: string, amt: number): string {
  const [r, g, b] = hexToRgb(hex)
  return rgbToHex(r * (1 - amt), g * (1 - amt), b * (1 - amt))
}
/** Lighten (amt 0..1) — used for a subtle second shade / highlight. */
function lighten(hex: string, amt: number): string {
  const [r, g, b] = hexToRgb(hex)
  return rgbToHex(r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt)
}

/* fixed cheerful accents reused across motifs */
const CREAM = '#fff3e0'
const SUN = '#f0b429'
const CORAL = '#e8806b'
const SKY = '#5aa6c4'
const LEAF = '#86c06a'
const BERRY = '#e7a6c4'
const PLUM = '#b99fd6'

export const RUGS: RoomStickerDef[] = [
  /* ---------------------------------------------------------------- round */
  {
    kind: 'rug-round',
    label: 'Round Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 130,
    h: 46,
    render: (p) => {
      const o = darken(p.color, 0.28)
      const mid = lighten(p.color, 0.18)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 46">
          <ellipse cx="65" cy="32" rx="62" ry="12" fill="#000" opacity="0.06" />
          <ellipse cx="65" cy="28" rx="62" ry="16" fill={p.color} stroke={o} strokeWidth="3" />
          <ellipse cx="65" cy="28" rx="48" ry="12" fill={mid} stroke={o} strokeWidth="2" />
          <ellipse cx="65" cy="28" rx="30" ry="7.5" fill={p.color} stroke={o} strokeWidth="2" />
          <ellipse cx="65" cy="28" rx="11" ry="3" fill={CREAM} />
        </svg>
      )
    },
  },

  /* ----------------------------------------------------------------- oval */
  {
    kind: 'rug-oval',
    label: 'Oval Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 150,
    h: 44,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const band = lighten(p.color, 0.22)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 150 44">
          <ellipse cx="75" cy="30" rx="72" ry="11" fill="#000" opacity="0.06" />
          <ellipse cx="75" cy="26" rx="72" ry="15" fill={p.color} stroke={o} strokeWidth="3" />
          <ellipse cx="75" cy="26" rx="58" ry="10" fill="none" stroke={band} strokeWidth="4" />
          <ellipse cx="75" cy="26" rx="44" ry="6.5" fill="none" stroke={o} strokeWidth="2" strokeDasharray="5 5" />
        </svg>
      )
    },
  },

  /* ---------------------------------------------------------------- runner */
  {
    kind: 'rug-runner',
    label: 'Runner Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 156,
    h: 40,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const inner = lighten(p.color, 0.2)
      const fringe = darken(p.color, 0.4)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 156 40">
          <rect x="8" y="14" width="140" height="18" rx="3" fill="#000" opacity="0.06" />
          {/* fringe both ends */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`l${i}`} x1="8" y1={13 + i * 3.4} x2="2" y2={13 + i * 3.4} stroke={fringe} strokeWidth="2" strokeLinecap="round" />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`r${i}`} x1="148" y1={13 + i * 3.4} x2="154" y2={13 + i * 3.4} stroke={fringe} strokeWidth="2" strokeLinecap="round" />
          ))}
          <rect x="8" y="12" width="140" height="16" rx="4" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="16" y="16" width="124" height="8" rx="3" fill={inner} stroke={o} strokeWidth="1.5" />
          {/* diamonds down the middle */}
          {[34, 60, 86, 112].map((cx) => (
            <path key={cx} d={`M${cx} 16 l5 4 l-5 4 l-5 -4 z`} fill={CREAM} stroke={o} strokeWidth="1" />
          ))}
        </svg>
      )
    },
  },

  /* ----------------------------------------------------------------- star */
  {
    kind: 'rug-star',
    label: 'Star Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 132,
    h: 50,
    render: (p) => {
      const o = darken(p.color, 0.3)
      // a chunky 5-point star squashed flat (top-down)
      const pts = [
        [66, 6], [78, 30], [104, 30], [83, 44], [92, 70],
        [66, 52], [40, 70], [49, 44], [28, 30], [54, 30],
      ]
        .map(([x, y]) => `${x},${(y as number) * 0.62 + 8}`)
        .join(' ')
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 50">
          <ellipse cx="66" cy="42" rx="58" ry="8" fill="#000" opacity="0.06" />
          <polygon points={pts} fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="66" cy="29" r="9" fill={SUN} stroke={darken(SUN, 0.25)} strokeWidth="2" />
          <circle cx="62" cy="27" r="1.6" fill="#5a4632" />
          <circle cx="70" cy="27" r="1.6" fill="#5a4632" />
          <path d="M62 31 q4 3 8 0" fill="none" stroke="#5a4632" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    },
  },

  /* ---------------------------------------------------------------- cloud */
  {
    kind: 'rug-cloud',
    label: 'Cloud Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#9bd3e0',
    w: 140,
    h: 46,
    render: (p) => {
      const o = darken(p.color, 0.24)
      const puff = lighten(p.color, 0.16)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 46">
          <ellipse cx="70" cy="38" rx="60" ry="7" fill="#000" opacity="0.06" />
          {/* bumpy cloud outline as overlapping ellipses on a base */}
          <g stroke={o} strokeWidth="3">
            <ellipse cx="34" cy="30" rx="20" ry="13" fill={p.color} />
            <ellipse cx="62" cy="24" rx="26" ry="16" fill={p.color} />
            <ellipse cx="96" cy="26" rx="24" ry="15" fill={p.color} />
            <ellipse cx="118" cy="31" rx="16" ry="11" fill={p.color} />
            <rect x="18" y="30" width="104" height="12" rx="6" fill={p.color} />
          </g>
          {/* inner soft highlight puffs (no stroke) */}
          <ellipse cx="62" cy="22" rx="16" ry="8" fill={puff} />
          <ellipse cx="96" cy="24" rx="14" ry="7" fill={puff} />
          {/* tiny rosy cheeks + smile for charm */}
          <circle cx="56" cy="30" r="3.5" fill={BERRY} opacity="0.7" />
          <circle cx="72" cy="30" r="3.5" fill={BERRY} opacity="0.7" />
          <path d="M60 32 q4 4 8 0" fill="none" stroke={o} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
  },

  /* -------------------------------------------------------------- rainbow */
  {
    kind: 'rug-rainbow',
    label: 'Rainbow Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 140,
    h: 50,
    render: (p) => {
      // a flat top-down half-rainbow of arcs; p.color tints the outer band
      const bands = [p.color, SUN, LEAF, SKY, PLUM]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 50">
          <ellipse cx="70" cy="44" rx="60" ry="6" fill="#000" opacity="0.06" />
          <g fill="none" strokeLinecap="round">
            {bands.map((c, i) => {
              const r = 56 - i * 9
              return (
                <path
                  key={i}
                  d={`M${70 - r} 44 A ${r} ${r * 0.66} 0 0 1 ${70 + r} 44`}
                  stroke={c}
                  strokeWidth="8"
                />
              )
            })}
          </g>
          {/* little cloud ends */}
          <ellipse cx="16" cy="44" rx="13" ry="7" fill={CREAM} stroke={darken(CREAM, 0.12)} strokeWidth="2" />
          <ellipse cx="124" cy="44" rx="13" ry="7" fill={CREAM} stroke={darken(CREAM, 0.12)} strokeWidth="2" />
        </svg>
      )
    },
  },

  /* ----------------------------------------------------------------- heart */
  {
    kind: 'rug-heart',
    label: 'Heart Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 128,
    h: 48,
    render: (p) => {
      const o = darken(p.color, 0.26)
      const hi = lighten(p.color, 0.2)
      // a flat, squashed (top-down) heart
      const d =
        'M64 12 ' +
        'C 52 -2 26 0 26 18 ' +
        'C 26 30 50 38 64 44 ' +
        'C 78 38 102 30 102 18 ' +
        'C 102 0 76 -2 64 12 Z'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 128 48">
          <ellipse cx="64" cy="42" rx="50" ry="6" fill="#000" opacity="0.06" />
          <g transform="translate(0 2)">
            <path d={d} fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
            <path
              d="M64 18 C 56 9 40 10 40 20 C 40 27 54 32 64 37"
              fill="none"
              stroke={hi}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------- patchwork */
  {
    kind: 'rug-patchwork',
    label: 'Patchwork Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 138,
    h: 44,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const cols = [p.color, lighten(p.color, 0.22), CORAL, LEAF, SKY, BERRY]
      const tiles: string[] = []
      // 3 rows x 6 cols of little squares
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) tiles.push(`${r}-${c}`)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 138 44">
          <rect x="9" y="12" width="120" height="28" rx="6" fill="#000" opacity="0.06" />
          <rect x="9" y="9" width="120" height="28" rx="6" fill={p.color} stroke={o} strokeWidth="3" />
          {tiles.map((id) => {
            const [r, c] = id.split('-').map(Number)
            const checker = cols[(r + c) % cols.length]
            return (
              <rect
                key={id}
                x={13 + c * 19}
                y={13 + r * 8}
                width="16"
                height="6.5"
                rx="2"
                fill={checker}
                stroke={o}
                strokeWidth="1"
              />
            )
          })}
        </svg>
      )
    },
  },

  /* ---------------------------------------------------------------- shaggy */
  {
    kind: 'rug-shaggy',
    label: 'Shaggy Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 134,
    h: 46,
    render: (p) => {
      const o = darken(p.color, 0.18)
      // scalloped fluffy edge made of bumps around an ellipse
      const bumps: string[] = []
      const cx = 67
      const cy = 28
      const rx = 54
      const ry = 14
      const N = 22
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2
        const x = cx + Math.cos(a) * rx
        const y = cy + Math.sin(a) * ry
        bumps.push(`${x.toFixed(1)},${y.toFixed(1)}`)
      }
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 134 46">
          <ellipse cx="67" cy="34" rx="56" ry="9" fill="#000" opacity="0.06" />
          {/* fluffy bumps as little circles around the rim */}
          {bumps.map((pt, i) => {
            const [x, y] = pt.split(',').map(Number)
            return <circle key={i} cx={x} cy={y} r="6.5" fill={p.color} stroke={o} strokeWidth="1.5" />
          })}
          <ellipse cx={cx} cy={cy} rx={rx - 2} ry={ry - 1} fill={p.color} stroke={o} strokeWidth="2" />
          {/* a few extra inner tufts for that shaggy look */}
          {[[50, 24], [70, 30], [86, 25], [60, 32], [78, 22]].map(([x, y], i) => (
            <circle key={`t${i}`} cx={x} cy={y} r="4.5" fill={lighten(p.color, 0.12)} />
          ))}
        </svg>
      )
    },
  },

  /* --------------------------------------------------------------- striped */
  {
    kind: 'rug-striped',
    label: 'Striped Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 142,
    h: 42,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const alt = lighten(p.color, 0.28)
      const fringe = darken(p.color, 0.38)
      const stripes = [0, 1, 2, 3, 4, 5]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 142 42">
          <rect x="14" y="14" width="114" height="20" rx="4" fill="#000" opacity="0.06" />
          {/* top & bottom fringe */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={`tf${i}`} x1={20 + i * 15} y1="12" x2={20 + i * 15} y2="6" stroke={fringe} strokeWidth="2" strokeLinecap="round" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={`bf${i}`} x1={20 + i * 15} y1="32" x2={20 + i * 15} y2="38" stroke={fringe} strokeWidth="2" strokeLinecap="round" />
          ))}
          <rect x="14" y="12" width="114" height="20" rx="4" fill={p.color} stroke={o} strokeWidth="3" />
          {stripes.map((i) => (
            <rect key={i} x={18 + i * 18.7} y="14" width="9" height="16" rx="2" fill={alt} />
          ))}
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------ polka-dot */
  {
    kind: 'rug-polka',
    label: 'Polka-Dot Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 138,
    h: 46,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const dots: [number, number][] = []
      for (let r = 0; r < 3; r++)
        for (let c = 0; c < 6; c++) {
          const offset = r % 2 === 0 ? 0 : 9
          dots.push([24 + c * 17 + offset, 18 + r * 8])
        }
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 138 46">
          <ellipse cx="69" cy="34" rx="62" ry="9" fill="#000" opacity="0.06" />
          <ellipse cx="69" cy="27" rx="64" ry="17" fill={p.color} stroke={o} strokeWidth="3" />
          {dots.map(([x, y], i) =>
            x > 8 && x < 130 ? (
              <circle key={i} cx={x} cy={y} r="3.6" fill={CREAM} opacity="0.9" />
            ) : null,
          )}
          <ellipse cx="69" cy="27" rx="64" ry="17" fill="none" stroke={lighten(p.color, 0.3)} strokeWidth="2" strokeDasharray="1 6" />
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------- scalloped */
  {
    kind: 'rug-scalloped',
    label: 'Scalloped Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 140,
    h: 46,
    render: (p) => {
      const o = darken(p.color, 0.28)
      const inner = lighten(p.color, 0.2)
      // scalloped top & bottom edge of a rounded-rect via arcs
      const N = 8
      const left = 16
      const right = 124
      const span = (right - left) / N
      let top = `M${left} 18`
      for (let i = 0; i < N; i++) top += ` a ${span / 2} 5 0 0 1 ${span} 0`
      let bottom = `M${right} 36`
      for (let i = 0; i < N; i++) bottom += ` a ${span / 2} 5 0 0 1 ${-span} 0`
      const d = `${top} L${right} 36 ${bottom.replace('M' + right + ' 36', '')} Z`
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 46">
          <ellipse cx="70" cy="38" rx="58" ry="7" fill="#000" opacity="0.06" />
          <path d={d} fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <rect x="26" y="20" width="88" height="14" rx="5" fill={inner} stroke={o} strokeWidth="1.5" />
          {/* dainty center flower */}
          <g transform="translate(70 27)">
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse
                key={a}
                cx="0"
                cy="-5"
                rx="2.4"
                ry="3.6"
                fill={CREAM}
                transform={`rotate(${a})`}
              />
            ))}
            <circle cx="0" cy="0" r="2.6" fill={SUN} />
          </g>
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------- bullseye */
  {
    kind: 'rug-bullseye',
    label: 'Target Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 128,
    h: 48,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const c2 = CREAM
      const c3 = lighten(p.color, 0.28)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 128 48">
          <ellipse cx="64" cy="34" rx="58" ry="9" fill="#000" opacity="0.06" />
          <ellipse cx="64" cy="27" rx="60" ry="17" fill={p.color} stroke={o} strokeWidth="3" />
          <ellipse cx="64" cy="27" rx="46" ry="12.5" fill={c2} stroke={o} strokeWidth="2" />
          <ellipse cx="64" cy="27" rx="32" ry="8.5" fill={c3} stroke={o} strokeWidth="2" />
          <ellipse cx="64" cy="27" rx="18" ry="5" fill={p.color} stroke={o} strokeWidth="2" />
          <ellipse cx="64" cy="27" rx="6" ry="2" fill={c2} />
        </svg>
      )
    },
  },

  /* --------------------------------------------------------------- flower */
  {
    kind: 'rug-flower',
    label: 'Flower Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 130,
    h: 50,
    render: (p) => {
      const o = darken(p.color, 0.26)
      const petal = lighten(p.color, 0.1)
      // 6 squashed petals around a center, flattened for top-down
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 50">
          <ellipse cx="65" cy="42" rx="52" ry="6" fill="#000" opacity="0.06" />
          <g transform="translate(65 27)">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse
                key={a}
                cx="0"
                cy="-15"
                rx="13"
                ry="18"
                fill={petal}
                stroke={o}
                strokeWidth="2.5"
                transform={`rotate(${a}) scale(1 0.6)`}
              />
            ))}
            <circle cx="0" cy="0" r="11" fill={SUN} stroke={darken(SUN, 0.25)} strokeWidth="2.5" />
            <circle cx="0" cy="0" r="11" fill="none" stroke={CREAM} strokeWidth="1.5" strokeDasharray="2 3" />
          </g>
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------ moroccan */
  {
    kind: 'rug-moroccan',
    label: 'Diamond Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 150,
    h: 44,
    render: (p) => {
      const o = darken(p.color, 0.32)
      const lite = lighten(p.color, 0.26)
      const fringe = darken(p.color, 0.4)
      const diamonds = [30, 54, 78, 102, 126]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 150 44">
          <rect x="12" y="13" width="126" height="20" rx="3" fill="#000" opacity="0.06" />
          {[0, 1, 2, 3].map((i) => (
            <line key={`fl${i}`} x1="12" y1={13 + i * 5} x2="5" y2={13 + i * 5} stroke={fringe} strokeWidth="2" strokeLinecap="round" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <line key={`fr${i}`} x1="138" y1={13 + i * 5} x2="145" y2={13 + i * 5} stroke={fringe} strokeWidth="2" strokeLinecap="round" />
          ))}
          <rect x="12" y="11" width="126" height="20" rx="4" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="18" y="15" width="114" height="12" rx="3" fill="none" stroke={lite} strokeWidth="2" />
          {diamonds.map((cx) => (
            <g key={cx}>
              <path d={`M${cx} 14 l8 7 l-8 7 l-8 -7 z`} fill={lite} stroke={o} strokeWidth="1.5" />
              <circle cx={cx} cy="21" r="2.2" fill={SUN} />
            </g>
          ))}
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------ paw print */
  {
    kind: 'rug-paw',
    label: 'Paw Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 124,
    h: 48,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const paw = darken(p.color, 0.34)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 124 48">
          <ellipse cx="62" cy="34" rx="56" ry="9" fill="#000" opacity="0.06" />
          <ellipse cx="62" cy="27" rx="58" ry="17" fill={p.color} stroke={o} strokeWidth="3" />
          <ellipse cx="62" cy="27" rx="46" ry="12" fill="none" stroke={lighten(p.color, 0.2)} strokeWidth="2" />
          {/* a friendly paw print in the middle */}
          <g transform="translate(62 28)" fill={paw}>
            <ellipse cx="0" cy="3" rx="8" ry="6" />
            <ellipse cx="-8" cy="-5" rx="3" ry="4" />
            <ellipse cx="-2.5" cy="-8" rx="3" ry="4.2" />
            <ellipse cx="3.5" cy="-8" rx="3" ry="4.2" />
            <ellipse cx="9" cy="-5" rx="3" ry="4" />
          </g>
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------ animal mat */
  {
    kind: 'rug-bearmat',
    label: 'Bear Mat',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 120,
    h: 56,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const muzzle = lighten(p.color, 0.3)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 120 56">
          <ellipse cx="60" cy="44" rx="46" ry="8" fill="#000" opacity="0.06" />
          {/* round body mat */}
          <ellipse cx="60" cy="34" rx="40" ry="17" fill={p.color} stroke={o} strokeWidth="3" />
          {/* two ears poking from the top */}
          <circle cx="42" cy="16" r="10" fill={p.color} stroke={o} strokeWidth="3" />
          <circle cx="78" cy="16" r="10" fill={p.color} stroke={o} strokeWidth="3" />
          <circle cx="42" cy="16" r="4.5" fill={muzzle} />
          <circle cx="78" cy="16" r="4.5" fill={muzzle} />
          {/* head */}
          <circle cx="60" cy="22" r="18" fill={p.color} stroke={o} strokeWidth="3" />
          <ellipse cx="60" cy="27" rx="9" ry="7" fill={muzzle} />
          <circle cx="53" cy="18" r="2.4" fill="#4a3a2a" />
          <circle cx="67" cy="18" r="2.4" fill="#4a3a2a" />
          <ellipse cx="60" cy="24" rx="3" ry="2.2" fill="#4a3a2a" />
          <path d="M56 28 q4 3 8 0" fill="none" stroke="#4a3a2a" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------ checkered */
  {
    kind: 'rug-checker',
    label: 'Checkered Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 140,
    h: 42,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const cells: string[] = []
      for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) cells.push(`${r}-${c}`)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 42">
          <rect x="12" y="13" width="116" height="24" rx="6" fill="#000" opacity="0.06" />
          <rect x="12" y="10" width="116" height="24" rx="6" fill={CREAM} stroke={o} strokeWidth="3" />
          {cells.map((id) => {
            const [r, c] = id.split('-').map(Number)
            if ((r + c) % 2 !== 0) return null
            return (
              <rect
                key={id}
                x={15 + c * 14}
                y={13 + r * 7}
                width="14"
                height="7"
                fill={p.color}
              />
            )
          })}
          <rect x="12" y="10" width="116" height="24" rx="6" fill="none" stroke={o} strokeWidth="3" />
        </svg>
      )
    },
  },
]
