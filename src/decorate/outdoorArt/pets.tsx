import type { OutdoorSticker } from '@/decorate/outdoorKit'

/**
 * "Pets & friendly farm" Hill stickers. Original SVG art only — no emoji.
 * Bottom-anchored: each piece's base sits near y=96, centred on x=50.
 * Boba (Bichon Frise) and Gizmo (Maltese) are hardcoded; the farm critters
 * recolour their main coat fill where it reads well.
 */
const OUT = '#3a2e1f'

export const PETS_OUT: OutdoorSticker[] = [
  // --- Boba: fluffy white-and-light-gray Bichon Frise, sitting ---
  {
    kind: 'pet-boba', label: 'Boba', category: 'pets', recolorable: false, base: 44,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* cloud-like fluffy body built from soft lumps */}
        <g fill="#ffffff" stroke={OUT} strokeWidth="1.5">
          <path d="M24 86 Q16 70 26 62 Q22 50 34 48 Q40 40 50 44 Q60 40 66 48 Q78 50 74 62 Q84 70 76 86 Z" />
        </g>
        {/* gray shading puffs on the body */}
        <circle cx="34" cy="74" r="9" fill="#d8dde2" />
        <circle cx="64" cy="76" r="8" fill="#d8dde2" />
        {/* fluffy head */}
        <circle cx="50" cy="38" r="22" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        <circle cx="38" cy="44" r="8" fill="#d8dde2" />
        <circle cx="62" cy="44" r="8" fill="#d8dde2" />
        {/* floppy fluffy ears */}
        <circle cx="27" cy="36" r="10" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        <circle cx="73" cy="36" r="10" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        {/* face */}
        <circle cx="43" cy="36" r="3" fill="#2a2a2a" />
        <circle cx="57" cy="36" r="3" fill="#2a2a2a" />
        <ellipse cx="50" cy="45" rx="4" ry="3" fill="#2a2a2a" />
        <path d="M50 48 Q46 52 42 50 M50 48 Q54 52 58 50" fill="none" stroke={OUT} strokeWidth="1.5" strokeLinecap="round" />
        {/* paws */}
        <ellipse cx="38" cy="90" rx="8" ry="6" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="62" cy="90" rx="8" ry="6" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },

  // --- Gizmo: silky pure-white Maltese with topknot, slightly smaller ---
  {
    kind: 'pet-gizmo', label: 'Gizmo', category: 'pets', recolorable: false, base: 40,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* long smooth body */}
        <path d="M28 88 Q22 64 34 58 Q44 50 50 52 Q56 50 66 58 Q78 64 72 88 Z" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        <path d="M42 66 Q50 62 58 66 L56 86 L44 86 Z" fill="#f4f5f7" />
        {/* head */}
        <ellipse cx="50" cy="40" rx="19" ry="18" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        {/* long silky ears framing the face */}
        <path d="M31 34 Q22 40 26 58 Q33 56 36 44 Z" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        <path d="M69 34 Q78 40 74 58 Q67 56 64 44 Z" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        {/* topknot tuft */}
        <ellipse cx="50" cy="22" rx="6" ry="7" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        <path d="M50 16 L50 22" stroke="#e7b3d2" strokeWidth="3" strokeLinecap="round" />
        {/* face */}
        <circle cx="43" cy="40" r="2.6" fill="#2a2a2a" />
        <circle cx="57" cy="40" r="2.6" fill="#2a2a2a" />
        <ellipse cx="50" cy="47" rx="3.2" ry="2.4" fill="#2a2a2a" />
        <path d="M50 49 Q47 52 44 51 M50 49 Q53 52 56 51" fill="none" stroke={OUT} strokeWidth="1.3" strokeLinecap="round" />
        {/* paws */}
        <ellipse cx="41" cy="90" rx="7" ry="5" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="59" cy="90" rx="7" ry="5" fill="#ffffff" stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },

  // --- Orange tabby cat, sitting ---
  {
    kind: 'pet-tabby', label: 'Tabby Cat', category: 'pets', recolorable: true, defaultColor: '#e0892f', base: 42,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* curled tail */}
        <path d="M74 84 Q90 80 86 64 Q82 56 76 62 Q82 68 78 76 Q72 80 70 84 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* body */}
        <path d="M30 90 Q26 60 50 58 Q74 60 70 90 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M44 88 L44 70 M50 88 L50 68 M56 88 L56 70" stroke="#b86a1f" strokeWidth="2" strokeLinecap="round" />
        {/* head */}
        <circle cx="50" cy="42" r="18" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* ears */}
        <path d="M34 32 L33 16 L48 28 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M66 32 L67 16 L52 28 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M37 27 L37 20 L44 26 Z" fill="#f2a6a0" />
        <path d="M63 27 L63 20 L56 26 Z" fill="#f2a6a0" />
        {/* stripes on head */}
        <path d="M50 26 L50 34 M42 30 L45 36 M58 30 L55 36" stroke="#b86a1f" strokeWidth="2" strokeLinecap="round" />
        {/* face */}
        <ellipse cx="43" cy="42" rx="3" ry="3.5" fill="#3a3a2a" />
        <ellipse cx="57" cy="42" rx="3" ry="3.5" fill="#3a3a2a" />
        <path d="M47 49 L50 51 L53 49" fill="none" stroke={OUT} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 51 L50 54" stroke={OUT} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M34 46 L24 44 M34 49 L24 49 M66 46 L76 44 M66 49 L76 49" stroke={OUT} strokeWidth="1" strokeLinecap="round" />
        {/* paws */}
        <ellipse cx="40" cy="90" rx="7" ry="5" fill={color} stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="60" cy="90" rx="7" ry="5" fill={color} stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },

  // --- Sheep ---
  {
    kind: 'pet-sheep', label: 'Sheep', category: 'pets', recolorable: false, base: 46,
    render: (_c, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* legs */}
        <rect x="34" y="74" width="6" height="20" rx="3" fill="#4a3b2a" />
        <rect x="60" y="74" width="6" height="20" rx="3" fill="#4a3b2a" />
        {/* fluffy wool body — scalloped cloud */}
        <path d="M22 70 Q18 56 30 54 Q30 44 42 46 Q48 40 56 46 Q70 44 70 54 Q82 56 78 70 Q80 82 66 80 Q60 86 50 82 Q40 86 34 80 Q20 82 22 70 Z"
          fill="#fbf6ee" stroke={OUT} strokeWidth="1.5" />
        {/* head */}
        <ellipse cx="50" cy="40" rx="13" ry="14" fill="#4a3b2a" stroke={OUT} strokeWidth="1.5" />
        {/* wool forelock */}
        <path d="M42 32 Q50 24 58 32 Q60 38 50 38 Q40 38 42 32 Z" fill="#fbf6ee" stroke={OUT} strokeWidth="1.5" />
        {/* ears */}
        <ellipse cx="36" cy="40" rx="6" ry="3.5" fill="#3a2e1f" transform="rotate(-20 36 40)" />
        <ellipse cx="64" cy="40" rx="6" ry="3.5" fill="#3a2e1f" transform="rotate(20 64 40)" />
        {/* face */}
        <circle cx="46" cy="42" r="2.4" fill="#fff" />
        <circle cx="54" cy="42" r="2.4" fill="#fff" />
        <circle cx="46" cy="42" r="1.2" fill="#2a2a2a" />
        <circle cx="54" cy="42" r="1.2" fill="#2a2a2a" />
      </svg>
    ),
  },

  // --- Duck ---
  {
    kind: 'pet-duck', label: 'Duck', category: 'pets', recolorable: true, defaultColor: '#f5d76e', base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* feet */}
        <path d="M40 88 L34 96 L46 96 Z" fill="#e0892f" stroke={OUT} strokeWidth="1.2" />
        <path d="M58 88 L52 96 L64 96 Z" fill="#e0892f" stroke={OUT} strokeWidth="1.2" />
        {/* body */}
        <path d="M24 76 Q22 56 44 54 Q66 52 72 70 Q74 84 50 86 Q30 88 24 76 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* tail tuft */}
        <path d="M70 64 Q82 60 80 70 Q74 70 70 70 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* wing */}
        <path d="M44 64 Q56 60 60 72 Q52 76 44 64 Z" fill="#f0c93a" />
        {/* head */}
        <circle cx="36" cy="44" r="15" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* bill */}
        <path d="M22 46 Q10 44 12 52 Q18 54 24 50 Z" fill="#e0892f" stroke={OUT} strokeWidth="1.5" />
        {/* eye */}
        <circle cx="34" cy="40" r="2.6" fill="#2a2a2a" />
      </svg>
    ),
  },

  // --- Fluffy chick ---
  {
    kind: 'pet-chick', label: 'Chick', category: 'pets', recolorable: true, defaultColor: '#f5d76e', base: 28,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* feet */}
        <path d="M44 90 L38 96 M44 90 L44 97 M44 90 L50 96" stroke="#e0892f" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M58 90 L52 96 M58 90 L58 97 M58 90 L64 96" stroke="#e0892f" strokeWidth="2.4" strokeLinecap="round" />
        {/* fluffy round body */}
        <circle cx="50" cy="64" r="22" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* little wing */}
        <path d="M30 64 Q24 70 32 76 Q36 72 36 66 Z" fill="#f0c93a" />
        {/* head */}
        <circle cx="50" cy="38" r="16" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* fluff tufts on head */}
        <path d="M44 24 Q46 18 48 24 M50 22 Q52 16 54 22 M56 24 Q58 18 60 25" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
        {/* beak */}
        <path d="M50 40 L42 44 L50 47 Z" fill="#e0892f" stroke={OUT} strokeWidth="1.2" />
        {/* eyes */}
        <circle cx="46" cy="36" r="2.4" fill="#2a2a2a" />
        <circle cx="56" cy="36" r="2.4" fill="#2a2a2a" />
      </svg>
    ),
  },

  // --- Pony ---
  {
    kind: 'pet-pony', label: 'Pony', category: 'pets', recolorable: true, defaultColor: '#c4a06d', base: 50,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* legs */}
        <rect x="30" y="70" width="7" height="24" rx="3" fill={color} stroke={OUT} strokeWidth="1.2" />
        <rect x="62" y="70" width="7" height="24" rx="3" fill={color} stroke={OUT} strokeWidth="1.2" />
        <rect x="30" y="88" width="7" height="6" rx="2" fill="#4a3b2a" />
        <rect x="62" y="88" width="7" height="6" rx="2" fill="#4a3b2a" />
        {/* tail */}
        <path d="M72 56 Q86 60 82 84 Q76 80 74 70 Q72 64 72 56 Z" fill="#7d5a3a" stroke={OUT} strokeWidth="1.2" />
        {/* body */}
        <path d="M26 72 Q24 50 48 50 Q72 50 74 70 Q70 80 48 80 Q28 80 26 72 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* neck + head */}
        <path d="M28 60 Q22 38 34 30 Q44 24 48 34 Q44 44 40 56 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M22 30 Q16 30 18 42 Q26 42 34 36 Q30 30 22 30 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* mane */}
        <path d="M40 26 Q34 36 30 52 Q36 50 40 38 Q42 30 40 26 Z" fill="#7d5a3a" stroke={OUT} strokeWidth="1.2" />
        {/* ear */}
        <path d="M34 28 L32 18 L42 26 Z" fill={color} stroke={OUT} strokeWidth="1.2" />
        {/* eye + nostril */}
        <circle cx="26" cy="34" r="2.4" fill="#2a2a2a" />
        <circle cx="20" cy="38" r="1.4" fill="#4a3b2a" />
      </svg>
    ),
  },

  // --- Bunny ---
  {
    kind: 'pet-bunny', label: 'Bunny', category: 'pets', recolorable: true, defaultColor: '#fbf3e2', base: 36,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* fluffy tail */}
        <circle cx="72" cy="78" r="7" fill="#ffffff" stroke={OUT} strokeWidth="1.2" />
        {/* body */}
        <path d="M30 90 Q26 62 50 60 Q74 62 70 90 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* head */}
        <circle cx="50" cy="50" r="17" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* tall ears */}
        <path d="M42 38 Q38 14 44 14 Q50 16 47 38 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M58 38 Q62 14 56 14 Q50 16 53 38 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M43 34 Q41 20 44 18 Q46 22 45 34 Z" fill="#f2a6a0" />
        <path d="M57 34 Q59 20 56 18 Q54 22 55 34 Z" fill="#f2a6a0" />
        {/* face */}
        <circle cx="44" cy="49" r="2.4" fill="#2a2a2a" />
        <circle cx="56" cy="49" r="2.4" fill="#2a2a2a" />
        <path d="M50 54 L48 56 M50 54 L52 56 M50 54 L50 57" stroke="#c23b6b" strokeWidth="1.4" strokeLinecap="round" />
        {/* feet */}
        <ellipse cx="38" cy="90" rx="8" ry="5" fill={color} stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="62" cy="90" rx="8" ry="5" fill={color} stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },

  // --- Baby goat (kid) ---
  {
    kind: 'pet-goat', label: 'Baby Goat', category: 'pets', recolorable: true, defaultColor: '#fbf6ee', base: 40,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* legs */}
        <rect x="34" y="72" width="6" height="22" rx="3" fill={color} stroke={OUT} strokeWidth="1.2" />
        <rect x="58" y="72" width="6" height="22" rx="3" fill={color} stroke={OUT} strokeWidth="1.2" />
        <rect x="34" y="89" width="6" height="5" rx="2" fill="#4a3b2a" />
        <rect x="58" y="89" width="6" height="5" rx="2" fill="#4a3b2a" />
        {/* body */}
        <path d="M28 74 Q26 52 50 52 Q72 52 70 74 Q66 82 49 82 Q30 82 28 74 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* brown patch */}
        <path d="M52 56 Q66 54 68 70 Q60 76 52 72 Z" fill="#c4a06d" />
        {/* head */}
        <ellipse cx="38" cy="44" rx="14" ry="13" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* little horns */}
        <path d="M34 32 Q32 24 30 24 M44 32 Q46 24 48 24" fill="none" stroke="#c4a06d" strokeWidth="2.6" strokeLinecap="round" />
        {/* floppy ears */}
        <ellipse cx="26" cy="46" rx="7" ry="3.4" fill={color} stroke={OUT} strokeWidth="1.2" transform="rotate(-18 26 46)" />
        <ellipse cx="50" cy="46" rx="7" ry="3.4" fill={color} stroke={OUT} strokeWidth="1.2" transform="rotate(18 50 46)" />
        {/* face */}
        <circle cx="34" cy="44" r="2.2" fill="#2a2a2a" />
        <circle cx="42" cy="44" r="2.2" fill="#2a2a2a" />
        <ellipse cx="35" cy="52" rx="4" ry="2.4" fill="#e7b3d2" />
        {/* beard */}
        <path d="M35 56 Q36 62 34 64 Q33 60 35 56 Z" fill="#c4a06d" />
      </svg>
    ),
  },

  // --- Hen ---
  {
    kind: 'pet-hen', label: 'Hen', category: 'pets', recolorable: true, defaultColor: '#d8dde2', base: 38,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* feet */}
        <path d="M42 88 L36 96 M42 88 L42 97 M42 88 L48 96" stroke="#e0892f" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M58 88 L52 96 M58 88 L58 97 M58 88 L64 96" stroke="#e0892f" strokeWidth="2.2" strokeLinecap="round" />
        {/* body */}
        <path d="M26 78 Q22 52 48 52 Q70 54 74 70 Q76 86 50 88 Q32 88 26 78 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* tail feathers */}
        <path d="M70 62 Q86 52 86 66 Q80 66 74 70 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <path d="M72 56 Q84 46 82 58 Q78 58 73 62 Z" fill="#b9bfc6" />
        {/* wing */}
        <path d="M40 66 Q56 60 62 76 Q50 80 40 66 Z" fill="#b9bfc6" />
        {/* head */}
        <circle cx="38" cy="44" r="14" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* comb */}
        <path d="M30 32 Q32 24 36 30 Q40 22 43 30 Q47 24 48 32 Q40 36 30 32 Z" fill="#d64550" stroke={OUT} strokeWidth="1.2" />
        {/* beak */}
        <path d="M24 44 L14 46 L24 50 Z" fill="#e0892f" stroke={OUT} strokeWidth="1.2" />
        {/* wattle */}
        <path d="M27 52 Q26 58 30 58 Q31 53 30 51 Z" fill="#d64550" />
        {/* eye */}
        <circle cx="34" cy="42" r="2.4" fill="#2a2a2a" />
      </svg>
    ),
  },

  // --- Puppy (extra friend) ---
  {
    kind: 'pet-puppy', label: 'Puppy', category: 'pets', recolorable: true, defaultColor: '#c4a06d', base: 40,
    render: (color, s) => (
      <svg width={s} height={s} viewBox="0 0 100 100">
        {/* tail */}
        <path d="M70 80 Q84 76 80 64 Q74 66 72 74 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* body */}
        <path d="M30 90 Q26 62 50 60 Q74 62 70 90 Z" fill={color} stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="50" cy="80" rx="11" ry="9" fill="#fbf3e2" />
        {/* head */}
        <circle cx="50" cy="46" r="18" fill={color} stroke={OUT} strokeWidth="1.5" />
        {/* floppy ears */}
        <path d="M34 38 Q24 40 26 58 Q34 56 38 44 Z" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
        <path d="M66 38 Q76 40 74 58 Q66 56 62 44 Z" fill="#7d5a3a" stroke={OUT} strokeWidth="1.5" />
        {/* muzzle */}
        <ellipse cx="50" cy="52" rx="9" ry="7" fill="#fbf3e2" />
        {/* face */}
        <circle cx="43" cy="44" r="2.8" fill="#2a2a2a" />
        <circle cx="57" cy="44" r="2.8" fill="#2a2a2a" />
        <ellipse cx="50" cy="50" rx="3.4" ry="2.6" fill="#2a2a2a" />
        <path d="M50 53 L50 56 M50 56 Q47 58 45 57 M50 56 Q53 58 55 57" fill="none" stroke={OUT} strokeWidth="1.3" strokeLinecap="round" />
        {/* paws */}
        <ellipse cx="40" cy="90" rx="7" ry="5" fill={color} stroke={OUT} strokeWidth="1.5" />
        <ellipse cx="60" cy="90" rx="7" ry="5" fill={color} stroke={OUT} strokeWidth="1.5" />
      </svg>
    ),
  },
]
