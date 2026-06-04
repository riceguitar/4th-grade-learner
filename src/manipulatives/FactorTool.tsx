/**
 * FactorTool — the Mill-Gears factor-pair bench (CONTRACTS.md §"Manipulatives",
 * spec §1 / 4.OA.4: Mill & Orchard Lane, "Generosity / fair-sharing").
 *
 * Down at the old mill, gears only turn smoothly when their teeth mesh *evenly* —
 * when one gear's size divides the great wheel's size with nothing left over.
 * Alana's job is to find EVERY pair of gear-sizes that meshes the target wheel:
 * each pair a × b is also a rectangle b rows tall and a wide, so the two reps are
 *   LEFT  = the meshing bench: a stepper pair she sets, plus the little
 *           gear-rectangles of every pair she's already found, and
 *   RIGHT = the Mill Ledger: the running list "a × b = target" with the count.
 *
 * Flow, faithful to the house style (PlaceValueChart / BaseTenBundles):
 *   1. set two whole numbers (steppers, a digit pad, or the physical keyboard),
 *   2. "Mesh the gears" → onAttempt EVERY time:
 *        a × b === target and not already found → the pair clicks into the rack,
 *        otherwise a warm, in-fiction "those gears don't mesh" (NO red-X),
 *   3. when every pair is on the rack, she labels the wheel PRIME (only 1×itself)
 *      or COMPOSITE (more than one pair) — that choice is also an onAttempt,
 *   4. all pairs found + the right label → onComplete({ value: target }) + glow.
 *
 * There is no timer, no score, no streak: a "I think I've found them all" door is
 * always open, and if a pair is still missing she's gently told to keep looking,
 * never marked wrong.
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { useDigitKeys } from '@/manipulatives/useDigitKeys'
import { EquationPane } from '@/manipulatives/EquationPane'
import { commas } from '@/engine/numberWords'

/** A found factor pair, normalized so the smaller side is `lo`. */
interface Pair {
  lo: number
  hi: number
}

/** All factor pairs of n (lo ≤ hi), in ascending order of the small side. */
function allFactorPairs(n: number): Pair[] {
  const out: Pair[] = []
  if (!Number.isFinite(n) || n < 1) return out
  for (let d = 1; d * d <= n; d++) {
    if (n % d === 0) out.push({ lo: d, hi: n / d })
  }
  return out
}

/** Canonical key for a pair so order (3×4 vs 4×3) never double-counts. */
function pairKey(a: number, b: number): string {
  const lo = Math.min(a, b)
  const hi = Math.max(a, b)
  return `${lo}x${hi}`
}

/** Which stepper field the keyboard / pad is currently typing into. */
type Field = 'a' | 'b'

export function FactorTool({ spec, onAttempt, onComplete }: ManipProps) {
  const target = Number(spec.target)

  // The truth set — every pair that meshes — computed once from the wheel size.
  const truth = useMemo(() => allFactorPairs(target), [target])
  const truthKeys = useMemo(() => new Set(truth.map((p) => pairKey(p.lo, p.hi))), [truth])
  // Prime iff its only pair is 1 × itself (so exactly one pair, target > 1).
  const isPrime = truth.length === 1 && target > 1

  // The two gear-sizes she's currently testing.
  const [a, setA] = useState<number>(1)
  const [b, setB] = useState<number>(target)
  const [field, setField] = useState<Field>('a')
  // Typing builds a multi-digit number; the first keystroke after a mesh/step
  // replaces, subsequent ones append (like a calculator field).
  const [fresh, setFresh] = useState<boolean>(true)

  // The rack of pairs she has found so far (insertion order).
  const [found, setFound] = useState<Pair[]>([])
  const foundKeys = useMemo(() => new Set(found.map((p) => pairKey(p.lo, p.hi))), [found])

  const [label, setLabel] = useState<'prime' | 'composite' | null>(null)
  const [solved, setSolved] = useState(false)
  const [feedback, setFeedback] = useState<{ tone: 'warm' | 'glad' | 'win'; text: string } | null>(null)

  const allFound = found.length === truth.length && truth.length > 0
  const product = a * b

  // ---- setting the two gear-sizes -------------------------------------------

  function clampSize(n: number): number {
    if (!Number.isFinite(n) || n < 1) return 1
    // Gear-sizes never need to exceed the wheel itself.
    return Math.min(n, target)
  }

  function setField_(which: Field, value: number) {
    if (which === 'a') setA(clampSize(value))
    else setB(clampSize(value))
  }

  function step(which: Field, delta: number) {
    if (solved) return
    setField(which)
    setFresh(true)
    setFeedback(null)
    setField_(which, (which === 'a' ? a : b) + delta)
  }

  function typeDigit(d: number) {
    if (solved) return
    const cur = field === 'a' ? a : b
    const next = fresh ? d : cur * 10 + d
    setField_(field, next)
    setFresh(false)
    setFeedback(null)
  }

  function backspace() {
    if (solved) return
    const cur = field === 'a' ? a : b
    const next = Math.floor(cur / 10)
    setField_(field, next < 1 ? 1 : next)
    setFresh(false)
    setFeedback(null)
  }

  function focusField(which: Field) {
    if (solved) return
    setField(which)
    setFresh(true)
  }

  // ---- meshing a pair --------------------------------------------------------

  function meshGears() {
    if (solved) return
    const lo = Math.min(a, b)
    const hi = Math.max(a, b)
    const key = pairKey(lo, hi)
    const meshes = a >= 1 && b >= 1 && a * b === target
    const already = foundKeys.has(key)

    // EVERY mesh attempt is logged — correct only when it's a genuine new pair.
    const correct = meshes && !already
    onAttempt({ correct, response: `${a}×${b}=${a * b}`, usedManip: true })

    if (meshes && already) {
      setFeedback({
        tone: 'glad',
        text: `${lo} × ${hi} is already clicked onto the rack — those teeth are meshing twice now! 🪵 Try a different size of gear.`,
      })
      return
    }
    if (!meshes) {
      setFeedback({
        tone: 'warm',
        text: `${a} × ${b} makes ${commas(a * b)}, so those gears don't mesh the ${commas(target)} wheel — they'd grind and leave a tooth over. No harm done; try a different size. 🌿`,
      })
      return
    }

    // A real new pair: it clicks home.
    const nextFound = [...found, { lo, hi }].sort((p, q) => p.lo - q.lo)
    setFound(nextFound)
    setFeedback({
      tone: 'glad',
      text:
        lo === hi
          ? `${lo} × ${hi} meshes — a perfectly square gear! It clicks onto the rack. ⚙️`
          : `${lo} × ${hi} meshes evenly — the gears click onto the rack. ⚙️`,
    })
    // Ready the next guess.
    setField('a')
    setFresh(true)
  }

  // ---- "I think I've found them all" ----------------------------------------

  function checkAllFound() {
    if (solved) return
    if (allFound) {
      setFeedback({
        tone: 'glad',
        text: isPrime
          ? `Every gear is on the rack — only ${commas(target)} itself and 1 will mesh it. Now: is the ${commas(target)} wheel prime or composite?`
          : `Every gear is on the rack — all ${truth.length} pairs! Now: is the ${commas(target)} wheel prime or composite?`,
      })
      return
    }
    const missing = truth.length - found.length
    setFeedback({
      tone: 'warm',
      text: `Close! The mill still wobbles a little — there ${missing === 1 ? 'is 1 pair' : `are ${missing} pairs`} of gears that would mesh and aren't on the rack yet. Don't forget the smallest gear, 1, and the biggest, ${commas(target)} itself. Keep looking — nothing's wrong. 🔍`,
    })
  }

  // ---- prime / composite -----------------------------------------------------

  function chooseLabel(choice: 'prime' | 'composite') {
    if (solved || !allFound) return
    setLabel(choice)
    const correct = choice === (isPrime ? 'prime' : 'composite')
    onAttempt({ correct, response: `label:${choice}`, usedManip: true })

    if (correct) {
      setSolved(true)
      setFeedback({
        tone: 'win',
        text: isPrime
          ? `Prime! The ${commas(target)} wheel only meshes with 1 and itself — a lone, sturdy gear. The mill turns warm and golden. ⚙️✨`
          : `Composite! The ${commas(target)} wheel meshes ${truth.length} different ways — plenty of gears to share the work. The mill turns warm and golden, no one left short. ⚙️✨`,
      })
      onComplete({ value: target })
    } else {
      // Warm, debuggable — never a red-X.
      setFeedback({
        tone: 'warm',
        text: isPrime
          ? `Hmm — look at the rack: there's only the one pair, 1 × ${commas(target)}. A wheel with just that single pair is *prime*. Tap again when you see it. 🌿`
          : `Hmm — count the rack: ${truth.length} different pairs mesh this wheel, more than just 1 × ${commas(target)}. A wheel with more than one pair is *composite*. Tap again when you see it. 🌿`,
      })
    }
  }

  // Physical keyboard: digits type into the active field, Backspace trims it,
  // ←/→ switch which gear you're sizing, Enter meshes the current pair.
  useDigitKeys({
    enabled: !solved,
    onDigit: typeDigit,
    onBackspace: backspace,
    onEnter: meshGears,
    onLeft: () => focusField('a'),
    onRight: () => focusField('b'),
  })

  const feedbackColor =
    feedback?.tone === 'win' ? 'text-good' : feedback?.tone === 'glad' ? 'text-leaf' : 'text-ink'

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        ⚙️ {spec.prompt || `Which gears mesh the ${commas(target)} wheel evenly — and is it prime or composite?`}
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — the meshing bench. */}
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            The {commas(target)}-tooth wheel
          </div>

          {/* The two gear-size steppers + a live product readout. */}
          <div className="mx-auto mb-3 flex w-fit items-end justify-center gap-3 rounded-xl border-2 border-kraftd/40 bg-paper px-4 py-3">
            <Stepper
              label="gear A"
              value={a}
              active={field === 'a'}
              disabled={solved}
              onFocus={() => focusField('a')}
              onStep={(d) => step('a', d)}
            />
            <span className="pb-6 font-hand text-3xl text-inksoft">×</span>
            <Stepper
              label="gear B"
              value={b}
              active={field === 'b'}
              disabled={solved}
              onFocus={() => focusField('b')}
              onStep={(d) => step('b', d)}
            />
            <span className="pb-6 font-hand text-3xl text-inksoft">=</span>
            <div className="pb-6 text-center">
              <div
                className={[
                  'font-hand text-3xl',
                  product === target ? 'text-leaf' : 'text-ink',
                ].join(' ')}
              >
                {commas(product)}
              </div>
            </div>
          </div>

          {/* Digit pad — fills the highlighted gear-size. */}
          <div className="mb-2 flex flex-wrap justify-center gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => typeDigit(n)}
                disabled={solved}
                className="glued h-[44px] w-[44px] rounded-xl border-2 border-kraftd bg-kraft/40 font-hand text-xl text-ink transition active:translate-y-[2px] disabled:opacity-50"
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={backspace}
              disabled={solved}
              aria-label="Trim the last digit"
              className="glued h-[44px] w-[44px] rounded-xl border-2 border-kraftd bg-paper2 font-hand text-xl text-inksoft transition active:translate-y-[2px] disabled:opacity-50"
            >
              ⌫
            </button>
          </div>
          <p className="mb-3 text-center text-xs text-inksoft/80">
            Type or step a size into the glowing gear · ← → switch gears · Enter to mesh
          </p>

          {!solved && (
            <div className="mb-4 text-center">
              <button
                type="button"
                onClick={meshGears}
                className="glued rounded-full bg-good px-6 py-3 font-hand text-lg text-paper transition active:translate-y-[3px]"
              >
                ⚙️ Mesh the gears
              </button>
            </div>
          )}

          {/* The rack of found pairs as little gear-rectangles. */}
          <div className="rounded-xl border-2 border-kraftd/40 bg-paper px-3 py-3">
            <div className="mb-2 text-center text-[11px] uppercase tracking-wide text-inksoft">
              Gears on the rack
            </div>
            {found.length === 0 ? (
              <p className="py-2 text-center text-sm italic text-inksoft">
                No gears clicked on yet — every wheel meshes at least with 1 and itself.
              </p>
            ) : (
              <div className="flex flex-wrap items-end justify-center gap-3">
                {found.map((p) => (
                  <GearRect key={pairKey(p.lo, p.hi)} lo={p.lo} hi={p.hi} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — the Mill Ledger: list of pairs + the wheel value. */}
        <div className="space-y-4">
          <div className="paper-texture glued rounded-2xl border-2 border-kraftd/40 bg-paper px-5 py-4 font-serif">
            <div className="mb-3 font-hand text-sm uppercase tracking-wide text-inksoft">
              📜 Mill Ledger
            </div>
            <div className="mb-1 text-[11px] uppercase tracking-wide text-inksoft">
              Factor pairs of {commas(target)}
            </div>
            {found.length === 0 ? (
              <p className="text-lg italic text-inksoft">—</p>
            ) : (
              <ul className="space-y-1">
                {found.map((p) => (
                  <li key={pairKey(p.lo, p.hi)} className="font-hand text-2xl text-ink">
                    {p.lo} × {p.hi} ={' '}
                    <span className="text-leaf">{commas(target)}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-3 text-sm text-inksoft">
              {found.length} pair{found.length === 1 ? '' : 's'} meshed so far
            </div>

            {/* The wheel's value, in standard / word / expanded form. */}
            <div className="mt-4 border-t-2 border-dashed border-kraftd/40 pt-3">
              <EquationPane value={target} />
            </div>
          </div>
        </div>
      </div>

      {/* "Found them all" + prime/composite door — only graded gently. */}
      <div className="mx-auto mt-5 max-w-xl text-center">
        {!allFound && !solved && (
          <button
            type="button"
            onClick={checkAllFound}
            className="glued rounded-full border-2 border-kraftd bg-paper2 px-5 py-2.5 font-hand text-base text-ink transition active:translate-y-[2px]"
          >
            🔍 I think I've found them all
          </button>
        )}

        {allFound && (
          <div className="animate-pop">
            <div className="mb-2 font-hand text-base text-ink">
              All gears racked! Is the {commas(target)} wheel{' '}
              <b>prime</b> (only 1 × itself) or <b>composite</b> (more than one pair)?
            </div>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => chooseLabel('prime')}
                disabled={solved}
                className={[
                  'glued rounded-full px-6 py-3 font-hand text-lg transition active:translate-y-[3px] disabled:opacity-60',
                  label === 'prime' && solved
                    ? 'lantern-glow bg-good text-paper'
                    : 'border-2 border-plum bg-plum/10 text-plum',
                ].join(' ')}
              >
                Prime
              </button>
              <button
                type="button"
                onClick={() => chooseLabel('composite')}
                disabled={solved}
                className={[
                  'glued rounded-full px-6 py-3 font-hand text-lg transition active:translate-y-[3px] disabled:opacity-60',
                  label === 'composite' && solved
                    ? 'lantern-glow bg-good text-paper'
                    : 'border-2 border-leaf bg-leaf/10 text-leaf',
                ].join(' ')}
              >
                Composite
              </button>
            </div>
          </div>
        )}

        {feedback && (
          <p className={['mx-auto mt-4 max-w-xl text-lg leading-relaxed', feedbackColor].join(' ')}>
            {feedback.text}
          </p>
        )}
      </div>
    </div>
  )
}

/** A single gear-size stepper (the calm, no-keyboard path). */
function Stepper({
  label,
  value,
  active,
  disabled,
  onFocus,
  onStep,
}: {
  label: string
  value: number
  active: boolean
  disabled: boolean
  onFocus: () => void
  onStep: (delta: number) => void
}) {
  return (
    <div className="text-center">
      <div className="mb-1 text-[10px] uppercase tracking-wide text-inksoft">{label}</div>
      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => onStep(1)}
          disabled={disabled}
          aria-label={`bigger ${label}`}
          className="font-hand text-lg text-inksoft transition hover:text-ink disabled:opacity-40"
        >
          ▲
        </button>
        <button
          type="button"
          onClick={onFocus}
          disabled={disabled}
          aria-label={`type into ${label}`}
          className={[
            'flex h-[58px] w-[58px] items-center justify-center rounded-xl border-[3px] font-hand text-3xl transition',
            active ? 'border-berry bg-glow/30 text-ink ring-4 ring-berry/20' : 'border-kraftd bg-paper text-ink',
            disabled ? 'cursor-default' : 'cursor-pointer',
          ].join(' ')}
        >
          {value}
        </button>
        <button
          type="button"
          onClick={() => onStep(-1)}
          disabled={disabled}
          aria-label={`smaller ${label}`}
          className="font-hand text-lg text-inksoft transition hover:text-ink disabled:opacity-40"
        >
          ▼
        </button>
      </div>
    </div>
  )
}

/**
 * A found pair drawn as its rectangle of teeth: `lo` tall × `hi` wide. Big sides
 * are capped to a few representative columns/rows so an 100-wide gear stays tidy
 * (the exact dimensions live in the label beneath).
 */
function GearRect({ lo, hi }: { lo: number; hi: number }) {
  const MAX = 10
  const rows = Math.min(lo, MAX)
  const cols = Math.min(hi, MAX)
  const clippedW = hi > MAX
  const clippedH = lo > MAX
  return (
    <div className="text-center">
      <div
        className="glued inline-grid gap-[2px] rounded-md border border-kraftd bg-kraft/30 p-1"
        style={{ gridTemplateColumns: `repeat(${cols}, 8px)` }}
        aria-label={`${lo} by ${hi} gear`}
      >
        {Array.from({ length: rows * cols }).map((_, i) => (
          <span key={i} className="h-2 w-2 rounded-[1px] bg-leaf/70" />
        ))}
      </div>
      <div className="mt-1 font-hand text-sm text-ink">
        {lo} × {hi}
        {(clippedW || clippedH) && <span className="text-inksoft">…</span>}
      </div>
    </div>
  )
}
