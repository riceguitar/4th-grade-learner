/**
 * placeValue — the math under "every digit has a home, every thing has its
 * place." Pure helpers shared by the Place-Value Chart / Plaque Builder and
 * the comparison/expanded-form views.
 *
 * Convention: digit arrays are little-endian — index 0 = ones, index 1 = tens,
 * etc. — to match the prototype's builder (`curDigits[0]` is the ones shelf).
 */

/** Labels for each place, low → high (index matches digit-array index). */
export const POWER_NAMES = [
  'ones',
  'tens',
  'hundreds',
  'thousands',
  'ten-thousands',
  'hundred-thousands',
] as const

/** Title-case shelf labels for the builder UI, low → high. */
export const PLACE_LABELS = [
  'Ones',
  'Tens',
  'Hundreds',
  'Thousands',
  'Ten-Thousands',
  'Hundred-Thousands',
] as const

/**
 * Combine little-endian digits into a number.
 * e.g. [7,0,4] → 407 (7 ones + 0 tens + 4 hundreds).
 */
export function digitsToNumber(d: number[]): number {
  let n = 0
  for (let p = 0; p < d.length; p++) {
    n += (d[p] || 0) * Math.pow(10, p)
  }
  return n
}

/**
 * Split a number into `len` little-endian digits (index 0 = ones).
 * e.g. numberToDigits(407, 3) → [7,0,4].
 */
export function numberToDigits(n: number, len: number): number[] {
  const out: number[] = []
  let v = Math.floor(Math.abs(n))
  for (let i = 0; i < len; i++) {
    out.push(v % 10)
    v = Math.floor(v / 10)
  }
  return out
}

/**
 * Expanded form, high → low, keeping internal zero places so the
 * placeholder-zero stays visible.
 * e.g. expandedForm(407) → [400, 0, 7]; expandedForm(0) → [0].
 */
export function expandedForm(n: number): number[] {
  if (n === 0) return [0]
  const s = String(Math.floor(Math.abs(n)))
  const len = s.length
  const parts: number[] = []
  for (let i = 0; i < len; i++) {
    const digit = Number(s[i])
    const power = len - 1 - i
    parts.push(digit * Math.pow(10, power))
  }
  return parts
}

/** Compare two numbers, returning the glyph the gatekeeper would place. */
export function compare(a: number, b: number): '<' | '>' | '=' {
  if (a < b) return '<'
  if (a > b) return '>'
  return '='
}
