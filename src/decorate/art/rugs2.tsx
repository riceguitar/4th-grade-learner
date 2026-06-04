import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * rugs2 — a SECOND set of flat, top-down "Bluey-ish" rugs and mats for the
 * dollhouse floor. Cozy, sweet, fairy-tale shapes for a 10-year-old's
 * dollhouse: flowers, paws, moons, lily pads, butterflies and a sunny rug.
 *
 * Every `kind` is globally unique and suffixed '-b' so this set never collides
 * with the first rugs set. The MAIN body uses p.color (recolorable); borders
 * use a darker shade of that fill, and small motifs use fixed cheerful accents.
 *
 * Style notes (shared with the rest of the kit):
 *  - ONE flat fill per shape (+ an optional subtle darker/lighter shade).
 *  - Generous rounded corners; a thin darker outline for gentle definition.
 *  - Tiny charming details: stitches, scallops, dots, stars, faces.
 *  - Bottom-anchored in the viewBox so the rug "settles" on the floor band.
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
const SUND = '#c98612'
const CORAL = '#e8806b'
const SKY = '#5aa6c4'
const LEAF = '#86c06a'
const LEAFD = '#5b8f44'
const BERRY = '#e7a6c4'
const PLUM = '#b99fd6'
const INK = '#5a4632'

export const RUGS2: RoomStickerDef[] = [
  /* --------------------------------------------------- flower-shaped rug */
  {
    kind: 'rug-flowershape-b',
    label: 'Flower Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 138,
    h: 52,
    render: (p) => {
      const o = darken(p.color, 0.26)
      const petal = lighten(p.color, 0.12)
      // 8 squashed petals around a center, flattened for a top-down look
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 138 52">
          <ellipse cx="69" cy="44" rx="56" ry="6" fill="#000" opacity="0.06" />
          <g transform="translate(69 28)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <ellipse
                key={a}
                cx="0"
                cy="-17"
                rx="11"
                ry="16"
                fill={petal}
                stroke={o}
                strokeWidth="2.5"
                transform={`rotate(${a}) scale(1 0.58)`}
              />
            ))}
            <circle cx="0" cy="0" r="12" fill={SUN} stroke={SUND} strokeWidth="2.5" />
            {/* tiny seed dots in the heart */}
            {[[-4, -3], [4, -3], [0, 4], [-5, 3], [5, 3]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="1.4" fill={CREAM} />
            ))}
          </g>
        </svg>
      )
    },
  },

  /* ------------------------------------------------------- paw-print rug */
  {
    kind: 'rug-pawprint-b',
    label: 'Paw Print Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f5d76e',
    w: 132,
    h: 48,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const paw = darken(p.color, 0.32)
      const inner = lighten(p.color, 0.22)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 48">
          <ellipse cx="66" cy="36" rx="60" ry="9" fill="#000" opacity="0.06" />
          {/* squarish rounded mat */}
          <rect x="8" y="12" width="116" height="30" rx="14" fill={p.color} stroke={o} strokeWidth="3" />
          <rect x="16" y="17" width="100" height="20" rx="9" fill="none" stroke={inner} strokeWidth="2" strokeDasharray="2 5" />
          {/* trail of three friendly paws */}
          {[
            [38, 28, 1],
            [66, 22, 1.15],
            [94, 30, 1],
          ].map(([cx, cy, s], i) => (
            <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`} fill={paw}>
              <ellipse cx="0" cy="3" rx="7" ry="5.5" />
              <ellipse cx="-7" cy="-4" rx="2.6" ry="3.4" />
              <ellipse cx="-2.4" cy="-7" rx="2.6" ry="3.6" />
              <ellipse cx="2.4" cy="-7" rx="2.6" ry="3.6" />
              <ellipse cx="7" cy="-4" rx="2.6" ry="3.4" />
            </g>
          ))}
        </svg>
      )
    },
  },

  /* ----------------------------------------------------- checkerboard rug */
  {
    kind: 'rug-checkerboard-b',
    label: 'Checkerboard Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 140,
    h: 46,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const cells: string[] = []
      const COLS = 9
      const ROWS = 4
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) cells.push(`${r}-${c}`)
      const cw = 13
      const ch = 6
      const x0 = 16
      const y0 = 13
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 46">
          <rect x="11" y="13" width="118" height="28" rx="6" fill="#000" opacity="0.06" />
          <rect x="11" y="10" width="118" height="28" rx="6" fill={CREAM} stroke={o} strokeWidth="3" />
          {cells.map((id) => {
            const [r, c] = id.split('-').map(Number)
            if ((r + c) % 2 !== 0) return null
            return (
              <rect
                key={id}
                x={x0 + c * cw}
                y={y0 + r * ch}
                width={cw}
                height={ch}
                fill={p.color}
              />
            )
          })}
          <rect x="11" y="10" width="118" height="28" rx="6" fill="none" stroke={o} strokeWidth="3" />
        </svg>
      )
    },
  },

  /* --------------------------------------------------------- zig-zag rug */
  {
    kind: 'rug-zigzag-b',
    label: 'Zig-Zag Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 146,
    h: 44,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const alt = lighten(p.color, 0.3)
      const fringe = darken(p.color, 0.4)
      // build a few chevron rows across the mat
      const rows = [16, 22, 28]
      const zig = (y: number) => {
        let d = `M16 ${y}`
        for (let x = 16; x < 124; x += 12) d += ` l6 -5 l6 5`
        return d
      }
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 146 44">
          <rect x="16" y="13" width="108" height="20" rx="3" fill="#000" opacity="0.06" />
          {/* side fringe */}
          {[0, 1, 2, 3].map((i) => (
            <line key={`fl${i}`} x1="16" y1={14 + i * 5} x2="9" y2={14 + i * 5} stroke={fringe} strokeWidth="2" strokeLinecap="round" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <line key={`fr${i}`} x1="124" y1={14 + i * 5} x2="131" y2={14 + i * 5} stroke={fringe} strokeWidth="2" strokeLinecap="round" />
          ))}
          <rect x="16" y="12" width="108" height="20" rx="4" fill={p.color} stroke={o} strokeWidth="3" />
          {rows.map((y, i) => (
            <path
              key={y}
              d={zig(y)}
              fill="none"
              stroke={i % 2 === 0 ? alt : CREAM}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>
      )
    },
  },

  /* --------------------------------------------------- moon + stars rug */
  {
    kind: 'rug-moonstars-b',
    label: 'Moon Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 136,
    h: 48,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const inner = darken(p.color, 0.12)
      const star = (cx: number, cy: number, r: number) => {
        const pts: string[] = []
        for (let i = 0; i < 10; i++) {
          const ang = (Math.PI / 5) * i - Math.PI / 2
          const rad = i % 2 === 0 ? r : r * 0.45
          pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad * 0.78).toFixed(1)}`)
        }
        return pts.join(' ')
      }
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 136 48">
          <ellipse cx="68" cy="36" rx="60" ry="9" fill="#000" opacity="0.06" />
          <ellipse cx="68" cy="27" rx="62" ry="18" fill={p.color} stroke={o} strokeWidth="3" />
          <ellipse cx="68" cy="27" rx="62" ry="18" fill="none" stroke={inner} strokeWidth="2" strokeDasharray="1 6" />
          {/* sleepy crescent moon */}
          <g transform="translate(52 27)">
            <path d="M0 -13 A 13 13 0 1 0 0 13 A 10 12 0 1 1 0 -13 Z" fill={SUN} stroke={SUND} strokeWidth="2" />
            <circle cx="-2" cy="-3" r="1.6" fill={SUND} />
            <path d="M-5 4 q4 3 7 0" fill="none" stroke={SUND} strokeWidth="1.4" strokeLinecap="round" />
          </g>
          {/* scattered cream stars */}
          {[
            [86, 16, 4],
            [104, 28, 5],
            [92, 36, 3],
            [114, 20, 3.4],
          ].map(([cx, cy, r], i) => (
            <polygon key={i} points={star(cx, cy, r)} fill={CREAM} stroke={SUND} strokeWidth="0.8" />
          ))}
        </svg>
      )
    },
  },

  /* --------------------------------------------------------- lily pad rug */
  {
    kind: 'rug-lilypad-b',
    label: 'Lily Pad Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 128,
    h: 48,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const vein = darken(p.color, 0.16)
      // a top-down lily pad: ellipse with a wedge notch cut to the center
      const d =
        'M64 9 ' +
        'A 56 19 0 1 1 58 9 ' + // outer rim, leaving a gap near the notch
        'L64 27 Z'
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 128 48">
          <ellipse cx="64" cy="36" rx="56" ry="8" fill="#000" opacity="0.06" />
          <path d={d} fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          {/* radiating veins from the notch center */}
          {[200, 230, 260, 290, 320, 350, 20].map((a) => {
            const rad = (a * Math.PI) / 180
            const x = 64 + Math.cos(rad) * 50
            const y = 27 + Math.sin(rad) * 16
            return <line key={a} x1="64" y1="27" x2={x.toFixed(1)} y2={y.toFixed(1)} stroke={vein} strokeWidth="1.6" strokeLinecap="round" />
          })}
          {/* a little pink lotus flower resting on top */}
          <g transform="translate(64 24)">
            {[-30, 0, 30].map((a) => (
              <ellipse key={a} cx="0" cy="-5" rx="3.4" ry="6" fill={BERRY} stroke={darken(BERRY, 0.2)} strokeWidth="1" transform={`rotate(${a})`} />
            ))}
            <circle cx="0" cy="0" r="3" fill={SUN} stroke={SUND} strokeWidth="1" />
          </g>
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------- sun rug */
  {
    kind: 'rug-sun-b',
    label: 'Sunshine Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#f0b429',
    w: 138,
    h: 52,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const ray = lighten(p.color, 0.18)
      // top-down sun: a flat disc ringed by triangular rays
      const rays: string[] = []
      const N = 16
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2
        const x1 = 69 + Math.cos(a) * 34
        const y1 = 28 + Math.sin(a) * 13
        const x2 = 69 + Math.cos(a + 0.13) * 50
        const y2 = 28 + Math.sin(a + 0.13) * 19
        const x3 = 69 + Math.cos(a - 0.13) * 50
        const y3 = 28 + Math.sin(a - 0.13) * 19
        rays.push(`${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${x3.toFixed(1)},${y3.toFixed(1)}`)
      }
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 138 52">
          <ellipse cx="69" cy="42" rx="56" ry="7" fill="#000" opacity="0.06" />
          {rays.map((pts, i) => (
            <polygon key={i} points={pts} fill={ray} stroke={o} strokeWidth="1.4" strokeLinejoin="round" />
          ))}
          <ellipse cx="69" cy="28" rx="34" ry="13" fill={p.color} stroke={o} strokeWidth="3" />
          {/* sweet sleepy face */}
          <circle cx="60" cy="26" r="2.2" fill={o} />
          <circle cx="78" cy="26" r="2.2" fill={o} />
          <circle cx="53" cy="30" r="3" fill={CORAL} opacity="0.55" />
          <circle cx="85" cy="30" r="3" fill={CORAL} opacity="0.55" />
          <path d="M62 31 q7 5 14 0" fill="none" stroke={o} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
  },

  /* ----------------------------------------------- half-circle door mat */
  {
    kind: 'rug-doormat-b',
    label: 'Door Mat',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 130,
    h: 42,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const inner = lighten(p.color, 0.18)
      const bristle = darken(p.color, 0.2)
      // a flat half-disc (top-down) sitting on its straight edge
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 42">
          <ellipse cx="65" cy="35" rx="58" ry="6" fill="#000" opacity="0.06" />
          {/* bristly bottom edge tufts */}
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={i} x1={14 + i * 8.5} y1="33" x2={14 + i * 8.5} y2="38" stroke={bristle} strokeWidth="2" strokeLinecap="round" />
          ))}
          <path d="M9 33 A 56 30 0 0 1 121 33 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <path d="M20 33 A 45 24 0 0 1 110 33 Z" fill="none" stroke={inner} strokeWidth="2" />
          {/* little heart in the center for a sweet welcome */}
          <path
            d="M65 16 C 60 10 50 11 50 18 C 50 23 58 27 65 31 C 72 27 80 23 80 18 C 80 11 70 10 65 16 Z"
            fill={CREAM}
            stroke={o}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )
    },
  },

  /* ------------------------------------------------------ oval braided rug */
  {
    kind: 'rug-ovalbraided-b',
    label: 'Braided Oval Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 150,
    h: 46,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const ring2 = lighten(p.color, 0.24)
      const ring3 = lighten(p.color, 0.42)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 150 46">
          <ellipse cx="75" cy="34" rx="70" ry="9" fill="#000" opacity="0.06" />
          <ellipse cx="75" cy="26" rx="72" ry="16" fill={p.color} stroke={o} strokeWidth="3" />
          {/* concentric braided rings drawn as dashed strokes for a coiled look */}
          <ellipse cx="75" cy="26" rx="60" ry="13" fill="none" stroke={ring2} strokeWidth="4" strokeDasharray="6 4" />
          <ellipse cx="75" cy="26" rx="48" ry="10" fill="none" stroke={o} strokeWidth="3" strokeDasharray="6 4" />
          <ellipse cx="75" cy="26" rx="36" ry="7.5" fill="none" stroke={ring3} strokeWidth="4" strokeDasharray="6 4" />
          <ellipse cx="75" cy="26" rx="22" ry="4.5" fill="none" stroke={o} strokeWidth="2.5" strokeDasharray="5 4" />
          <ellipse cx="75" cy="26" rx="9" ry="2.4" fill={CREAM} />
        </svg>
      )
    },
  },

  /* --------------------------------------------------------- cloud rug */
  {
    kind: 'rug-cloud-b',
    label: 'Fluffy Cloud Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 142,
    h: 48,
    render: (p) => {
      const o = darken(p.color, 0.24)
      const puff = lighten(p.color, 0.2)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 142 48">
          <ellipse cx="71" cy="40" rx="62" ry="7" fill="#000" opacity="0.06" />
          {/* bumpy cloud body from overlapping ellipses on a rounded base */}
          <g stroke={o} strokeWidth="3" fill={p.color}>
            <ellipse cx="30" cy="32" rx="20" ry="13" />
            <ellipse cx="58" cy="25" rx="25" ry="16" />
            <ellipse cx="90" cy="25" rx="24" ry="16" />
            <ellipse cx="116" cy="32" rx="18" ry="12" />
            <rect x="14" y="31" width="114" height="13" rx="6.5" />
          </g>
          {/* soft inner highlight puffs */}
          <ellipse cx="58" cy="23" rx="15" ry="8" fill={puff} />
          <ellipse cx="90" cy="23" rx="14" ry="7" fill={puff} />
          {/* three little raindrop dots dangling for charm */}
          {[48, 71, 94].map((x, i) => (
            <path key={i} d={`M${x} 41 q3 4 0 7 q-3 -3 0 -7 Z`} fill={SKY} />
          ))}
        </svg>
      )
    },
  },

  /* --------------------------------------------------------- butterfly rug */
  {
    kind: 'rug-butterfly-b',
    label: 'Butterfly Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 138,
    h: 52,
    render: (p) => {
      const o = darken(p.color, 0.26)
      const wing2 = lighten(p.color, 0.26)
      const body = darken(p.color, 0.45)
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 138 52">
          <ellipse cx="69" cy="44" rx="56" ry="6" fill="#000" opacity="0.06" />
          <g transform="translate(69 28)">
            {/* four wings, mirrored, squashed flat for top-down */}
            <ellipse cx="-26" cy="-9" rx="24" ry="15" fill={p.color} stroke={o} strokeWidth="2.5" transform="scale(1 0.72)" />
            <ellipse cx="26" cy="-9" rx="24" ry="15" fill={p.color} stroke={o} strokeWidth="2.5" transform="scale(1 0.72)" />
            <ellipse cx="-22" cy="14" rx="18" ry="12" fill={wing2} stroke={o} strokeWidth="2.5" transform="scale(1 0.72)" />
            <ellipse cx="22" cy="14" rx="18" ry="12" fill={wing2} stroke={o} strokeWidth="2.5" transform="scale(1 0.72)" />
            {/* wing dots */}
            <circle cx="-28" cy="-7" r="3.4" fill={CREAM} stroke={o} strokeWidth="1" />
            <circle cx="28" cy="-7" r="3.4" fill={CREAM} stroke={o} strokeWidth="1" />
            <circle cx="-22" cy="10" r="2.4" fill={SUN} />
            <circle cx="22" cy="10" r="2.4" fill={SUN} />
            {/* plump body + antennae */}
            <ellipse cx="0" cy="2" rx="4" ry="16" fill={body} />
            <path d="M-2 -14 q-5 -7 -9 -8" fill="none" stroke={body} strokeWidth="1.6" strokeLinecap="round" />
            <path d="M2 -14 q5 -7 9 -8" fill="none" stroke={body} strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </svg>
      )
    },
  },

  /* ------------------------------------------------------- scallop border rug */
  {
    kind: 'rug-scallopborder-b',
    label: 'Scallop Border Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 140,
    h: 48,
    render: (p) => {
      const o = darken(p.color, 0.28)
      const inner = lighten(p.color, 0.2)
      // a rounded mat ringed by little scallop bumps
      const bumps: string[] = []
      const cx = 70
      const cy = 26
      const rx = 56
      const ry = 16
      const N = 20
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2
        bumps.push(`${(cx + Math.cos(a) * rx).toFixed(1)},${(cy + Math.sin(a) * ry).toFixed(1)}`)
      }
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 140 48">
          <ellipse cx="70" cy="36" rx="58" ry="8" fill="#000" opacity="0.06" />
          {/* scallop bumps around the rim */}
          {bumps.map((pt, i) => {
            const [x, y] = pt.split(',').map(Number)
            return <circle key={i} cx={x} cy={y} r="6" fill={p.color} stroke={o} strokeWidth="1.5" />
          })}
          <ellipse cx={cx} cy={cy} rx={rx - 3} ry={ry - 1} fill={p.color} stroke={o} strokeWidth="2.5" />
          <ellipse cx={cx} cy={cy} rx={rx - 16} ry={ry - 6} fill={inner} stroke={o} strokeWidth="1.5" />
          {/* dainty center flower */}
          <g transform={`translate(${cx} ${cy})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-5" rx="2.4" ry="3.6" fill={CREAM} transform={`rotate(${a})`} />
            ))}
            <circle cx="0" cy="0" r="2.6" fill={SUN} />
          </g>
        </svg>
      )
    },
  },

  /* ------------------------------------------------------------ shell rug */
  {
    kind: 'rug-shell-b',
    label: 'Seashell Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 130,
    h: 50,
    render: (p) => {
      const o = darken(p.color, 0.26)
      const rib = darken(p.color, 0.14)
      // a top-down scallop shell: fan of ribs from a base point
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 130 50">
          <ellipse cx="65" cy="42" rx="52" ry="6" fill="#000" opacity="0.06" />
          {/* fan body */}
          <path d="M65 40 L15 18 A 52 28 0 0 1 115 18 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          {/* ribs radiating from the base */}
          {[-60, -42, -24, -8, 8, 24, 42, 60].map((deg) => {
            const a = ((deg - 90) * Math.PI) / 180
            const x = 65 + Math.cos(a) * 52
            const y = 40 + Math.sin(a) * 26
            return <line key={deg} x1="65" y1="40" x2={x.toFixed(1)} y2={y.toFixed(1)} stroke={rib} strokeWidth="1.8" strokeLinecap="round" />
          })}
          {/* two little knobs at the hinge */}
          <circle cx="59" cy="39" r="2.4" fill={CREAM} stroke={o} strokeWidth="1" />
          <circle cx="71" cy="39" r="2.4" fill={CREAM} stroke={o} strokeWidth="1" />
        </svg>
      )
    },
  },

  /* ------------------------------------------------------- toadstool rug */
  {
    kind: 'rug-toadstool-b',
    label: 'Toadstool Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 132,
    h: 50,
    render: (p) => {
      const o = darken(p.color, 0.3)
      const stem = CREAM
      const stemO = darken(CREAM, 0.16)
      // top-down toadstool: a wide dome cap above a little rounded stem patch
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 132 50">
          <ellipse cx="66" cy="42" rx="52" ry="6" fill="#000" opacity="0.06" />
          {/* stem patch */}
          <ellipse cx="66" cy="39" rx="16" ry="7" fill={stem} stroke={stemO} strokeWidth="2.5" />
          {/* red cap */}
          <path d="M14 30 A 52 26 0 0 1 118 30 Z" fill={p.color} stroke={o} strokeWidth="3" strokeLinejoin="round" />
          <path d="M14 30 L118 30" stroke={o} strokeWidth="2.5" />
          {/* cream spots */}
          {[
            [44, 18, 5],
            [66, 12, 6],
            [90, 18, 5],
            [30, 26, 3.5],
            [104, 26, 3.5],
            [66, 25, 4],
          ].map(([cx, cy, r], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx={r} ry={(r as number) * 0.66} fill={CREAM} stroke={o} strokeWidth="1" />
          ))}
        </svg>
      )
    },
  },

  /* ---------------------------------------------------------- bunny rug */
  {
    kind: 'rug-bunny-b',
    label: 'Bunny Mat',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 124,
    h: 58,
    render: (p) => {
      const o = darken(p.color, 0.22)
      const ear = lighten(p.color, 0.04)
      const innerEar = BERRY
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 124 58">
          <ellipse cx="62" cy="46" rx="44" ry="8" fill="#000" opacity="0.06" />
          {/* tall floppy ears poking from the top */}
          <ellipse cx="48" cy="16" rx="8" ry="16" fill={ear} stroke={o} strokeWidth="3" />
          <ellipse cx="76" cy="16" rx="8" ry="16" fill={ear} stroke={o} strokeWidth="3" />
          <ellipse cx="48" cy="16" rx="3.5" ry="10" fill={innerEar} opacity="0.7" />
          <ellipse cx="76" cy="16" rx="3.5" ry="10" fill={innerEar} opacity="0.7" />
          {/* round body mat */}
          <ellipse cx="62" cy="36" rx="42" ry="18" fill={p.color} stroke={o} strokeWidth="3" />
          {/* face */}
          <circle cx="54" cy="32" r="2.6" fill={INK} />
          <circle cx="70" cy="32" r="2.6" fill={INK} />
          <circle cx="48" cy="37" r="3.5" fill={BERRY} opacity="0.6" />
          <circle cx="76" cy="37" r="3.5" fill={BERRY} opacity="0.6" />
          <path d="M62 35 l-2.5 3 h5 Z" fill={BERRY} stroke={darken(BERRY, 0.25)} strokeWidth="0.8" />
          <path d="M59 39 q3 3 6 0" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          {/* whiskers */}
          <path d="M52 38 q-7 -1 -12 1 M52 40 q-7 1 -12 4 M72 38 q7 -1 12 1 M72 40 q7 1 12 4" fill="none" stroke={o} strokeWidth="1" strokeLinecap="round" />
        </svg>
      )
    },
  },

  /* ---------------------------------------------------------- teardrop rug */
  {
    kind: 'rug-teardrop-b',
    label: 'Petal Rug',
    category: 'rugs',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 134,
    h: 48,
    render: (p) => {
      const o = darken(p.color, 0.28)
      const inner = lighten(p.color, 0.22)
      // overlapping teardrop petals forming a flat rosette mat
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 134 48">
          <ellipse cx="67" cy="38" rx="56" ry="7" fill="#000" opacity="0.06" />
          <g transform="translate(67 26)">
            {[0, 51, 102, 153, 204, 255, 306].map((a) => (
              <path
                key={a}
                d="M0 0 C 14 -6 24 -3 28 0 C 24 3 14 6 0 0 Z"
                fill={p.color}
                stroke={o}
                strokeWidth="2"
                transform={`rotate(${a}) scale(1 0.62)`}
              />
            ))}
            <circle cx="0" cy="0" r="10" fill={inner} stroke={o} strokeWidth="2" />
            <circle cx="0" cy="0" r="4.5" fill={SUN} stroke={SUND} strokeWidth="1.5" />
          </g>
        </svg>
      )
    },
  },
]
