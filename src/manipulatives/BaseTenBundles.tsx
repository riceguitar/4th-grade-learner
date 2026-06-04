/**
 * BaseTenBundles — Stocking the Pantry: standard-algorithm +/− with regrouping
 * (CONTRACTS.md §"Manipulatives", spec §7.4/§4.5).
 *
 * The whole point is to give Alana the *paper* — a place to slash, borrow, and
 * carry — not to make her hold regrouping in her head. So the column algorithm is
 * a real workspace:
 *
 *   SUBTRACTION — tap a top digit to BORROW: its left neighbor is crossed out and
 *     its new (−1) value written above (chaining over zeros, which become 9s), and
 *     this column gets a little "1" so 2 reads as 12. Exactly the pencil move.
 *   ADDITION — tap above a column to write a little CARRY (1, then 2, then clear).
 *
 * Entry stays per-column (right-to-left, active column highlighted) — never a
 * calculator. Base-ten craft pieces sit alongside as the concrete aid. The marks
 * are scratch only; the answer is still validated against a±b. Wrong → warm,
 * in-fiction recount (never a red-X).
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { useDigitKeys } from '@/manipulatives/useDigitKeys'
import { EquationPane } from '@/manipulatives/EquationPane'
import { commas, toWords } from '@/engine/numberWords'
import { numberToDigits } from '@/engine/placeValue'

const PLACE_SHORT = ['ones', 'tens', 'hundreds', 'thousands', 'ten-thousands', 'hundred-thousands']

/** Blank out leading zeros for a clean operand display (08709 → " 8709"). */
function blankLeadingZeros(highToLow: number[]): (number | '')[] {
  let started = false
  return highToLow.map((d, i) => {
    if (!started && d === 0 && i < highToLow.length - 1) return ''
    started = true
    return d
  })
}

/** Base-ten piece counts {hundreds, tens, ones} for the concrete aid (≤ 4 digits). */
function pieces(n: number): { hundreds: number; tens: number; ones: number } {
  const v = Math.abs(Math.floor(n))
  return { hundreds: Math.floor(v / 100), tens: Math.floor((v % 100) / 10), ones: v % 10 }
}

function PieceRow({ n }: { n: number }) {
  const p = pieces(n)
  return (
    <div className="flex flex-wrap items-end gap-2">
      {Array.from({ length: p.hundreds }).map((_, i) => (
        <span key={`h${i}`} title="hundred" className="glued inline-block h-7 w-7 rounded-sm border border-kraftd bg-leaf/50" />
      ))}
      {Array.from({ length: p.tens }).map((_, i) => (
        <span key={`t${i}`} title="ten" className="glued inline-block h-7 w-2 rounded-sm border border-kraftd bg-glow/70" />
      ))}
      {Array.from({ length: p.ones }).map((_, i) => (
        <span key={`o${i}`} title="one" className="glued inline-block h-2.5 w-2.5 rounded-[2px] border border-kraftd bg-berry/70" />
      ))}
      {p.hundreds + p.tens + p.ones === 0 && <span className="text-sm italic text-inksoft">empty</span>}
    </div>
  )
}

export interface SubMark {
  /** New value written above this digit after it was crossed out (borrowed from). */
  slashedTo: number | null
  /** This column received a borrowed ten (the little "1", so 2 reads as 12). */
  plusTen: boolean
}

/**
 * Pure borrow: column `i` (display order high→low) receives a ten; take 1 from the
 * left, chaining across zeros (each crossed-out 0 becomes a 9). Returns new marks.
 */
export function applyBorrow(prev: SubMark[], aDigits: number[], i: number): SubMark[] {
  if (i <= 0 || prev[i].plusTen) return prev
  const w = prev.map((m) => ({ ...m }))
  w[i].plusTen = true
  let j = i - 1
  while (j >= 0) {
    const cur = w[j].slashedTo ?? aDigits[j]
    if (cur > 0) {
      w[j].slashedTo = cur - 1
      break
    }
    w[j].slashedTo = 9
    j -= 1
  }
  return w
}

/**
 * What to write ABOVE a top digit. The borrowed-ten "1" must align with whatever
 * the column's *current* value is:
 *   - borrowed-from AND borrowed-into  → the new value, e.g. 8→7 then +10 = "17"
 *   - only borrowed-from               → just the new value, e.g. "3"
 *   - only borrowed-into (no slash)    → nothing here; the "1" goes inline as in "10"
 */
export function regroupAbove(m: SubMark): string {
  if (m.plusTen && m.slashedTo != null) return `1${m.slashedTo}`
  if (m.slashedTo != null) return String(m.slashedTo)
  return ''
}

export function BaseTenBundles({ spec, onAttempt, onComplete }: ManipProps) {
  const a = spec.a ?? 0
  const b = spec.b ?? 0
  const op = spec.op ?? '+'
  const target = Number(spec.target)
  const sign = op === '+' ? '+' : '−'

  const maxLen = useMemo(
    () => Math.max(String(Math.abs(a)).length, String(Math.abs(b)).length, String(Math.abs(target)).length),
    [a, b, target],
  )
  // Numeric top-operand digits (high → low) for the borrow math; b for display only.
  const aDigits = useMemo(() => numberToDigits(a, maxLen).reverse(), [a, maxLen])
  const bDisp = useMemo(() => blankLeadingZeros(numberToDigits(b, maxLen).reverse()), [b, maxLen])

  // Answer columns (display order high → low). null = empty. Active = the place
  // she's filling, starts at the ones (right-most).
  const [cols, setCols] = useState<(number | null)[]>(() => Array(maxLen).fill(null))
  const [activeIndex, setActiveIndex] = useState(maxLen - 1)
  // Regrouping scratch.
  const [subMarks, setSubMarks] = useState<SubMark[]>(() =>
    Array.from({ length: maxLen }, () => ({ slashedTo: null, plusTen: false })),
  )
  const [carries, setCarries] = useState<number[]>(() => Array(maxLen).fill(0))

  const [solved, setSolved] = useState(false)
  const [attemptNo, setAttemptNo] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  const entered = useMemo(() => {
    if (cols.every((c) => c === null)) return null
    return Number(cols.map((c) => c ?? 0).join(''))
  }, [cols])
  const ledgerValue = solved ? target : (entered ?? a)
  const activePlace = PLACE_SHORT[maxLen - 1 - activeIndex] ?? 'place'

  // --- answer entry (per place column) ---
  function tapDigit(d: number) {
    if (solved) return
    setCols((prev) => {
      const next = [...prev]
      next[activeIndex] = d
      return next
    })
    setActiveIndex((i) => (i > 0 ? i - 1 : 0))
    setFeedback(null)
  }
  function backspace() {
    if (solved) return
    let idx = activeIndex
    if (cols[idx] === null && idx < maxLen - 1) idx += 1
    setCols((prev) => {
      const next = [...prev]
      next[idx] = null
      return next
    })
    setActiveIndex(idx)
    setFeedback(null)
  }

  // --- regrouping scratch ---
  function borrowInto(i: number) {
    if (solved || op !== '-' || i <= 0) return
    setSubMarks((prev) => applyBorrow(prev, aDigits, i))
  }
  function cycleCarry(i: number) {
    if (solved || op !== '+') return
    setCarries((prev) => {
      const c = [...prev]
      c[i] = (c[i] + 1) % 3
      return c
    })
  }
  function clearMarks() {
    setSubMarks(Array.from({ length: maxLen }, () => ({ slashedTo: null, plusTen: false })))
    setCarries(Array(maxLen).fill(0))
  }

  function submit() {
    if (entered === null) return
    const value = entered
    const correct = value === target
    setAttemptNo((no) => no + 1)
    onAttempt({ correct, response: String(value), usedManip: true })
    if (correct) {
      setSolved(true)
      setFeedback({
        ok: true,
        text: `Pantry stocked — ${commas(a)} ${sign} ${commas(b)} = ${commas(value)}. The shelves fill and a lantern warms the storeroom. 🪔`,
      })
      onComplete({ value })
    } else {
      const overUnder = value > target ? 'a little over' : 'a little short'
      setFeedback({
        ok: false,
        text: `The crates come up ${overUnder} — you wrote ${commas(value)} (“${toWords(value)}”). The shopkeeper warmly hands them back: “Let's recount one column at a time — did every ten get bundled?” Nothing breaks; try again.`,
      })
    }
  }

  // Physical keyboard: type digits, Backspace to undo, Enter to submit, ←/→ to
  // move between place-columns (← = toward the higher places, → = toward the ones).
  useDigitKeys({
    enabled: !solved,
    onDigit: tapDigit,
    onBackspace: backspace,
    onEnter: submit,
    onLeft: () => setActiveIndex((i) => Math.max(0, i - 1)),
    onRight: () => setActiveIndex((i) => Math.min(maxLen - 1, i + 1)),
  })

  const stockPct = solved ? 100 : Math.min(90, attemptNo * 25 + cols.filter((c) => c !== null).length * 8)
  const anyMarks = subMarks.some((m) => m.plusTen || m.slashedTo !== null) || carries.some((c) => c > 0)

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        🪔 {spec.prompt}
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">Stock the pantry</div>

          {/* Base-ten craft pieces (the concrete aid). */}
          <div className="mb-4 space-y-2 rounded-xl border-2 border-kraftd/40 bg-paper px-3 py-2">
            <div className="flex items-center gap-3">
              <span className="w-12 text-right font-hand text-lg text-ink">{commas(a)}</span>
              <PieceRow n={a} />
            </div>
            <div className="flex items-center gap-3">
              <span className="w-12 text-right font-hand text-lg text-ink">{sign}{commas(b)}</span>
              <PieceRow n={b} />
            </div>
          </div>

          {/* The standard column algorithm — a real scratch workspace. */}
          <div className="mx-auto w-fit rounded-xl border-2 border-kraftd/40 bg-paper px-5 pb-3 pt-2 font-hand text-3xl text-ink">
            {/* regroup row: carry boxes (add) or crossed-out new values (sub) */}
            <div className="flex h-6 items-end justify-end gap-2 leading-none">
              {Array.from({ length: maxLen }).map((_, i) =>
                op === '+' ? (
                  <button
                    key={`mk${i}`}
                    type="button"
                    onClick={() => cycleCarry(i)}
                    disabled={solved}
                    aria-label={`carry into the ${PLACE_SHORT[maxLen - 1 - i]} place`}
                    className="w-8 rounded text-center text-lg text-berry transition hover:bg-glow/20 disabled:cursor-default"
                  >
                    {carries[i] > 0 ? carries[i] : <span className="text-base text-kraftd/40">·</span>}
                  </button>
                ) : (
                  <span key={`mk${i}`} className="w-8 text-center text-base leading-none text-berry">
                    {regroupAbove(subMarks[i])}
                  </span>
                ),
              )}
            </div>

            {/* top operand — tappable to borrow (subtraction) */}
            <div className="flex justify-end gap-2">
              {aDigits.map((d, i) => {
                const m = subMarks[i]
                const inner = (
                  <span className="relative inline-flex w-8 items-end justify-center">
                    {op === '-' && m.plusTen && m.slashedTo == null && (
                      <span className="absolute -left-1 top-0 text-base leading-none text-berry">1</span>
                    )}
                    <span className={op === '-' && m.slashedTo != null ? 'text-inksoft line-through decoration-berry/80 decoration-[3px]' : ''}>
                      {d}
                    </span>
                  </span>
                )
                return op === '-' && i > 0 && !solved ? (
                  <button key={`ac${i}`} type="button" onClick={() => borrowInto(i)} className="w-8 rounded transition hover:bg-glow/20" aria-label={`borrow into the ${PLACE_SHORT[maxLen - 1 - i]} place`}>
                    {inner}
                  </button>
                ) : (
                  <span key={`ac${i}`} className="w-8 text-center">{inner}</span>
                )
              })}
            </div>

            {/* bottom operand */}
            <div className="flex items-center justify-end gap-2 border-b-2 border-ink pb-1">
              <span className="mr-1 text-inksoft">{sign}</span>
              {bDisp.map((d, i) => (
                <span key={`bc${i}`} className="w-8 text-center">{d}</span>
              ))}
            </div>

            {/* answer — per-column entry, right to left */}
            <div className="flex justify-end gap-2 pt-1.5">
              {cols.map((c, i) => {
                const isActive = i === activeIndex && !solved
                return (
                  <button
                    key={`rc${i}`}
                    type="button"
                    onClick={() => !solved && setActiveIndex(i)}
                    aria-label={`${PLACE_SHORT[maxLen - 1 - i]} place answer`}
                    className={[
                      'h-11 w-8 rounded-md text-center transition',
                      solved ? 'text-good' : c !== null ? 'text-good' : 'text-kraftd',
                      isActive ? 'bg-glow/50 ring-2 ring-berry' : 'hover:bg-glow/20',
                    ].join(' ')}
                  >
                    {c !== null ? c : isActive ? '▯' : '·'}
                  </button>
                )
              })}
            </div>
          </div>

          {/* how-to + clear */}
          <div className="mt-2 text-center">
            <p className="font-serif text-sm text-inksoft">
              {op === '-'
                ? 'Not enough in a column? Tap the top number to borrow 10 from its neighbor.'
                : 'Carried a ten? Tap above the next column to write a little 1.'}
            </p>
            {!solved && (
              <p className="mt-1 font-serif text-sm text-inksoft">
                {activeIndex === maxLen - 1 ? 'Start with the ' : 'Now the '}
                <b className="text-ink">{activePlace}</b>
                {activeIndex === maxLen - 1 ? ' — the right-most column.' : ' column.'}
              </p>
            )}
            {anyMarks && !solved && (
              <button type="button" onClick={clearMarks} className="mt-1 font-serif text-xs text-berry underline">
                ✏️ clear my marks
              </button>
            )}
          </div>

          {/* digit pad */}
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => tapDigit(d)}
                disabled={solved}
                className="glued h-[46px] w-[46px] rounded-xl border-2 border-kraftd bg-kraft/40 font-hand text-xl text-ink transition active:translate-y-[2px] disabled:opacity-50"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={backspace}
              disabled={solved}
              aria-label="Undo last digit"
              className="glued h-[46px] w-[46px] rounded-xl border-2 border-kraftd bg-paper2 font-hand text-xl text-inksoft transition active:translate-y-[2px] disabled:opacity-50"
            >
              ⌫
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-inksoft/80">Type a number or tap · Enter to stock the shelves</p>
        </div>

        <EquationPane value={ledgerValue} />
      </div>

      <div className="mx-auto mt-5 max-w-md">
        <div className="mb-1 text-center text-sm text-inksoft">Pantry stock coming in…</div>
        <div className="h-3 overflow-hidden rounded-full border border-kraftd bg-paper2">
          <div className="h-full rounded-full bg-good transition-[width] duration-500" style={{ width: `${stockPct}%` }} />
        </div>
      </div>

      <div className="mt-4 text-center">
        {!solved && (
          <button type="button" onClick={submit} className="glued rounded-full bg-good px-6 py-3 font-hand text-lg text-paper transition active:translate-y-[3px]">
            🪔 Stock the shelves
          </button>
        )}
        {feedback && (
          <p className={['mx-auto mt-4 max-w-xl text-lg leading-relaxed', feedback.ok ? 'text-good' : 'text-ink'].join(' ')}>
            {feedback.text}
          </p>
        )}
      </div>
    </div>
  )
}
