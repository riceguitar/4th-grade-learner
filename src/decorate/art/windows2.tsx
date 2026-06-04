import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * WINDOWS2 — a SECOND set of recolorable "Bluey-ish" flat-vector window & door
 * stickers, leaning extra cozy + sweet for a dollhouse: bay window, stained
 * glass, flower-ringed porthole, half-moon, dutch door, glass patio door,
 * curtains drawn open, shutters, window-box blooms, attic gable and more. The
 * MAIN body (frame / sash / door slab / arch) uses p.color; secondary accents
 * (glass, sky, sills, flowers, curtains) are fixed warm/cool tones. Default
 * surface is 'wall' — windows hang — but doors are floor-anchored where noted so
 * they "sit". A thin darker outline (a darker shade of the fill) gives gentle
 * definition. Every kind ends with '-b' so it stays globally unique.
 */

/* ---- tiny color helpers (no deps) ---- */
function clamp(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)))
}
function shade(hex: string, amt: number): string {
  // amt < 1 darkens, amt > 1 lightens
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  const f = (v: number) =>
    clamp(amt <= 1 ? v * amt : v + (255 - v) * (amt - 1))
      .toString(16)
      .padStart(2, '0')
  return `#${f(r)}${f(g)}${f(b)}`
}
const dark = (hex: string) => shade(hex, 0.74) // outline shade
const deep = (hex: string) => shade(hex, 0.6) // deeper shadow
const lite = (hex: string) => shade(hex, 1.18) // soft highlight

/* fixed accents shared across pieces */
const SKY = '#cdeaf6'
const SKY_D = '#a8d6e8'
const SUN = '#f7c948'
const SUN_D = '#e0a92e'
const CLOUD = '#fff8ef'
const CLOUD_D = '#e6ddcf'
const GLASS = '#ddf1f7'
const GLASS_D = '#bbdfe9'
const HILL = '#9bd17a'
const HILL_D = '#7cb45c'
const HILL2 = '#7ec0a6'
const NIGHT = '#3a4a78'
const NIGHT_D = '#2b3960'
const STAR = '#fbe7a1'
const SILL = '#fbe7cf'
const SILL_D = '#e9d0ad'
const WOOD = '#c98a5e'
const WOOD_D = '#a06a44'
const KNOB = '#f0b429'
const KNOB_D = '#cf9418'
const CURTAIN = '#f3b9d2'
const CURTAIN_D = '#dd93b4'
const LEAF = '#86c06a'
const LEAF_D = '#6aa34f'
const POT = '#e08a5a'
const POT_D = '#bd6c3f'
const BLOOM = '#ef8fb0'
const BLOOM_D = '#d66f93'
const BLOOM2 = '#f7c948'
const PANE = '#ffffff'
const MOON = '#fbe7b0'
const MOON_D = '#ecd17e'

export const WINDOWS2: RoomStickerDef[] = [
  /* 1 ── Bay window (cozy three-pane bump-out) ──────────────── */
  {
    kind: 'window-bay-b',
    label: 'Bay Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 120,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 120 96">
        {/* roof cap over the bay */}
        <path
          d="M8 24 L24 8 L96 8 L112 24 Z"
          fill={lite(p.color)}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* three angled frames */}
        <polygon points="8,30 32,24 32,78 8,84" fill={p.color} stroke={dark(p.color)} strokeWidth="3" strokeLinejoin="round" />
        <rect x="32" y="22" width="56" height="58" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        <polygon points="88,24 112,30 112,84 88,78" fill={p.color} stroke={dark(p.color)} strokeWidth="3" strokeLinejoin="round" />
        {/* glass */}
        <polygon points="14,32 28,28 28,72 14,76" fill={GLASS} stroke={GLASS_D} strokeWidth="2" strokeLinejoin="round" />
        <rect x="39" y="29" width="42" height="44" rx="4" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <polygon points="92,28 106,32 106,76 92,72" fill={GLASS} stroke={GLASS_D} strokeWidth="2" strokeLinejoin="round" />
        {/* sun + cloud in the wide centre pane */}
        <circle cx="68" cy="42" r="7" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        <ellipse cx="50" cy="56" rx="9" ry="4.5" fill={CLOUD} stroke={CLOUD_D} strokeWidth="1.5" />
        {/* centre muntin */}
        <line x1="60" y1="29" x2="60" y2="73" stroke={dark(p.color)} strokeWidth="2.5" />
        {/* cushioned bay seat */}
        <rect x="6" y="80" width="108" height="11" rx="5.5" fill={CURTAIN} stroke={CURTAIN_D} strokeWidth="2.5" />
        <line x1="40" y1="82" x2="40" y2="89" stroke={CURTAIN_D} strokeWidth="1.5" opacity="0.6" />
        <line x1="80" y1="82" x2="80" y2="89" stroke={CURTAIN_D} strokeWidth="1.5" opacity="0.6" />
      </svg>
    ),
  },

  /* 2 ── Stained-glass tulip window ─────────────────────────── */
  {
    kind: 'window-stained-tulip-b',
    label: 'Stained Glass',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 72,
    h: 100,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 72 100">
        {/* arched lead frame */}
        <path
          d="M10 46 A26 26 0 0 1 62 46 L62 86 L10 86 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* dark glass field */}
        <path
          d="M17 46 A19 19 0 0 1 55 46 L55 80 L17 80 Z"
          fill={NIGHT}
          stroke={NIGHT_D}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* arch coloured panes */}
        <path d="M17 46 A19 19 0 0 1 36 27 L36 46 Z" fill={CURTAIN} stroke={NIGHT_D} strokeWidth="1.5" />
        <path d="M36 27 A19 19 0 0 1 55 46 L36 46 Z" fill={SUN} stroke={NIGHT_D} strokeWidth="1.5" />
        {/* tulip stem + leaves */}
        <line x1="36" y1="78" x2="36" y2="54" stroke={HILL} strokeWidth="3" />
        <path d="M36 64 Q26 60 24 52 Q33 54 36 62 Z" fill={HILL} stroke={NIGHT_D} strokeWidth="1.5" />
        <path d="M36 68 Q46 64 48 56 Q39 58 36 66 Z" fill={HILL} stroke={NIGHT_D} strokeWidth="1.5" />
        {/* tulip bloom petals */}
        <path d="M28 54 Q28 44 36 42 Q44 44 44 54 Q40 50 36 54 Q32 50 28 54 Z" fill={BLOOM} stroke={NIGHT_D} strokeWidth="1.5" strokeLinejoin="round" />
        {/* coloured glass tiles below */}
        <rect x="17" y="62" width="18" height="18" fill={SKY} stroke={NIGHT_D} strokeWidth="1.5" />
        <rect x="37" y="62" width="18" height="18" fill={HILL} stroke={NIGHT_D} strokeWidth="1.5" />
        {/* sill */}
        <rect x="6" y="82" width="60" height="10" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 3 ── Round window ringed with flowers ───────────────────── */
  {
    kind: 'window-flower-ring-b',
    label: 'Flower Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 84,
    h: 84,
    render: (p) => {
      const blooms = [0, 60, 120, 180, 240, 300]
      return (
        <svg width={p.w} height={p.h} viewBox="0 0 84 84">
          {/* leafy garland behind */}
          <circle cx="42" cy="42" r="35" fill="none" stroke={LEAF} strokeWidth="7" opacity="0.7" />
          {/* outer ring frame */}
          <circle cx="42" cy="42" r="30" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
          {/* glass + sky */}
          <circle cx="42" cy="42" r="21" fill={SKY} stroke={SKY_D} strokeWidth="2" />
          {/* little bird on a perch */}
          <path d="M24 50 A21 21 0 0 0 60 50 L60 60 L24 60 Z" fill={HILL2} stroke={HILL_D} strokeWidth="2" />
          <ellipse cx="42" cy="40" rx="6" ry="5" fill={CURTAIN} stroke={CURTAIN_D} strokeWidth="1.5" />
          <circle cx="46" cy="38" r="1.4" fill={NIGHT} />
          <polygon points="48,40 53,39 48,42" fill={SUN} stroke={SUN_D} strokeWidth="0.8" />
          {/* flower garland around the frame */}
          {blooms.map((a) => {
            const r = 30
            const cx = 42 + r * Math.cos((a * Math.PI) / 180)
            const cy = 42 + r * Math.sin((a * Math.PI) / 180)
            const petals = [0, 72, 144, 216, 288]
            const fill = a % 120 === 0 ? BLOOM : BLOOM2
            return (
              <g key={`fl${a}`}>
                {petals.map((pa) => (
                  <circle
                    key={`p${a}-${pa}`}
                    cx={cx + 4 * Math.cos((pa * Math.PI) / 180)}
                    cy={cy + 4 * Math.sin((pa * Math.PI) / 180)}
                    r="3.2"
                    fill={fill}
                    stroke={BLOOM_D}
                    strokeWidth="1"
                  />
                ))}
                <circle cx={cx} cy={cy} r="2.4" fill={SUN} stroke={SUN_D} strokeWidth="1" />
              </g>
            )
          })}
        </svg>
      )
    },
  },

  /* 4 ── Half-moon (fanlight) window ────────────────────────── */
  {
    kind: 'window-half-moon-b',
    label: 'Half-Moon Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 100,
    h: 64,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 100 64">
        {/* semicircle frame */}
        <path
          d="M8 54 A42 42 0 0 1 92 54 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* glass */}
        <path d="M16 54 A34 34 0 0 1 84 54 Z" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        {/* radiating muntins (sunburst) */}
        <line x1="50" y1="54" x2="50" y2="20" stroke={dark(p.color)} strokeWidth="2.5" />
        <line x1="50" y1="54" x2="26" y2="30" stroke={dark(p.color)} strokeWidth="2.5" />
        <line x1="50" y1="54" x2="74" y2="30" stroke={dark(p.color)} strokeWidth="2.5" />
        <line x1="50" y1="54" x2="20" y2="46" stroke={dark(p.color)} strokeWidth="2.5" />
        <line x1="50" y1="54" x2="80" y2="46" stroke={dark(p.color)} strokeWidth="2.5" />
        {/* little sun hub */}
        <circle cx="50" cy="50" r="7" fill={SUN} stroke={SUN_D} strokeWidth="2" />
        {/* sill */}
        <rect x="6" y="52" width="88" height="9" rx="4.5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 5 ── Dutch door (split, top open) ───────────────────────── */
  {
    kind: 'door-dutch-b',
    label: 'Dutch Door',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 74,
    h: 130,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 74 130">
        {/* casing */}
        <rect x="6" y="6" width="62" height="120" rx="9" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="3" />
        {/* open sky behind the top half */}
        <rect x="14" y="12" width="46" height="52" rx="6" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <ellipse cx="30" cy="30" rx="9" ry="4.5" fill={CLOUD} stroke={CLOUD_D} strokeWidth="1.5" />
        <circle cx="48" cy="26" r="6" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        {/* lower (closed) door half */}
        <rect x="14" y="66" width="46" height="60" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="21" y="74" width="32" height="44" rx="5" fill={deep(p.color)} strokeWidth="0" opacity="0.5" />
        {/* split rail (top of lower half) */}
        <rect x="12" y="62" width="50" height="7" rx="3.5" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
        {/* little potted plant resting on the ledge */}
        <rect x="38" y="50" width="14" height="12" rx="2" fill={POT} stroke={POT_D} strokeWidth="1.5" />
        <circle cx="42" cy="48" r="4" fill={LEAF} stroke={LEAF_D} strokeWidth="1.5" />
        <circle cx="48" cy="48" r="4" fill={LEAF} stroke={LEAF_D} strokeWidth="1.5" />
        {/* knobs (one per half) */}
        <circle cx="52" cy="40" r="3.5" fill={KNOB} stroke={KNOB_D} strokeWidth="1.5" />
        <circle cx="52" cy="96" r="4" fill={KNOB} stroke={KNOB_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 6 ── Glass patio sliding door ───────────────────────────── */
  {
    kind: 'door-patio-b',
    label: 'Patio Door',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 112,
    h: 132,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 112 132">
        {/* outer frame */}
        <rect x="6" y="6" width="100" height="122" rx="9" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* left fixed glass */}
        <rect x="13" y="13" width="42" height="108" rx="5" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        {/* right sliding glass */}
        <rect x="57" y="13" width="42" height="108" rx="5" fill={GLASS} stroke={GLASS_D} strokeWidth="2" />
        {/* garden view through the glass */}
        <path d="M13 92 Q34 80 55 92 L55 121 L13 121 Z" fill={HILL} stroke={HILL_D} strokeWidth="2" />
        <path d="M57 96 Q78 86 99 96 L99 121 L57 121 Z" fill={HILL2} stroke={HILL_D} strokeWidth="2" />
        <circle cx="30" cy="34" r="8" fill={SUN} stroke={SUN_D} strokeWidth="2" />
        <ellipse cx="78" cy="40" rx="11" ry="5" fill={CLOUD} stroke={CLOUD_D} strokeWidth="1.5" />
        {/* a flower in the garden */}
        <line x1="42" y1="110" x2="42" y2="100" stroke={LEAF_D} strokeWidth="2" />
        <circle cx="42" cy="98" r="4" fill={BLOOM} stroke={BLOOM_D} strokeWidth="1.5" />
        {/* central sliding rails */}
        <rect x="52" y="13" width="6" height="108" rx="3" fill={dark(p.color)} opacity="0.7" />
        {/* sliding handle */}
        <rect x="61" y="58" width="6" height="20" rx="3" fill={KNOB} stroke={KNOB_D} strokeWidth="2" />
        {/* threshold track */}
        <rect x="8" y="121" width="96" height="6" rx="3" fill={dark(p.color)} opacity="0.6" />
      </svg>
    ),
  },

  /* 7 ── Curtained window, drawn open ───────────────────────── */
  {
    kind: 'window-curtains-open-b',
    label: 'Open Curtains',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 92,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 92 96">
        {/* window frame behind */}
        <rect x="18" y="16" width="56" height="60" rx="9" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="3" />
        {/* glass + view */}
        <rect x="25" y="23" width="42" height="46" rx="5" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <circle cx="56" cy="34" r="7" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        <ellipse cx="38" cy="36" rx="9" ry="4.5" fill={CLOUD} stroke={CLOUD_D} strokeWidth="1.5" />
        <path d="M25 56 Q40 48 53 56 Q60 52 67 56 L67 69 L25 69 Z" fill={HILL} stroke={HILL_D} strokeWidth="1.5" />
        <line x1="46" y1="23" x2="46" y2="69" stroke={dark(p.color)} strokeWidth="2" />
        {/* curtain rod */}
        <rect x="6" y="10" width="80" height="6" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <circle cx="7" cy="13" r="4" fill={KNOB} stroke={KNOB_D} strokeWidth="1.5" />
        <circle cx="85" cy="13" r="4" fill={KNOB} stroke={KNOB_D} strokeWidth="1.5" />
        {/* left swag, tied back */}
        <path
          d="M10 14 Q4 40 12 60 Q22 52 16 70 Q34 56 22 14 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* right swag, tied back */}
        <path
          d="M82 14 Q88 40 80 60 Q70 52 76 70 Q58 56 70 14 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* tieback bands */}
        <rect x="11" y="44" width="11" height="6" rx="3" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        <rect x="70" y="44" width="11" height="6" rx="3" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        {/* valance pelmet */}
        <path d="M14 14 Q46 26 78 14 L78 24 Q46 32 14 24 Z" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2" opacity="0.85" strokeLinejoin="round" />
        {/* sill */}
        <rect x="14" y="72" width="64" height="10" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 8 ── Shutters window (open + heart cut-outs) ────────────── */
  {
    kind: 'window-shutters-heart-b',
    label: 'Shutters Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 100,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 100 92">
        {/* glass behind */}
        <rect x="32" y="14" width="36" height="60" rx="5" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <circle cx="58" cy="26" r="6" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        <line x1="50" y1="14" x2="50" y2="74" stroke={SKY_D} strokeWidth="2" />
        <line x1="32" y1="44" x2="68" y2="44" stroke={SKY_D} strokeWidth="2" />
        {/* left shutter */}
        <rect x="8" y="12" width="24" height="64" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* right shutter */}
        <rect x="68" y="12" width="24" height="64" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* louver slats */}
        {[22, 30, 38, 54, 62, 70].map((y) => (
          <line key={`l${y}`} x1="12" y1={y} x2="28" y2={y} stroke={dark(p.color)} strokeWidth="2" opacity="0.55" />
        ))}
        {[22, 30, 38, 54, 62, 70].map((y) => (
          <line key={`r${y}`} x1="72" y1={y} x2="88" y2={y} stroke={dark(p.color)} strokeWidth="2" opacity="0.55" />
        ))}
        {/* cute heart cut-outs */}
        <path d="M20 46 Q16 42 18 49 Q20 52 24 49 Q26 42 22 46 Q21 47 20 46 Z" fill={SILL} stroke={SILL_D} strokeWidth="1.2" />
        <path d="M80 46 Q76 42 78 49 Q80 52 84 49 Q86 42 82 46 Q81 47 80 46 Z" fill={SILL} stroke={SILL_D} strokeWidth="1.2" />
        {/* sill */}
        <rect x="6" y="74" width="88" height="10" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 9 ── Window with window-box flowers ─────────────────────── */
  {
    kind: 'window-flowerbox-b',
    label: 'Flower Box Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 92,
    h: 104,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 92 104">
        {/* frame */}
        <rect x="14" y="8" width="64" height="66" rx="10" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* glass + view */}
        <rect x="22" y="16" width="48" height="50" rx="5" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <circle cx="58" cy="28" r="7" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        <ellipse cx="36" cy="30" rx="9" ry="4.5" fill={CLOUD} stroke={CLOUD_D} strokeWidth="1.5" />
        <line x1="46" y1="16" x2="46" y2="66" stroke={dark(p.color)} strokeWidth="2.5" />
        <line x1="22" y1="41" x2="70" y2="41" stroke={dark(p.color)} strokeWidth="2.5" />
        {/* window box planter */}
        <path d="M8 78 L84 78 L80 98 L12 98 Z" fill={POT} stroke={POT_D} strokeWidth="3" strokeLinejoin="round" />
        <rect x="8" y="74" width="76" height="7" rx="3" fill={lite(POT)} stroke={POT_D} strokeWidth="2" />
        {/* trailing leaves */}
        <path d="M20 80 Q16 90 22 96" fill="none" stroke={LEAF_D} strokeWidth="2.5" />
        <path d="M64 80 Q70 90 64 96" fill="none" stroke={LEAF_D} strokeWidth="2.5" />
        {/* a row of flowers */}
        {[
          { x: 22, c: BLOOM },
          { x: 38, c: BLOOM2 },
          { x: 54, c: CURTAIN },
          { x: 70, c: BLOOM2 },
        ].map((fb) => (
          <g key={`box${fb.x}`}>
            <line x1={fb.x} y1="78" x2={fb.x} y2="70" stroke={LEAF_D} strokeWidth="2" />
            {[0, 72, 144, 216, 288].map((pa) => (
              <circle
                key={`bp${fb.x}-${pa}`}
                cx={fb.x + 3.4 * Math.cos((pa * Math.PI) / 180)}
                cy={66 + 3.4 * Math.sin((pa * Math.PI) / 180)}
                r="2.8"
                fill={fb.c}
                stroke={BLOOM_D}
                strokeWidth="0.9"
              />
            ))}
            <circle cx={fb.x} cy="66" r="2" fill={SUN} stroke={SUN_D} strokeWidth="0.8" />
          </g>
        ))}
      </svg>
    ),
  },

  /* 10 ── Attic gable window ────────────────────────────────── */
  {
    kind: 'window-attic-gable-b',
    label: 'Attic Gable',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 96,
    h: 100,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 96 100">
        {/* gable peak roof */}
        <path
          d="M48 6 L90 46 L82 54 L48 24 L14 54 L6 46 Z"
          fill={lite(p.color)}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* triangular gable wall */}
        <path d="M48 22 L80 52 L80 86 L16 86 L16 52 Z" fill={p.color} stroke={dark(p.color)} strokeWidth="3" strokeLinejoin="round" />
        {/* round attic window */}
        <circle cx="48" cy="58" r="18" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        <circle cx="48" cy="58" r="13" fill={NIGHT} stroke={NIGHT_D} strokeWidth="2" />
        {/* moon + stars in the night attic glass */}
        <circle cx="52" cy="55" r="6" fill={MOON} stroke={MOON_D} strokeWidth="1.5" />
        <circle cx="55" cy="54" r="5" fill={NIGHT} />
        <polygon points="42,62 43,65 46,65 43.5,67 44.5,70 42,68 39.5,70 40.5,67 38,65 41,65" fill={STAR} />
        <circle cx="40" cy="52" r="1.3" fill={STAR} />
        {/* muntin cross */}
        <line x1="48" y1="45" x2="48" y2="71" stroke={dark(p.color)} strokeWidth="1.8" opacity="0.7" />
        <line x1="35" y1="58" x2="61" y2="58" stroke={dark(p.color)} strokeWidth="1.8" opacity="0.7" />
        {/* siding plank lines */}
        <line x1="16" y1="74" x2="80" y2="74" stroke={dark(p.color)} strokeWidth="1.5" opacity="0.4" />
        {/* base ledge */}
        <rect x="12" y="84" width="72" height="9" rx="4.5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 11 ── Heart-shaped window ───────────────────────────────── */
  {
    kind: 'window-heart-b',
    label: 'Heart Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e7a6c4',
    w: 80,
    h: 80,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 80 80">
        {/* heart frame */}
        <path
          d="M40 70 C8 46 8 20 24 16 C34 13 40 22 40 28 C40 22 46 13 56 16 C72 20 72 46 40 70 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* inner glass heart */}
        <path
          d="M40 60 C18 43 18 26 28 23 C35 21 40 27 40 31 C40 27 45 21 52 23 C62 26 62 43 40 60 Z"
          fill={SKY}
          stroke={SKY_D}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* sky scene inside */}
        <circle cx="50" cy="34" r="5" fill={SUN} stroke={SUN_D} strokeWidth="1.2" />
        <ellipse cx="32" cy="38" rx="7" ry="3.5" fill={CLOUD} stroke={CLOUD_D} strokeWidth="1.2" />
        <path d="M24 46 Q40 40 56 46 L56 54 Q40 50 24 54 Z" fill={HILL} stroke={HILL_D} strokeWidth="1.2" />
        {/* little hanging hook */}
        <circle cx="40" cy="12" r="2.4" fill={KNOB} stroke={KNOB_D} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 12 ── Cottage casement (diamond panes) ──────────────────── */
  {
    kind: 'window-cottage-diamond-b',
    label: 'Cottage Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 84,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 84 92">
        {/* frame */}
        <rect x="10" y="10" width="64" height="64" rx="10" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* glass */}
        <rect x="18" y="18" width="48" height="48" rx="5" fill={GLASS} stroke={GLASS_D} strokeWidth="2" />
        {/* diamond lattice */}
        <line x1="18" y1="34" x2="34" y2="18" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        <line x1="18" y1="50" x2="50" y2="18" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        <line x1="18" y1="66" x2="66" y2="18" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        <line x1="34" y1="66" x2="66" y2="34" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        <line x1="50" y1="66" x2="66" y2="50" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        <line x1="18" y1="50" x2="34" y2="66" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        <line x1="18" y1="34" x2="50" y2="66" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        <line x1="18" y1="18" x2="66" y2="66" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        <line x1="34" y1="18" x2="66" y2="50" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        <line x1="50" y1="18" x2="66" y2="34" stroke={dark(p.color)} strokeWidth="1.6" opacity="0.6" />
        {/* centre mullion */}
        <line x1="42" y1="18" x2="42" y2="66" stroke={dark(p.color)} strokeWidth="2.5" />
        {/* heart latch */}
        <circle cx="42" cy="42" r="4" fill={CURTAIN} stroke={CURTAIN_D} strokeWidth="1.5" />
        {/* sill with two pots */}
        <rect x="6" y="70" width="72" height="11" rx="5.5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
        <rect x="16" y="62" width="12" height="9" rx="2" fill={POT} stroke={POT_D} strokeWidth="1.5" />
        <circle cx="22" cy="60" r="4" fill={LEAF} stroke={LEAF_D} strokeWidth="1.2" />
        <rect x="56" y="62" width="12" height="9" rx="2" fill={POT} stroke={POT_D} strokeWidth="1.5" />
        <circle cx="62" cy="60" r="4" fill={BLOOM} stroke={BLOOM_D} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 13 ── Round porthole with bow ───────────────────────────── */
  {
    kind: 'window-bow-porthole-b',
    label: 'Bow Porthole',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 78,
    h: 86,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 78 86">
        {/* outer ring */}
        <circle cx="39" cy="44" r="33" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        <circle cx="39" cy="44" r="33" fill="none" stroke={lite(p.color)} strokeWidth="2" opacity="0.5" />
        {/* glass + sky */}
        <circle cx="39" cy="44" r="23" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        {/* sweet scene: hot-air balloon */}
        <ellipse cx="39" cy="40" rx="8" ry="9" fill={BLOOM} stroke={BLOOM_D} strokeWidth="1.5" />
        <path d="M34 47 L44 47 L42 51 L36 51 Z" fill={WOOD} stroke={WOOD_D} strokeWidth="1.2" />
        <line x1="35" y1="48" x2="36" y2="51" stroke={WOOD_D} strokeWidth="1" />
        <line x1="43" y1="48" x2="42" y2="51" stroke={WOOD_D} strokeWidth="1" />
        <ellipse cx="24" cy="52" rx="6" ry="3" fill={CLOUD} stroke={CLOUD_D} strokeWidth="1.2" />
        {/* rivets */}
        <circle cx="39" cy="13" r="2.2" fill={KNOB} stroke={KNOB_D} strokeWidth="1" />
        <circle cx="69" cy="44" r="2.2" fill={KNOB} stroke={KNOB_D} strokeWidth="1" />
        <circle cx="9" cy="44" r="2.2" fill={KNOB} stroke={KNOB_D} strokeWidth="1" />
        {/* cute bow on top */}
        <path d="M39 10 L30 4 Q26 9 30 14 Z" fill={CURTAIN} stroke={CURTAIN_D} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M39 10 L48 4 Q52 9 48 14 Z" fill={CURTAIN} stroke={CURTAIN_D} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="39" cy="9" r="3" fill={SUN} stroke={SUN_D} strokeWidth="1.2" />
      </svg>
    ),
  },

  /* 14 ── Cuckoo-clock style peaked window ──────────────────── */
  {
    kind: 'window-cuckoo-b',
    label: 'Peaked Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 84,
    h: 102,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 84 102">
        {/* peaked roof */}
        <path d="M42 6 L76 36 L66 42 L42 22 L18 42 L8 36 Z" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="3" strokeLinejoin="round" />
        {/* scalloped eave trim */}
        {[16, 28, 40, 52, 64].map((x) => (
          <circle key={`sc${x}`} cx={x} cy="42" r="4" fill={p.color} stroke={dark(p.color)} strokeWidth="1.5" />
        ))}
        {/* body frame */}
        <rect x="14" y="40" width="56" height="50" rx="8" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* glass */}
        <rect x="22" y="48" width="40" height="34" rx="5" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <line x1="42" y1="48" x2="42" y2="82" stroke={dark(p.color)} strokeWidth="2" />
        <line x1="22" y1="65" x2="62" y2="65" stroke={dark(p.color)} strokeWidth="2" />
        {/* little bird poking out */}
        <ellipse cx="42" cy="58" rx="5" ry="4" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        <circle cx="45" cy="57" r="1.2" fill={NIGHT} />
        <polygon points="46,58 50,57 46,60" fill={POT} stroke={POT_D} strokeWidth="0.8" />
        {/* pendulum / pinecone weight */}
        <line x1="42" y1="90" x2="42" y2="98" stroke={WOOD_D} strokeWidth="2" />
        <circle cx="42" cy="100" r="3" fill={WOOD} stroke={WOOD_D} strokeWidth="1.2" />
        {/* sill */}
        <rect x="10" y="86" width="64" height="9" rx="4.5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 15 ── Tall arched garden door (single, glass top) ──────── */
  {
    kind: 'door-garden-arch-b',
    label: 'Garden Door',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 76,
    h: 132,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 76 132">
        {/* arched casing */}
        <path
          d="M8 128 L8 40 A30 30 0 0 1 68 40 L68 128 Z"
          fill={lite(p.color)}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* arched slab */}
        <path
          d="M14 126 L14 42 A24 24 0 0 1 62 42 L62 126 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* glass arch (top half) */}
        <path d="M20 44 A18 18 0 0 1 56 44 L56 66 L20 66 Z" fill={SKY} stroke={SKY_D} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="46" cy="50" r="5" fill={SUN} stroke={SUN_D} strokeWidth="1.2" />
        <path d="M20 44 A18 18 0 0 1 56 44" fill="none" stroke={dark(p.color)} strokeWidth="2" />
        <line x1="38" y1="26" x2="38" y2="66" stroke={dark(p.color)} strokeWidth="2" />
        <line x1="20" y1="55" x2="56" y2="55" stroke={dark(p.color)} strokeWidth="2" />
        {/* lower recessed panel */}
        <rect x="22" y="74" width="32" height="44" rx="6" fill={deep(p.color)} strokeWidth="0" opacity="0.5" />
        {/* climbing vine up the casing */}
        <path d="M68 120 Q60 100 66 80 Q60 64 66 48" fill="none" stroke={LEAF_D} strokeWidth="2.5" />
        <circle cx="64" cy="96" r="3" fill={LEAF} stroke={LEAF_D} strokeWidth="1" />
        <circle cx="67" cy="72" r="3" fill={BLOOM} stroke={BLOOM_D} strokeWidth="1" />
        <circle cx="64" cy="56" r="3" fill={LEAF} stroke={LEAF_D} strokeWidth="1" />
        {/* knob */}
        <circle cx="26" cy="92" r="4" fill={KNOB} stroke={KNOB_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 16 ── Triple bay sky window (panorama) ──────────────────── */
  {
    kind: 'window-triptych-b',
    label: 'Triptych Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 124,
    h: 90,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 124 90">
        {/* outer frame */}
        <rect x="6" y="10" width="112" height="64" rx="11" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* three glass panes */}
        <rect x="14" y="18" width="28" height="48" rx="5" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <rect x="48" y="18" width="28" height="48" rx="5" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <rect x="82" y="18" width="28" height="48" rx="5" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        {/* continuous landscape across panes */}
        <path d="M14 52 Q28 42 42 52 L42 66 L14 66 Z" fill={HILL2} stroke={HILL_D} strokeWidth="1.5" />
        <path d="M48 50 Q62 40 76 50 L76 66 L48 66 Z" fill={HILL} stroke={HILL_D} strokeWidth="1.5" />
        <path d="M82 52 Q96 42 110 52 L110 66 L82 66 Z" fill={HILL2} stroke={HILL_D} strokeWidth="1.5" />
        {/* sun + moon across the day */}
        <circle cx="30" cy="30" r="6" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        <ellipse cx="62" cy="30" rx="9" ry="4.5" fill={CLOUD} stroke={CLOUD_D} strokeWidth="1.5" />
        <circle cx="96" cy="30" r="3" fill={BLOOM} stroke={BLOOM_D} strokeWidth="1.2" />
        <line x1="96" y1="40" x2="96" y2="33" stroke={LEAF_D} strokeWidth="1.5" />
        {/* mullions */}
        <line x1="45" y1="14" x2="45" y2="70" stroke={dark(p.color)} strokeWidth="3" />
        <line x1="79" y1="14" x2="79" y2="70" stroke={dark(p.color)} strokeWidth="3" />
        {/* sill */}
        <rect x="2" y="70" width="120" height="11" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },
]
