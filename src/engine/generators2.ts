/**
 * generators2 — procedural, deterministic problem makers for the later strands:
 * fractions (Weeks 4–6), decimals (Week 7), measurement / area & perimeter
 * (Week 8), and geometry / angles (Week 9). Like the Week-1 generators, every
 * function is a *pure* function of its integer seed — same seed, same
 * ProblemSpec — so the spaced-repetition scheduler can replay them, tests can
 * pin them, and nothing here touches the clock or any randomness beyond makeRng.
 *
 * Grade-4 ceilings are honoured: small fraction denominators (2,3,4,5,6,8,10,
 * 12), like denominators for add/sub, whole×fraction with a 2–5 multiplier,
 * decimals to hundredths, rectangles ≤ 12, angles a multiple of 5 in 15..170,
 * and conversions among mm/cm/m/km, g/kg, mL/L plus time & money.
 *
 * Each generator ALWAYS computes the real answer and sets target / ansNum /
 * ansDen correctly; every multiple-choice spec (frac_compare, dec_compare,
 * convert, classify) guarantees the correct answer is among `options`.
 */

import type { ProblemSpec } from '@/shared/types'
import { makeRng, randInt, shuffle, type Rng } from '@/engine/rng'

/** Greatest common divisor — used only to phrase prompts cleanly, never to
 *  reduce the answer (Alana types the answer over the model's own denominator). */
function gcd(a: number, b: number): number {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) {
    ;[a, b] = [b, a % b]
  }
  return a
}

/** Pick one element of a list with the seeded rng. */
function pick<T>(rng: Rng, arr: readonly T[]): T {
  return arr[randInt(rng, 0, arr.length - 1)]
}

/** Grade-4-friendly denominators. */
const DENOMS = [2, 3, 4, 5, 6, 8, 10, 12] as const

/**
 * genFracEquiv — equivalent fractions: numer/denom = ?/ansDen. We start from a
 * simple base fraction, then scale it by a small whole factor so the answer is a
 * genuine equivalent with a larger denominator. (e.g. 1/2 = ?/4 → 2/4)
 */
export function genFracEquiv(seed: number): ProblemSpec {
  const rng = makeRng(seed + 1009)
  const denom = pick(rng, DENOMS)
  const numer = randInt(rng, 1, denom - 1) // a proper fraction
  const factor = randInt(rng, 2, 4)
  const ansDen = denom * factor
  const ansNum = numer * factor
  return {
    id: `fracequiv-${seed}`,
    skill: 'fraction_equiv',
    kind: 'frac_equiv',
    prompt: `Fill the missing piece: ${numer}/${denom} = ?/${ansDen}`,
    target: `${ansNum}/${ansDen}`,
    numer,
    denom,
    ansNum,
    ansDen,
  }
}

/**
 * genFracAddSub — add or subtract two like-denominator fractions. For '-' the
 * first numerator is the larger so the result stays non-negative. The answer
 * keeps the shared denominator (ansDen = denom). (e.g. 3/5 + 1/5 = 4/5)
 */
export function genFracAddSub(seed: number): ProblemSpec {
  const rng = makeRng(seed + 2017)
  const denom = pick(rng, DENOMS)
  const op: '+' | '-' = rng() < 0.5 ? '+' : '-'

  let numer: number
  let numer2: number
  if (op === '+') {
    // Keep the sum ≤ denom so we stay within one whole (proper answer).
    numer = randInt(rng, 1, denom - 1)
    numer2 = randInt(rng, 1, denom - numer)
  } else {
    // Larger numerator first so the difference is ≥ 1 (and positive).
    numer = randInt(rng, 2, denom - 1)
    numer2 = randInt(rng, 1, numer - 1)
  }

  const ansNum = op === '+' ? numer + numer2 : numer - numer2
  return {
    id: `fracaddsub-${seed}`,
    skill: 'fraction_add_sub',
    kind: 'frac_addsub',
    prompt: `Work it out: ${numer}/${denom} ${op} ${numer2}/${denom} = ?`,
    target: `${ansNum}/${denom}`,
    numer,
    denom,
    numer2,
    denom2: denom,
    op,
    ansNum,
    ansDen: denom,
  }
}

/**
 * genFracMult — a whole number times a proper fraction: whole × numer/denom.
 * The answer keeps the same denominator: ansNum = whole × numer, ansDen = denom.
 * (e.g. 3 × 2/5 = 6/5)
 */
export function genFracMult(seed: number): ProblemSpec {
  const rng = makeRng(seed + 3023)
  const denom = pick(rng, DENOMS)
  const numer = randInt(rng, 1, denom - 1)
  const whole = randInt(rng, 2, 5)
  const ansNum = whole * numer
  return {
    id: `fracmult-${seed}`,
    skill: 'fraction_multiply',
    kind: 'frac_mult',
    prompt: `How much altogether? ${whole} × ${numer}/${denom} = ?`,
    target: `${ansNum}/${denom}`,
    whole,
    numer,
    denom,
    ansNum,
    ansDen: denom,
  }
}

/**
 * genFracCompare — compare two fractions with <, >, or =. We mix like and
 * unlike denominators, and sometimes deliberately make a true-equal pair so '='
 * is a live answer. Decided by cross-multiplication (no float rounding).
 */
export function genFracCompare(seed: number): ProblemSpec {
  const rng = makeRng(seed + 4019)
  const options = ['<', '>', '='] as const

  let numer: number
  let denom: number
  let numer2: number
  let denom2: number

  if (rng() < 0.3) {
    // Force a genuine equal pair: same base, scaled to a bigger denominator.
    denom = pick(rng, DENOMS)
    numer = randInt(rng, 1, denom - 1)
    const factor = randInt(rng, 2, 3)
    denom2 = denom * factor
    numer2 = numer * factor
  } else {
    denom = pick(rng, DENOMS)
    numer = randInt(rng, 1, denom)
    denom2 = pick(rng, DENOMS)
    numer2 = randInt(rng, 1, denom2)
  }

  // Cross-multiply: numer/denom ? numer2/denom2  ⇔  numer*denom2 ? numer2*denom.
  const left = numer * denom2
  const right = numer2 * denom
  const target = left < right ? '<' : left > right ? '>' : '='

  return {
    id: `fraccompare-${seed}`,
    skill: 'fraction_compare',
    kind: 'frac_compare',
    prompt: `Which is bigger? Place <, >, or = between ${numer}/${denom} and ${numer2}/${denom2}.`,
    target,
    numer,
    denom,
    numer2,
    denom2,
    options: [...options],
  }
}

/**
 * genDecBuild — understand a decimal by shading hundredths on a 10×10 grid.
 * n is a value to hundredths in (0,1); the manipulative shades round(n*100)
 * squares. target is the two-place string form (e.g. "0.37").
 */
export function genDecBuild(seed: number): ProblemSpec {
  const rng = makeRng(seed + 5021)
  // hundredths count in 1..99 → a value strictly between 0 and 1.
  const hundredths = randInt(rng, 1, 99)
  const n = hundredths / 100
  const target = n.toFixed(2)
  return {
    id: `decbuild-${seed}`,
    skill: 'decimal_understand',
    kind: 'dec_build',
    prompt: `Shade ${target} of the grid (each little square is one hundredth).`,
    target,
    n,
  }
}

/**
 * genDecCompare — compare two decimals with <, >, or =. We lean on the classic
 * trap pairs (0.4 vs 0.40, 0.5 vs 0.45) where "more digits = bigger" misleads.
 * Compared as integer hundredths so there's no float wobble.
 */
export function genDecCompare(seed: number): ProblemSpec {
  const rng = makeRng(seed + 6029)
  const options = ['<', '>', '='] as const

  let aH: number // value of side A, in hundredths
  let bH: number
  let aStr: string
  let bStr: string

  const roll = rng()
  if (roll < 0.35) {
    // Equal-value trap: tenths vs the same in hundredths, e.g. 0.4 vs 0.40.
    const tenths = randInt(rng, 1, 9)
    aH = tenths * 10
    bH = tenths * 10
    aStr = (tenths / 10).toFixed(1) // "0.4"
    bStr = (tenths / 10).toFixed(2) // "0.40"
  } else if (roll < 0.7) {
    // "More digits looks bigger" trap: 0.5 vs 0.45 → 0.5 wins.
    const tenths = randInt(rng, 2, 9)
    const other = randInt(rng, 1, tenths * 10 - 1) // strictly less in hundredths
    aH = tenths * 10
    bH = other
    aStr = (tenths / 10).toFixed(1)
    bStr = (other / 100).toFixed(2)
  } else {
    // General two-place vs two-place.
    aH = randInt(rng, 1, 99)
    bH = randInt(rng, 1, 99)
    aStr = (aH / 100).toFixed(2)
    bStr = (bH / 100).toFixed(2)
  }

  const target = aH < bH ? '<' : aH > bH ? '>' : '='
  return {
    id: `deccompare-${seed}`,
    skill: 'decimal_compare',
    kind: 'dec_compare',
    prompt: `Compare ${aStr} and ${bStr} — place <, >, or = between them.`,
    target,
    options: [...options],
  }
}

/**
 * genAreaPerimeter — a rectangle a × b (both ≤ 12); ask for either its area or
 * its perimeter, with a unit label. target is the numeric answer.
 */
export function genAreaPerimeter(seed: number): ProblemSpec {
  const rng = makeRng(seed + 7027)
  const a = randInt(rng, 2, 12) // width
  const b = randInt(rng, 2, 12) // height
  const metric: 'area' | 'perimeter' = rng() < 0.5 ? 'area' : 'perimeter'
  const unit = pick(rng, ['m', 'cm', 'ft'] as const)
  const target = metric === 'area' ? a * b : 2 * (a + b)
  const prompt =
    metric === 'area'
      ? `Find the area of a ${a} ${unit} by ${b} ${unit} rectangle (square ${unit}).`
      : `Find the perimeter of a ${a} ${unit} by ${b} ${unit} rectangle (${unit}).`
  return {
    id: `areaperim-${seed}`,
    skill: 'area_perimeter',
    kind: 'area_perimeter',
    prompt,
    target,
    a,
    b,
    metric,
    unit,
  }
}

/** Conversion families: a chain of unit "steps" (each ×its factor to the next). */
type ConvUnit = { name: string; toBase: number } // toBase = how many base units in one of these
const CONV_FAMILIES: { units: ConvUnit[] }[] = [
  // length, base = mm
  {
    units: [
      { name: 'mm', toBase: 1 },
      { name: 'cm', toBase: 10 },
      { name: 'm', toBase: 1000 },
      { name: 'km', toBase: 1000000 },
    ],
  },
  // mass, base = g
  {
    units: [
      { name: 'g', toBase: 1 },
      { name: 'kg', toBase: 1000 },
    ],
  },
  // volume, base = mL
  {
    units: [
      { name: 'mL', toBase: 1 },
      { name: 'L', toBase: 1000 },
    ],
  },
  // time, base = seconds
  {
    units: [
      { name: 'seconds', toBase: 1 },
      { name: 'minutes', toBase: 60 },
      { name: 'hours', toBase: 3600 },
    ],
  },
  // money, base = cents
  {
    units: [
      { name: 'cents', toBase: 1 },
      { name: 'dollars', toBase: 100 },
    ],
  },
]

/**
 * genConvert — convert a quantity from a bigger unit to a smaller one within a
 * family (mm/cm/m/km, g/kg, mL/L, time, money). Going big→small keeps the answer
 * a whole number. options is a 3-way pick that always contains the true answer.
 */
export function genConvert(seed: number): ProblemSpec {
  const rng = makeRng(seed + 8039)
  const family = pick(rng, CONV_FAMILIES)
  const units = family.units

  // Pick a "from" unit that is NOT the smallest, and a strictly-smaller "to".
  const fromIdx = randInt(rng, 1, units.length - 1)
  const toIdx = randInt(rng, 0, fromIdx - 1)
  const from = units[fromIdx]
  const to = units[toIdx]

  const amount = randInt(rng, 2, 9)
  const ratio = from.toBase / to.toBase // whole number, since fromIdx > toIdx
  const answer = amount * ratio
  const target = String(answer)

  // Two distractors: common conversion slip-ups (off by a factor, or no convert).
  const distractors = new Set<string>()
  const candidates = [
    answer * 10,
    Math.round(answer / 10),
    amount, // forgot to convert
    answer + ratio,
    Math.max(1, answer - ratio),
  ]
  for (const c of candidates) {
    if (distractors.size >= 2) break
    const s = String(c)
    if (s !== target && c > 0) distractors.add(s)
  }
  let pad = 2
  while (distractors.size < 2) {
    const s = String(answer + pad)
    if (s !== target) distractors.add(s)
    pad++
  }

  const options = shuffle([target, ...Array.from(distractors)], rng)
  return {
    id: `convert-${seed}`,
    skill: 'measure_convert',
    kind: 'convert',
    prompt: `How many ${to.name} are in ${amount} ${from.name}?`,
    target,
    options,
  }
}

/**
 * genAngle — read an angle off the protractor. n is a multiple of 5 between 15
 * and 170 degrees; target equals n.
 */
export function genAngle(seed: number): ProblemSpec {
  const rng = makeRng(seed + 9043)
  // multiples of 5 in 15..170 → 3..34 fives.
  const n = randInt(rng, 3, 34) * 5
  return {
    id: `angle-${seed}`,
    skill: 'angle_measure',
    kind: 'angle',
    prompt: 'Read the angle on the protractor (in degrees).',
    target: n,
    n,
  }
}

/** Classification prompts: a family, its choices, and a value→label rule. */
type ClassifyKind =
  | { group: 'angle' }
  | { group: 'lines' }
  | { group: 'triangle_angle' }
  | { group: 'triangle_side' }

/**
 * genClassify — name a shape or relationship: an angle (acute/right/obtuse),
 * a pair of lines (parallel/perpendicular/intersecting), or a triangle by its
 * angles (acute/right/obtuse) or sides (equilateral/isosceles/scalene). The
 * correct label is always one of the offered options.
 */
export function genClassify(seed: number): ProblemSpec {
  const rng = makeRng(seed + 10061)
  const which = pick<ClassifyKind>(rng, [
    { group: 'angle' },
    { group: 'lines' },
    { group: 'triangle_angle' },
    { group: 'triangle_side' },
  ])

  let prompt: string
  let target: string
  let options: string[]

  if (which.group === 'angle') {
    options = ['acute', 'right', 'obtuse']
    // an angle in 15..170, multiple of 5
    const deg = randInt(rng, 3, 34) * 5
    target = deg < 90 ? 'acute' : deg > 90 ? 'obtuse' : 'right'
    // ensure right shows up sometimes: nudge to exactly 90 occasionally
    if (rng() < 0.2) {
      target = 'right'
      prompt = 'Is this angle acute, right, or obtuse? It measures 90 degrees.'
    } else {
      prompt = `Is this angle acute, right, or obtuse? It measures ${deg} degrees.`
    }
  } else if (which.group === 'lines') {
    options = ['parallel', 'perpendicular', 'intersecting']
    target = pick(rng, options)
    const desc: Record<string, string> = {
      parallel: 'two lines that never meet, always the same distance apart',
      perpendicular: 'two lines that cross to make a square corner',
      intersecting: 'two lines that cross at a slant (not a square corner)',
    }
    prompt = `What do you call ${desc[target]}?`
  } else if (which.group === 'triangle_angle') {
    options = ['acute', 'right', 'obtuse']
    target = pick(rng, options)
    const desc: Record<string, string> = {
      acute: 'a triangle whose angles are all less than 90 degrees',
      right: 'a triangle with one square (90 degree) corner',
      obtuse: 'a triangle with one angle bigger than 90 degrees',
    }
    prompt = `Name this triangle: ${desc[target]}.`
  } else {
    options = ['equilateral', 'isosceles', 'scalene']
    target = pick(rng, options)
    const desc: Record<string, string> = {
      equilateral: 'a triangle with all three sides the same length',
      isosceles: 'a triangle with exactly two sides the same length',
      scalene: 'a triangle with all three sides different lengths',
    }
    prompt = `Name this triangle: ${desc[target]}.`
  }

  // Keep option order stable-but-seeded; correct answer is guaranteed present.
  const shuffled = shuffle(options, rng)
  return {
    id: `classify-${seed}`,
    skill: 'classify_geometry',
    kind: 'classify',
    prompt,
    target,
    options: shuffled,
  }
}

// gcd is exported so a prompt-helper or test can phrase "already in lowest
// terms" without re-deriving it; the generators above never reduce answers.
export { gcd }
