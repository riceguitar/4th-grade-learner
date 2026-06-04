/**
 * numberWords — turn a number into its English word form, and into a
 * comma-grouped string. Ported faithfully from the validated prototype
 * (`prototype/index.html`) so the live "Story Ledger" reads exactly the
 * same words the child saw in the design.
 *
 * EXACT contract (see CONTRACTS.md):
 *   toWords(0)       === 'zero'
 *   toWords(407)     === 'Four hundred seven'
 *   toWords(240006)  === 'Two hundred forty thousand, six'
 *   toWords(52406)   === 'Fifty-two thousand, four hundred six'
 *   toWords(1000000) === 'one million'
 *   commas(n)        === n.toLocaleString('en-US')
 *
 * Grade-4 ceiling: numbers up to 1,000,000.
 */

const ONES = [
  '',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
]

const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

/** Words for any value 0..999 (no leading capital, no commas). */
function under1000(n: number): string {
  let s = ''
  if (n >= 100) {
    s += ONES[Math.floor(n / 100)] + ' hundred'
    n %= 100
    if (n) s += ' '
  }
  if (n >= 20) {
    s += TENS[Math.floor(n / 10)]
    n %= 10
    if (n) s += '-' + ONES[n]
  } else if (n > 0) {
    s += ONES[n]
  }
  return s
}

/** English word form of a whole number 0..1,000,000. */
export function toWords(n: number): string {
  if (n === 0) return 'zero'
  if (n === 1000000) return 'one million'
  let s = ''
  const th = Math.floor(n / 1000)
  const rest = n % 1000
  if (th) {
    s += under1000(th) + ' thousand'
    if (rest) s += ', '
  }
  if (rest) s += under1000(rest)
  // Capitalise the first letter (the leading word).
  return s.replace(/^\w/, (c) => c.toUpperCase())
}

/** Comma-grouped standard form, e.g. 52406 → "52,406". */
export function commas(n: number): string {
  return n.toLocaleString('en-US')
}
