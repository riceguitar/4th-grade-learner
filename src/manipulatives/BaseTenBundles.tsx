/**
 * BaseTenBundles — Stocking the Pantry: standard-algorithm +/− with regrouping
 * (CONTRACTS.md §"Manipulatives", spec §7.4/§4.5).
 *
 * Uses spec.a / spec.b / spec.op. Three things side-by-side, concrete →
 * abstract:
 *   - base-ten craft pieces for each operand (flats = hundreds, rods = tens,
 *     units = ones) so the regrouping is *visible*,
 *   - the standard column algorithm she works one place at a time,
 *   - a cozy "stock bar" that fills as the pantry comes in (rep-as-work, never x/y).
 *
 * She types the answer digit-by-digit (a tap-friendly digit pad), then submits:
 *   submit → onAttempt (every time);
 *   value === a±b → onComplete + warm "pantry stocked" glow,
 *   otherwise a warm, in-fiction redo (the crate count comes up short / over —
 *   "let's recount this column together"), NO red-X.
 *
 * Two representations live side-by-side: the making panel (pieces + columns)
 * and the EquationPane Story Ledger showing the running total.
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { EquationPane } from '@/manipulatives/EquationPane'
import { commas, toWords } from '@/engine/numberWords'
import { numberToDigits } from '@/engine/placeValue'

/** Break a number into base-ten piece counts {hundreds, tens, ones} (≤ 4 digits). */
function pieces(n: number): { hundreds: number; tens: number; ones: number } {
  const v = Math.abs(Math.floor(n))
  return {
    hundreds: Math.floor(v / 100),
    tens: Math.floor((v % 100) / 10),
    ones: v % 10,
  }
}

/** A small row of base-ten craft pieces for one operand. */
function PieceRow({ n }: { n: number }) {
  const p = pieces(n)
  return (
    <div className="flex flex-wrap items-end gap-2">
      {/* Flats = hundreds. */}
      {Array.from({ length: p.hundreds }).map((_, i) => (
        <span
          key={`h${i}`}
          title="hundred"
          className="glued inline-block h-7 w-7 rounded-sm border border-kraftd bg-leaf/50"
        />
      ))}
      {/* Rods = tens. */}
      {Array.from({ length: p.tens }).map((_, i) => (
        <span
          key={`t${i}`}
          title="ten"
          className="glued inline-block h-7 w-2 rounded-sm border border-kraftd bg-glow/70"
        />
      ))}
      {/* Units = ones. */}
      {Array.from({ length: p.ones }).map((_, i) => (
        <span
          key={`o${i}`}
          title="one"
          className="glued inline-block h-2.5 w-2.5 rounded-[2px] border border-kraftd bg-berry/70"
        />
      ))}
      {p.hundreds + p.tens + p.ones === 0 && (
        <span className="text-sm italic text-inksoft">empty</span>
      )}
    </div>
  )
}

export function BaseTenBundles({ spec, onAttempt, onComplete }: ManipProps) {
  const a = spec.a ?? 0
  const b = spec.b ?? 0
  const op = spec.op ?? '+'
  const target = Number(spec.target)
  const sign = op === '+' ? '+' : '−'

  // Column digits, high → low, aligned across both operands and the answer.
  const maxLen = useMemo(
    () =>
      Math.max(
        String(Math.abs(a)).length,
        String(Math.abs(b)).length,
        String(Math.abs(target)).length,
      ),
    [a, b, target],
  )
  // Little-endian → reverse for left-to-right (high → low) display.
  const aCols = numberToDigits(a, maxLen).reverse()
  const bCols = numberToDigits(b, maxLen).reverse()

  const [entry, setEntry] = useState('')
  const [solved, setSolved] = useState(false)
  const [attemptNo, setAttemptNo] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  const typedValue = entry === '' ? NaN : Number(entry)
  const ledgerValue = solved ? target : Number.isFinite(typedValue) ? typedValue : a

  function tapDigit(d: number) {
    if (solved) return
    if (entry.length >= maxLen + 1) return // never longer than the answer can be
    setEntry((e) => (e === '0' ? String(d) : e + d))
    setFeedback(null)
  }

  function backspace() {
    if (solved) return
    setEntry((e) => e.slice(0, -1))
    setFeedback(null)
  }

  function submit() {
    if (entry === '') return
    const value = Number(entry)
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
      // Warm, in-fiction, debuggable consequence — recount, never a red-X.
      const overUnder = value > target ? 'a little over' : 'a little short'
      setFeedback({
        ok: false,
        text: `The crates come up ${overUnder} — you wrote ${commas(value)} (“${toWords(value)}”). The shopkeeper warmly hands them back: “Let's recount one column at a time — did every ten get bundled?” Nothing breaks; try again.`,
      })
    }
  }

  // Stock bar: gentle "work coming in" fill, never an x/y score.
  const stockPct = solved ? 100 : Math.min(90, attemptNo * 30 + (entry ? 20 : 0))

  // Right-aligned answer characters for the column display.
  const answerChars = (entry === '' ? '' : entry).padStart(maxLen, ' ').split('')

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        🪔 {spec.prompt}
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — base-ten pieces + the column algorithm. */}
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            Stock the pantry
          </div>

          {/* Base-ten craft pieces for each operand. */}
          <div className="mb-4 space-y-2 rounded-xl border-2 border-kraftd/40 bg-paper px-3 py-2">
            <div className="flex items-center gap-3">
              <span className="w-12 text-right font-hand text-lg text-ink">{commas(a)}</span>
              <PieceRow n={a} />
            </div>
            <div className="flex items-center gap-3">
              <span className="w-12 text-right font-hand text-lg text-ink">
                {sign}
                {commas(b)}
              </span>
              <PieceRow n={b} />
            </div>
          </div>

          {/* The standard column algorithm. */}
          <div className="mx-auto w-fit rounded-xl border-2 border-kraftd/40 bg-paper px-5 py-3 font-hand text-3xl text-ink">
            <div className="flex justify-end gap-2">
              {aCols.map((d, i) => (
                <span key={`ac${i}`} className="w-7 text-center">
                  {d}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-end gap-2 border-b-2 border-ink pb-1">
              <span className="mr-1 text-inksoft">{sign}</span>
              {bCols.map((d, i) => (
                <span key={`bc${i}`} className="w-7 text-center">
                  {d}
                </span>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-1 text-good">
              {answerChars.map((ch, i) => (
                <span key={`rc${i}`} className="w-7 text-center">
                  {ch === ' ' ? '·' : ch}
                </span>
              ))}
            </div>
          </div>

          {/* Tap-friendly digit pad + backspace. */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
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
          <div
            className="h-full rounded-full bg-good transition-[width] duration-500"
            style={{ width: `${stockPct}%` }}
          />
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
          <p
            className={[
              'mx-auto mt-4 max-w-xl text-lg leading-relaxed',
              feedback.ok ? 'text-good' : 'text-ink',
            ].join(' ')}
          >
            {feedback.text}
          </p>
        )}
      </div>
    </div>
  )
}
