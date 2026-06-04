import type { RoomStickerDef } from '@/decorate/roomKit'

/**
 * WINDOWS — recolorable "Bluey-ish" flat-vector window & door stickers.
 * The MAIN body (frame / sash / door slab / arch) uses p.color; secondary
 * accents (glass, sky, sills, knobs, curtains) are fixed warm/cool tones.
 * Default surface is 'wall' — windows hang, but doors/archways are floor-
 * anchored where noted so they "sit" on the floor. A thin darker outline
 * (a darker shade of the fill) gives gentle definition.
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
const SKY = '#bfe6f5'
const SKY_D = '#9fd2e6'
const SUN = '#f7c948'
const SUN_D = '#e0a92e'
const CLOUD = '#fff8ef'
const CLOUD_D = '#e6ddcf'
const GLASS = '#d8f0f7'
const GLASS_D = '#b9dde8'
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
const CURTAIN = '#e7a6c4'
const CURTAIN_D = '#cf83a8'
const PANE = '#ffffff'

export const WINDOWS: RoomStickerDef[] = [
  /* 1 ── Sunny window ───────────────────────────────────────── */
  {
    kind: 'window-sunny',
    label: 'Sunny Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 80,
    h: 90,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 80 90">
        {/* frame */}
        <rect x="8" y="8" width="64" height="68" rx="11" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* glass + sky */}
        <rect x="17" y="17" width="46" height="50" rx="6" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        {/* sun */}
        <circle cx="50" cy="32" r="9" fill={SUN} stroke={SUN_D} strokeWidth="2" />
        {/* cloud */}
        <ellipse cx="29" cy="50" rx="13" ry="7" fill={CLOUD} stroke={CLOUD_D} strokeWidth="2" />
        <ellipse cx="38" cy="47" rx="8" ry="6" fill={CLOUD} stroke={CLOUD_D} strokeWidth="2" />
        {/* muntins */}
        <line x1="40" y1="17" x2="40" y2="67" stroke={dark(p.color)} strokeWidth="3" />
        <line x1="17" y1="42" x2="63" y2="42" stroke={dark(p.color)} strokeWidth="3" />
        {/* sill */}
        <rect x="4" y="72" width="72" height="10" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 2 ── Window with curtains ───────────────────────────────── */
  {
    kind: 'window-curtains',
    label: 'Curtained Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#5aa6c4',
    w: 84,
    h: 92,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 84 92">
        {/* frame */}
        <rect x="12" y="12" width="60" height="64" rx="10" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* glass */}
        <rect x="20" y="20" width="44" height="48" rx="5" fill={GLASS} stroke={GLASS_D} strokeWidth="2" />
        <line x1="42" y1="20" x2="42" y2="68" stroke={dark(p.color)} strokeWidth="2.5" />
        {/* curtain rod */}
        <rect x="6" y="8" width="72" height="6" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        <circle cx="7" cy="11" r="4" fill={KNOB} stroke={KNOB_D} strokeWidth="1.5" />
        <circle cx="77" cy="11" r="4" fill={KNOB} stroke={KNOB_D} strokeWidth="1.5" />
        {/* left curtain */}
        <path
          d="M10 13 Q14 40 9 60 Q18 56 22 60 Q19 38 24 13 Z"
          fill={CURTAIN}
          stroke={CURTAIN_D}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* right curtain */}
        <path
          d="M74 13 Q70 40 75 60 Q66 56 62 60 Q65 38 60 13 Z"
          fill={CURTAIN}
          stroke={CURTAIN_D}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* sill */}
        <rect x="8" y="72" width="68" height="10" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 3 ── Round porthole window ──────────────────────────────── */
  {
    kind: 'window-porthole',
    label: 'Porthole',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 76,
    h: 76,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 76 76">
        {/* outer ring */}
        <circle cx="38" cy="38" r="32" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        <circle cx="38" cy="38" r="32" fill="none" stroke={lite(p.color)} strokeWidth="2" opacity="0.5" />
        {/* glass */}
        <circle cx="38" cy="38" r="22" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        {/* horizon / sea */}
        <path d="M16 42 A22 22 0 0 0 60 42 L60 60 L16 60 Z" fill={HILL2} stroke={HILL_D} strokeWidth="2" />
        {/* little sailboat */}
        <polygon points="38,28 38,38 30,38" fill={PANE} stroke={GLASS_D} strokeWidth="1.5" />
        <path d="M30 38 L46 38 L43 41 L33 41 Z" fill={WOOD} stroke={WOOD_D} strokeWidth="1.5" />
        {/* rivets */}
        <circle cx="38" cy="10" r="2.4" fill={KNOB} stroke={KNOB_D} strokeWidth="1" />
        <circle cx="66" cy="38" r="2.4" fill={KNOB} stroke={KNOB_D} strokeWidth="1" />
        <circle cx="38" cy="66" r="2.4" fill={KNOB} stroke={KNOB_D} strokeWidth="1" />
        <circle cx="10" cy="38" r="2.4" fill={KNOB} stroke={KNOB_D} strokeWidth="1" />
      </svg>
    ),
  },

  /* 4 ── Arched window ──────────────────────────────────────── */
  {
    kind: 'window-arched',
    label: 'Arched Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#b99fd6',
    w: 74,
    h: 96,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 74 96">
        {/* frame: rounded-top arch */}
        <path
          d="M12 44 A25 25 0 0 1 62 44 L62 80 L12 80 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* glass */}
        <path
          d="M20 44 A17 17 0 0 1 54 44 L54 72 L20 72 Z"
          fill={GLASS}
          stroke={GLASS_D}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* muntins */}
        <line x1="37" y1="27" x2="37" y2="72" stroke={dark(p.color)} strokeWidth="2.5" />
        <line x1="20" y1="56" x2="54" y2="56" stroke={dark(p.color)} strokeWidth="2.5" />
        <path d="M20 44 A17 17 0 0 1 54 44" fill="none" stroke={dark(p.color)} strokeWidth="2.5" />
        {/* keystone */}
        <rect x="32" y="14" width="10" height="9" rx="3" fill={SILL} stroke={SILL_D} strokeWidth="2" />
        {/* sill */}
        <rect x="6" y="76" width="62" height="10" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 5 ── Single door ────────────────────────────────────────── */
  {
    kind: 'door-single',
    label: 'Door',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 70,
    h: 130,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 70 130">
        {/* casing */}
        <rect x="6" y="6" width="58" height="120" rx="9" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="3" />
        {/* slab */}
        <rect x="14" y="12" width="42" height="114" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* upper panel */}
        <rect x="21" y="20" width="28" height="44" rx="5" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2" opacity="0.55" />
        {/* lower panel */}
        <rect x="21" y="72" width="28" height="46" rx="5" fill={deep(p.color)} stroke={dark(p.color)} strokeWidth="2" opacity="0.55" />
        {/* knob */}
        <circle cx="49" cy="72" r="4.5" fill={KNOB} stroke={KNOB_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 6 ── Double door ────────────────────────────────────────── */
  {
    kind: 'door-double',
    label: 'Double Door',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 100,
    h: 130,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 100 130">
        {/* casing */}
        <rect x="6" y="6" width="88" height="120" rx="9" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="3" />
        {/* left slab */}
        <rect x="13" y="12" width="36" height="114" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* right slab */}
        <rect x="51" y="12" width="36" height="114" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* panels */}
        <rect x="19" y="20" width="24" height="40" rx="4" fill={deep(p.color)} strokeWidth="0" opacity="0.5" />
        <rect x="19" y="70" width="24" height="48" rx="4" fill={deep(p.color)} strokeWidth="0" opacity="0.5" />
        <rect x="57" y="20" width="24" height="40" rx="4" fill={deep(p.color)} strokeWidth="0" opacity="0.5" />
        <rect x="57" y="70" width="24" height="48" rx="4" fill={deep(p.color)} strokeWidth="0" opacity="0.5" />
        {/* knobs in the middle */}
        <circle cx="44" cy="70" r="4" fill={KNOB} stroke={KNOB_D} strokeWidth="2" />
        <circle cx="56" cy="70" r="4" fill={KNOB} stroke={KNOB_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 7 ── Archway ────────────────────────────────────────────── */
  {
    kind: 'archway',
    label: 'Archway',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fbe7cf',
    w: 110,
    h: 130,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 110 130">
        {/* wall block with arched cut-out */}
        <path
          d="M8 124 L8 12 Q8 6 14 6 L96 6 Q102 6 102 12 L102 124 L80 124 L80 54
             A25 25 0 0 0 30 54 L30 124 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* inner shadow of the opening */}
        <path
          d="M34 124 L34 54 A21 21 0 0 1 76 54 L76 124"
          fill="none"
          stroke={dark(p.color)}
          strokeWidth="2.5"
          opacity="0.6"
        />
        {/* floor view through the arch */}
        <path d="M34 110 L76 110 L76 124 L34 124 Z" fill={WOOD} stroke={WOOD_D} strokeWidth="2" opacity="0.7" />
        {/* keystone */}
        <rect x="49" y="22" width="12" height="12" rx="3" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2" />
      </svg>
    ),
  },

  /* 8 ── French doors ───────────────────────────────────────── */
  {
    kind: 'door-french',
    label: 'French Doors',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#fff3e0',
    w: 104,
    h: 132,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 104 132">
        {/* casing */}
        <rect x="6" y="6" width="92" height="122" rx="9" fill={SILL} stroke={SILL_D} strokeWidth="3" />
        {/* left glazed door */}
        <rect x="13" y="12" width="38" height="114" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* right glazed door */}
        <rect x="53" y="12" width="38" height="114" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* glass panes left */}
        <rect x="19" y="18" width="26" height="100" rx="4" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        {/* glass panes right */}
        <rect x="59" y="18" width="26" height="100" rx="4" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        {/* sun peeking */}
        <circle cx="32" cy="34" r="6" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        {/* muntin grid */}
        <line x1="32" y1="18" x2="32" y2="118" stroke={dark(p.color)} strokeWidth="2" />
        <line x1="19" y1="51" x2="45" y2="51" stroke={dark(p.color)} strokeWidth="2" />
        <line x1="19" y1="84" x2="45" y2="84" stroke={dark(p.color)} strokeWidth="2" />
        <line x1="72" y1="18" x2="72" y2="118" stroke={dark(p.color)} strokeWidth="2" />
        <line x1="59" y1="51" x2="85" y2="51" stroke={dark(p.color)} strokeWidth="2" />
        <line x1="59" y1="84" x2="85" y2="84" stroke={dark(p.color)} strokeWidth="2" />
        {/* handles */}
        <circle cx="46" cy="68" r="3.5" fill={KNOB} stroke={KNOB_D} strokeWidth="1.5" />
        <circle cx="58" cy="68" r="3.5" fill={KNOB} stroke={KNOB_D} strokeWidth="1.5" />
      </svg>
    ),
  },

  /* 9 ── Barn door ──────────────────────────────────────────── */
  {
    kind: 'door-barn',
    label: 'Barn Door',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#d6604d',
    w: 96,
    h: 128,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 96 128">
        {/* sliding rail */}
        <rect x="6" y="8" width="84" height="6" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
        {/* hangers */}
        <rect x="26" y="11" width="6" height="8" rx="2" fill={WOOD_D} />
        <rect x="64" y="11" width="6" height="8" rx="2" fill={WOOD_D} />
        {/* slab */}
        <rect x="10" y="16" width="76" height="108" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* plank seams */}
        <line x1="29" y1="20" x2="29" y2="120" stroke={dark(p.color)} strokeWidth="2" opacity="0.5" />
        <line x1="48" y1="20" x2="48" y2="120" stroke={dark(p.color)} strokeWidth="2" opacity="0.5" />
        <line x1="67" y1="20" x2="67" y2="120" stroke={dark(p.color)} strokeWidth="2" opacity="0.5" />
        {/* Z-brace */}
        <line x1="14" y1="40" x2="82" y2="40" stroke={lite(p.color)} strokeWidth="4" />
        <line x1="14" y1="100" x2="82" y2="100" stroke={lite(p.color)} strokeWidth="4" />
        <line x1="16" y1="98" x2="80" y2="42" stroke={lite(p.color)} strokeWidth="4" />
        {/* handle */}
        <rect x="74" y="62" width="6" height="20" rx="3" fill={WOOD} stroke={WOOD_D} strokeWidth="2" />
      </svg>
    ),
  },

  /* 10 ── Cat flap ──────────────────────────────────────────── */
  {
    kind: 'door-cat-flap',
    label: 'Cat Flap',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 64,
    h: 70,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 64 70">
        {/* bit of door slab */}
        <rect x="6" y="2" width="52" height="64" rx="7" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* flap frame */}
        <rect x="18" y="26" width="28" height="30" rx="6" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* the swinging flap */}
        <rect x="22" y="30" width="20" height="22" rx="4" fill={SILL} stroke={SILL_D} strokeWidth="2" />
        {/* hinge line */}
        <line x1="22" y1="31" x2="42" y2="31" stroke={dark(p.color)} strokeWidth="2.5" />
        {/* little cat-ear cutout motif */}
        <polygon points="27,42 31,36 35,42" fill={CURTAIN} stroke={CURTAIN_D} strokeWidth="1.5" />
        <polygon points="33,42 37,36 41,42" fill={CURTAIN} stroke={CURTAIN_D} strokeWidth="1.5" />
        {/* knob above */}
        <circle cx="46" cy="18" r="3.5" fill={KNOB} stroke={KNOB_D} strokeWidth="1.5" />
      </svg>
    ),
  },

  /* 11 ── Skylight ──────────────────────────────────────────── */
  {
    kind: 'window-skylight',
    label: 'Skylight',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 90,
    h: 72,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 90 72">
        {/* angled roof frame (trapezoid) */}
        <polygon
          points="14,12 76,12 84,60 6,60"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* glass */}
        <polygon
          points="21,19 69,19 75,53 15,53"
          fill={SKY}
          stroke={SKY_D}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* stars + moon (night sky) */}
        <circle cx="34" cy="30" r="6" fill={CLOUD} stroke={CLOUD_D} strokeWidth="1.5" />
        <circle cx="37" cy="29" r="5" fill={SKY} />
        <polygon points="52,26 53.5,30 57.5,30 54.5,32.5 55.5,36.5 52,34 48.5,36.5 49.5,32.5 46.5,30 50.5,30" fill={STAR} />
        <circle cx="28" cy="44" r="1.6" fill={STAR} />
        <circle cx="62" cy="42" r="1.6" fill={STAR} />
        {/* center muntin */}
        <line x1="45" y1="19" x2="45" y2="53" stroke={dark(p.color)} strokeWidth="2.5" />
        {/* shine */}
        <line x1="26" y1="22" x2="20" y2="50" stroke={PANE} strokeWidth="3" opacity="0.4" />
      </svg>
    ),
  },

  /* 12 ── Picture window with view ──────────────────────────── */
  {
    kind: 'window-picture',
    label: 'Picture Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#e8806b',
    w: 110,
    h: 86,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 110 86">
        {/* wide frame */}
        <rect x="8" y="8" width="94" height="62" rx="11" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        {/* glass / sky */}
        <rect x="17" y="17" width="76" height="44" rx="6" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        {/* far hills */}
        <path d="M17 47 Q34 32 52 47 Q70 32 93 47 L93 61 L17 61 Z" fill={HILL2} stroke={HILL_D} strokeWidth="2" />
        {/* near hill */}
        <path d="M17 54 Q40 42 64 54 Q80 47 93 54 L93 61 L17 61 Z" fill={HILL} stroke={HILL_D} strokeWidth="2" />
        {/* sun */}
        <circle cx="76" cy="30" r="8" fill={SUN} stroke={SUN_D} strokeWidth="2" />
        {/* cloud */}
        <ellipse cx="36" cy="28" rx="11" ry="5.5" fill={CLOUD} stroke={CLOUD_D} strokeWidth="2" />
        {/* center mullion */}
        <line x1="55" y1="17" x2="55" y2="61" stroke={dark(p.color)} strokeWidth="3" />
        {/* sill */}
        <rect x="4" y="66" width="102" height="11" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 13 ── Bay window ────────────────────────────────────────── */
  {
    kind: 'window-bay',
    label: 'Bay Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#86c06a',
    w: 112,
    h: 86,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 112 86">
        {/* three angled frames */}
        <polygon points="6,22 30,12 30,68 6,72" fill={p.color} stroke={dark(p.color)} strokeWidth="3" strokeLinejoin="round" />
        <rect x="30" y="12" width="52" height="60" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="3" />
        <polygon points="82,12 106,22 106,72 82,68" fill={p.color} stroke={dark(p.color)} strokeWidth="3" strokeLinejoin="round" />
        {/* glass */}
        <polygon points="12,24 26,18 26,62 12,66" fill={GLASS} stroke={GLASS_D} strokeWidth="2" strokeLinejoin="round" />
        <rect x="37" y="19" width="38" height="46" rx="4" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <polygon points="86,18 100,24 100,66 86,62" fill={GLASS} stroke={GLASS_D} strokeWidth="2" strokeLinejoin="round" />
        {/* sun in center pane */}
        <circle cx="56" cy="34" r="7" fill={SUN} stroke={SUN_D} strokeWidth="1.5" />
        {/* center muntin */}
        <line x1="56" y1="19" x2="56" y2="65" stroke={dark(p.color)} strokeWidth="2.5" />
        {/* sill */}
        <rect x="2" y="70" width="108" height="10" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 14 ── Shuttered window ──────────────────────────────────── */
  {
    kind: 'window-shutters',
    label: 'Shuttered Window',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#4fb0a5',
    w: 96,
    h: 90,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 96 90">
        {/* glass behind */}
        <rect x="30" y="14" width="36" height="58" rx="5" fill={SKY} stroke={SKY_D} strokeWidth="2" />
        <line x1="48" y1="14" x2="48" y2="72" stroke={SKY_D} strokeWidth="2" />
        <line x1="30" y1="43" x2="66" y2="43" stroke={SKY_D} strokeWidth="2" />
        {/* left shutter */}
        <rect x="8" y="12" width="22" height="62" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* right shutter */}
        <rect x="66" y="12" width="22" height="62" rx="5" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* louver slats */}
        {[20, 28, 36, 44, 52, 60].map((y) => (
          <line key={`l${y}`} x1="12" y1={y} x2="26" y2={y} stroke={dark(p.color)} strokeWidth="2" opacity="0.6" />
        ))}
        {[20, 28, 36, 44, 52, 60].map((y) => (
          <line key={`r${y}`} x1="70" y1={y} x2="84" y2={y} stroke={dark(p.color)} strokeWidth="2" opacity="0.6" />
        ))}
        {/* sill */}
        <rect x="4" y="72" width="88" height="10" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 15 ── Stained-glass window ──────────────────────────────── */
  {
    kind: 'window-stained',
    label: 'Stained Glass',
    category: 'windows',
    surface: 'wall',
    recolorable: true,
    defaultColor: '#7a9bd6',
    w: 70,
    h: 98,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 70 98">
        {/* arched lead frame */}
        <path
          d="M10 46 A25 25 0 0 1 60 46 L60 84 L10 84 Z"
          fill={p.color}
          stroke={dark(p.color)}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* glass field */}
        <path
          d="M17 46 A18 18 0 0 1 53 46 L53 78 L17 78 Z"
          fill={NIGHT}
          stroke={NIGHT_D}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* colored panes */}
        <path d="M17 46 A18 18 0 0 1 35 28 L35 46 Z" fill={CURTAIN} stroke={NIGHT_D} strokeWidth="1.5" />
        <path d="M35 28 A18 18 0 0 1 53 46 L35 46 Z" fill={SUN} stroke={NIGHT_D} strokeWidth="1.5" />
        <rect x="17" y="46" width="18" height="16" fill={HILL} stroke={NIGHT_D} strokeWidth="1.5" />
        <rect x="35" y="46" width="18" height="16" fill={SKY} stroke={NIGHT_D} strokeWidth="1.5" />
        <rect x="17" y="62" width="18" height="16" fill={SUN} stroke={NIGHT_D} strokeWidth="1.5" />
        <rect x="35" y="62" width="18" height="16" fill={CURTAIN} stroke={NIGHT_D} strokeWidth="1.5" />
        {/* center rose */}
        <circle cx="35" cy="40" r="5" fill={GLASS} stroke={NIGHT_D} strokeWidth="1.5" />
        {/* sill */}
        <rect x="6" y="80" width="58" height="10" rx="5" fill={SILL} stroke={SILL_D} strokeWidth="2.5" />
      </svg>
    ),
  },

  /* 16 ── Saloon (swing) doors ──────────────────────────────── */
  {
    kind: 'door-saloon',
    label: 'Saloon Doors',
    category: 'windows',
    surface: 'floor',
    recolorable: true,
    defaultColor: '#c98a5e',
    w: 96,
    h: 124,
    render: (p) => (
      <svg width={p.w} height={p.h} viewBox="0 0 96 124">
        {/* top rail / header */}
        <rect x="8" y="8" width="80" height="10" rx="5" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* side jambs */}
        <rect x="8" y="8" width="10" height="110" rx="5" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        <rect x="78" y="8" width="10" height="110" rx="5" fill={lite(p.color)} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* left swing leaf (short, floating) */}
        <rect x="20" y="40" width="26" height="62" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* right swing leaf */}
        <rect x="50" y="40" width="26" height="62" rx="6" fill={p.color} stroke={dark(p.color)} strokeWidth="2.5" />
        {/* louver slats */}
        {[50, 58, 66, 74, 82, 90].map((y) => (
          <line key={`sl${y}`} x1="24" y1={y} x2="42" y2={y} stroke={dark(p.color)} strokeWidth="2" opacity="0.55" />
        ))}
        {[50, 58, 66, 74, 82, 90].map((y) => (
          <line key={`sr${y}`} x1="54" y1={y} x2="72" y2={y} stroke={dark(p.color)} strokeWidth="2" opacity="0.55" />
        ))}
        {/* floor line peeking under the doors */}
        <line x1="14" y1="116" x2="82" y2="116" stroke={WOOD_D} strokeWidth="2" opacity="0.4" />
      </svg>
    ),
  },
]
