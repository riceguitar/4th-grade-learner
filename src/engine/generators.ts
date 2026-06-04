/**
 * generators — procedural, deterministic problem makers for the Week-1 chores
 * (spec §3 "the rep generators"). Every generator is a pure function of its
 * seed (and optional difficulty band), so the same seed always yields the same
 * ProblemSpec — testable, replayable, and safe for the spaced-repetition
 * scheduler to drive.
 *
 * Grade-4 ceilings are hard: numbers stay ≤ 1,000,000 (4.NBT.1–4). Difficulty
 * is shaped by `band`; the *skill* is fixed per generator.
 */

import type { ProblemSpec } from '@/shared/types'
import { makeRng, randInt, shuffle, type Rng } from '@/engine/rng'
import { toWords, commas } from '@/engine/numberWords'
import { expandedForm, compare, POWER_NAMES } from '@/engine/placeValue'

export type Band = 'easy' | 'medium' | 'hard'

/**
 * Pick a number in a band-appropriate range. We bias toward numbers that
 * exercise placeholder zeros — that's the heart of Week 1 — but stay general.
 *   easy   → 2–3 digits (hundreds)
 *   medium → 4–5 digits (thousands / ten-thousands)
 *   hard   → 5–6 digits (up to 1,000,000)
 */
function bandNumber(rng: Rng, band: Band): number {
  if (band === 'easy') return randInt(rng, 100, 999)
  if (band === 'medium') return randInt(rng, 1000, 99999)
  return randInt(rng, 100000, 999999)
}

/** Count of decimal digits (= number of "homes" on the plaque). */
function digitCount(n: number): number {
  return String(Math.abs(n)).length
}

/** Render expanded form as readable text, e.g. "400 + 0 + 7". */
function expandedText(n: number): string {
  return expandedForm(n)
    .map((p) => commas(p))
    .join(' + ')
}

/**
 * Build a near-miss "wrong word form" by nudging a single place — the kind of
 * answer a half-reader would genuinely pick, so the distractor is diagnostic
 * rather than throwaway. Returns a *number* whose word form we'll use.
 */
function nearMiss(rng: Rng, n: number): number {
  const len = digitCount(n)
  for (let tries = 0; tries < 12; tries++) {
    const place = randInt(rng, 0, len - 1)
    const pow = Math.pow(10, place)
    const digit = Math.floor(n / pow) % 10
    const delta = rng() < 0.5 ? 1 : -1
    const newDigit = digit + delta
    if (newDigit < 0 || newDigit > 9) continue
    const candidate = n + delta * pow
    if (candidate !== n && candidate >= 0 && candidate <= 1000000) return candidate
  }
  // Fallback: a clearly different neighbour.
  return n + 10 <= 1000000 ? n + 10 : n - 10
}

/**
 * genBuild — read a deed (word form or expanded form) and build standard form
 * on the plaque. `homes` = number of digit-shelves. (§4.1)
 */
export function genBuild(seed: number, band: Band = 'easy'): ProblemSpec {
  const rng = makeRng(seed)
  const target = bandNumber(rng, band)
  // Harder bands sometimes give the deed in expanded form instead of words.
  const useExpanded = band !== 'easy' && rng() < 0.4
  const prompt = useExpanded ? expandedText(target) : toWords(target)
  return {
    id: `build-${seed}`,
    skill: 'place_value_build',
    kind: 'build',
    prompt,
    target,
    homes: digitCount(target),
  }
}

/**
 * genRead — the inverse of build: a number is painted; read it back by picking
 * its word form from three choices. `target` is the correct word-form string,
 * `n` the number, `options` three distinct word forms. (§4.2)
 */
export function genRead(seed: number, band: Band = 'easy'): ProblemSpec {
  const rng = makeRng(seed)
  const n = bandNumber(rng, band)
  const correctWords = toWords(n)

  // Two plausible near-miss distractors (distinct numbers → distinct words).
  const distractors = new Set<string>()
  let guard = 0
  while (distractors.size < 2 && guard < 40) {
    guard++
    const m = nearMiss(rng, n)
    const w = toWords(m)
    if (w !== correctWords) distractors.add(w)
  }
  // Guarantee three options even on degenerate inputs.
  let pad = 1
  while (distractors.size < 2) {
    const w = toWords(Math.min(1000000, n + pad))
    if (w !== correctWords) distractors.add(w)
    pad++
  }

  const options = shuffle([correctWords, ...Array.from(distractors)], rng)
  return {
    id: `read-${seed}`,
    skill: 'place_value_read',
    kind: 'read',
    prompt: `Read the plaque: ${commas(n)}`,
    target: correctWords,
    n,
    options,
  }
}

/**
 * genCompare — two travelers at the gate; place <, >, or =. Includes the
 * "longer number is bigger" trap (e.g. 9,000 vs 12,000 is fine, but also
 * 8,000 vs 999 where the longer one really is bigger, and length-tie cases).
 * (§4.3)
 */
export function genCompare(seed: number, band: Band = 'easy'): ProblemSpec {
  const rng = makeRng(seed)
  const roll = rng()

  let a: number
  let b: number

  if (roll < 0.33) {
    // Equal case — same number both sides.
    a = bandNumber(rng, band)
    b = a
  } else if (roll < 0.66) {
    // The "longer ≠ bigger" trap: a shorter number that is actually larger,
    // or a longer number that only looks bigger. Build two different lengths.
    const shorter = randInt(rng, 100, 999)
    const longer = randInt(rng, 1000, band === 'easy' ? 9999 : 99999)
    // Randomly which side is which so the longer one isn't always bigger by rote.
    if (rng() < 0.5) {
      a = shorter
      b = longer
    } else {
      a = longer
      b = shorter
    }
  } else {
    // Same length, compared from the left-most home — the core skill.
    a = bandNumber(rng, band)
    do {
      b = bandNumber(rng, band)
    } while (b === a)
  }

  const target = compare(a, b)
  return {
    id: `compare-${seed}`,
    skill: 'compare',
    kind: 'compare',
    prompt: `Which traveler goes first? Place <, >, or = between ${commas(a)} and ${commas(b)}.`,
    target,
    a,
    b,
    options: ['<', '>', '='],
  }
}

/** Round helpers — the number line is the hero tool (§4.4). */
type RoundPlace = 'ten' | 'hundred' | 'thousand' | 'ten-thousand'
const ROUND_STEP: Record<RoundPlace, number> = {
  ten: 10,
  hundred: 100,
  thousand: 1000,
  'ten-thousand': 10000,
}

/**
 * genRound — round a number to a named place. Emits the two lantern-posts
 * (`low`/`high`), the `mid` midpoint, the `place`, and the rounded `target`.
 * Halfway rounds up. (§4.4)
 */
export function genRound(seed: number, place?: RoundPlace): ProblemSpec {
  const rng = makeRng(seed)
  const chosen: RoundPlace =
    place ?? (['ten', 'hundred', 'thousand', 'ten-thousand'] as RoundPlace[])[randInt(rng, 0, 3)]
  const step = ROUND_STEP[chosen]

  // Pick n so the two nearest multiples stay within the grade-4 ceiling,
  // and so n is not itself a multiple (there's something to round).
  const maxLow = Math.floor((1000000 - step) / step) // highest low-post allowed
  const minLow = chosen === 'ten-thousand' ? 1 : Math.max(1, Math.floor(step / step))
  const lowUnits = randInt(rng, minLow, Math.max(minLow, maxLow))
  const low = lowUnits * step
  const high = low + step
  const mid = low + step / 2

  // An offset in (0, step) — never landing exactly on a post.
  let offset = randInt(rng, 1, step - 1)
  const n = low + offset

  // Halfway → round up (offset === step/2).
  const target = n - low >= step / 2 ? high : low

  return {
    id: `round-${seed}`,
    skill: 'round',
    kind: 'round',
    prompt: `About how many? Round ${commas(n)} to the nearest ${chosen}.`,
    target,
    n,
    low,
    high,
    mid,
    place: chosen,
  }
}

/**
 * genAddSub — standard-algorithm add/subtract with regrouping (carry/borrow).
 * For '-', a ≥ b so the result stays non-negative. (§4.5)
 */
export function genAddSub(seed: number): ProblemSpec {
  const rng = makeRng(seed)
  const op: '+' | '-' = rng() < 0.5 ? '+' : '-'

  let a: number
  let b: number

  if (op === '+') {
    // Force at least one regroup: pick addends whose ones sum to ≥ 10.
    do {
      a = randInt(rng, 100, 9999)
      b = randInt(rng, 100, 9999)
    } while ((a % 10) + (b % 10) < 10 || a + b > 1000000)
  } else {
    // Force a borrow at the ones place: construct the minuend with a small ones
    // digit and the subtrahend with a larger ones digit, then keep b < a.
    const aOnes = randInt(rng, 0, 4)
    const bOnes = randInt(rng, aOnes + 1, 9)
    const aTensUp = randInt(rng, 100, 9999) // 100..9999 → minuend in 1000..99994 range
    const bTensUp = randInt(rng, 10, aTensUp - 1) // strictly fewer upper units
    a = aTensUp * 10 + aOnes
    b = bTensUp * 10 + bOnes
    // a > b is guaranteed (aTensUp > bTensUp ⇒ a's upper places dominate the
    // ones), and a%10 (=aOnes) < b%10 (=bOnes) ⇒ a real borrow.
  }

  const target = op === '+' ? a + b : a - b
  return {
    id: `addsub-${seed}`,
    skill: 'add_sub_regroup',
    kind: 'addsub',
    prompt:
      op === '+'
        ? `Stock the pantry: ${commas(a)} + ${commas(b)} = ?`
        : `How many are left? ${commas(a)} − ${commas(b)} = ?`,
    target,
    a,
    b,
    op,
  }
}

/**
 * genMultiply — Week 2: 2-digit × 2-digit (or ×1-digit on easy), taught via the
 * area model + partial products (spec §7.2). `a`/`b` are the factors; the AreaModel
 * splits each into tens+ones to show the four partial products. Stays ≤ 9,801.
 */
export function genMultiply(seed: number, band: Band = 'medium'): ProblemSpec {
  const rng = makeRng(seed + 101)
  const a = randInt(rng, 12, 99)
  const b = band === 'easy' ? randInt(rng, 3, 9) : randInt(rng, 11, 99)
  return { id: `mult-${seed}`, skill: 'multiply', kind: 'multiply', prompt: `Tile the floor: ${a} × ${b} = ?`, target: a * b, a, b }
}

/**
 * genFactors — Week 3: list every factor pair of a number ≤ 100, and tell prime
 * from composite (4.OA.4). `target` is the number.
 */
export function genFactors(seed: number): ProblemSpec {
  const rng = makeRng(seed + 211)
  const target = randInt(rng, 6, 100)
  return { id: `fact-${seed}`, skill: 'factors', kind: 'factors', prompt: `Find all the factor pairs of ${target} — and is it prime or composite?`, target }
}

/**
 * genDivide — Week 3: 4-digit ÷ 1-digit long division via partial quotients, with
 * a meaningful remainder (spec §7.3). `a`=dividend, `b`=divisor, plus `quotient`
 * and `remainder`; `target` is the quotient. The leftover is real, not auto-handled.
 */
export function genDivide(seed: number, band: Band = 'medium'): ProblemSpec {
  const rng = makeRng(seed + 307)
  const divisor = randInt(rng, 2, 9)
  const dividend = band === 'easy' ? randInt(rng, 20, 199) : randInt(rng, 100, 9999)
  const quotient = Math.floor(dividend / divisor)
  const remainder = dividend % divisor
  return { id: `div-${seed}`, skill: 'long_division', kind: 'divide', prompt: `Share fairly: ${dividend} ÷ ${divisor} = ?`, target: quotient, a: dividend, b: divisor, quotient, remainder }
}

// POWER_NAMES is re-exported so chore UIs can label rounding places without a
// second import path; the generators above already honour those names.
export { POWER_NAMES }
