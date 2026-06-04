/**
 * BaseTenBundles — Stocking the Pantry: standard-algorithm +/− with regrouping
 * (CONTRACTS.md §"Manipulatives", spec §7.4/§4.5).
 *
 * Uses spec.a / spec.b / spec.op. Three things side-by-side, concrete → abstract:
 *   - base-ten craft pieces for each operand (flats = hundreds, rods = tens,
 *     units = ones) so the regrouping is *visible*,
 *   - the standard column algorithm she works ONE PLACE AT A TIME, right to left,
 *   - a cozy "stock bar" that fills as the pantry comes in (rep-as-work, never x/y).
 *
 * Entry model (this is the important part): the answer is a row of fixed
 * place-columns, NOT a running calculator number. The active column starts at the
 * ONES (right-most) and is clearly highlighted; tapping a digit drops it into THAT
 * column and steps left to the next place — exactly like working it on paper. She
 * can also tap any column to go back and fix it. Digits never "shove" sideways.
 *
 * submit → onAttempt (every time); value === a±b → onComplete + warm glow;
 * otherwise a warm, in-fiction recount (never a red-X).
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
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

/** Break a number into base-ten piece counts {hundreds, tens, ones} (≤ 4 digits). */
function pieces(n: number): { hundreds: number; tens: number; ones: number } {
  const v = Math.abs(Math.floor(n))
  return { hundreds: Math.floor(v / 100), tens: Math.floor((v % 100) / 10), ones: v % 10 }
}

/** A small row of base-ten craft pieces for one operand. */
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

export function BaseTenBundles({ spec, onAttempt, onComplete }: ManipProps) {
  const a = spec.a ?? 0
  const b = spec.b ?? 0
  const op = spec.op ?? '+'
  const target = Number(spec.target)
  const sign = op === '+' ? '+' : '−'

  // Column count, high → low, aligned across both operands and the answer.
  const maxLen = useMemo(
    () => Math.max(String(Math.abs(a)).length, String(Math.abs(b)).length, String(Math.abs(target)).length),
    [a, b, target],
  )
  // Little-endian → reverse for left-to-right (high → low) display.
  const aCols = blankLeadingZeros(numberToDigits(a, maxLen).reverse())
  const bCols = blankLeadingZeros(numberToDigits(b, maxLen).reverse())

  // The answer as fixed place-columns (display order = high → low). null = empty.
  const [cols, setCols] = useState<(number | null)[]>(() => Array(maxLen).fill(null))
  // Active column starts at the ONES (right-most) — work right to left.
  const [activeIndex, setActiveIndex] = useState(maxLen - 1)
  const [solved, setSolved] = useState(false)
  const [attemptNo, setAttemptNo] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  const entered = useMemo(() => {
    if (cols.every((c) => c === null)) return null
    return Number(cols.map((c) => c ?? 0).join(''))
  }, [cols])
  const ledgerValue = solved ? target : (entered ?? a)
  const activePlace = PLACE_SHORT[maxLen - 1 - activeIndex] ?? 'place'

  function tapDigit(d: number) {
    if (solved) return
    setCols((prev) => {
      const next = [...prev]
      next[activeIndex] = d
      return next
    })
    setActiveIndex((i) => (i > 0 ? i - 1 : 0)) // step left to the next place
    setFeedback(null)
  }

  function backspace() {
    if (solved) return
    // If the active column is already empty (we just stepped left after filling),
    // step back toward the ones and clear that one — i.e. undo the last entry.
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

  const stockPct = solved ? 100 : Math.min(90, attemptNo * 25 + cols.filter((c) => c !== null).length * 8)

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        🪔 {spec.prompt}
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — base-ten pieces + the column algorithm. */}
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">Stock the pantry</div>

          {/* Base-ten craft pieces for each operand. */}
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

          {/* The standard column algorithm — answer is per-column, right to left. */}
          <div className="mx-auto w-fit rounded-xl border-2 border-kraftd/40 bg-paper px-5 py-3 font-hand text-3xl text-ink">
            <div className="flex justify-end gap-2">
              {aCols.map((d, i) => (
                <span key={`ac${i}`} className="w-8 text-center">{d}</span>
              ))}
            </div>
            <div className="flex items-center justify-end gap-2 border-b-2 border-ink pb-1">
              <span className="mr-1 text-inksoft">{sign}</span>
              {bCols.map((d, i) => (
                <span key={`bc${i}`} className="w-8 text-center">{d}</span>
              ))}
            </div>
            {/* The answer row — each column is its own slot you tap into. */}
            <div className="flex justify-end gap-2 pt-1.5">
              {cols.map((c, i) => {
                const isActive = i === activeIndex && !solved
                return (
                  <button
                    key={`rc${i}`}
                    type="button"
                    onClick={() => !solved && setActiveIndex(i)}
                    aria-label={`${PLACE_SHORT[maxLen - 1 - i]} place`}
                    className={[
                      'h-11 w-8 rounded-md text-center align-middle transition',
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

          {/* Which place am I filling? */}
          {!solved && (
            <p className="mt-2 text-center font-serif text-sm text-inksoft">
              {activeIndex === maxLen - 1 ? 'Start with the ' : 'Now the '}
              <b className="text-ink">{activePlace}</b>
              {activeIndex === maxLen - 1 ? ' — the right-most column.' : ' column.'}
            </p>
          )}

          {/* Tap-friendly digit pad + backspace. */}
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
        </div>

        {/* RIGHT — the live Story Ledger. */}
        <EquationPane value={ledgerValue} />
      </div>

      {/* Stock bar — work coming in, never a score. */}
      <div className="mx-auto mt-5 max-w-md">
        <div className="mb-1 text-center text-sm text-inksoft">Pantry stock coming in…</div>
        <div className="h-3 overflow-hidden rounded-full border border-kraftd bg-paper2">
          <div className="h-full rounded-full bg-good transition-[width] duration-500" style={{ width: `${stockPct}%` }} />
        </div>
      </div>

      <div className="mt-4 text-center">
        {!solved && (
          <button
            type="button"
            onClick={submit}
            className="glued rounded-full bg-good px-6 py-3 font-hand text-lg text-paper transition active:translate-y-[3px]"
          >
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
