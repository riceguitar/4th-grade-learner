/**
 * PlaceValueChart — the Place-Value Plaque Builder (CONTRACTS.md §"Manipulatives").
 *
 * The Week-1 keystone tool. The child reads a deed (word/expanded form) and
 * builds standard form on a row of labeled home-shelves (ones → up). Flow,
 * ported faithfully from the validated prototype (`prototype/index.html`):
 *   1. tap a shelf to make it active (or it auto-flows left → right),
 *   2. tap a digit to set it in that home,
 *   3. the live Story Ledger on the right updates in lockstep,
 *   4. "🖌️ Paint the door" submits → onAttempt (every time);
 *      built === Number(spec.target) → onComplete + warm gold glow,
 *      otherwise a warm, in-fiction reread (a confused traveler, NO red-X).
 *
 * Two representations side-by-side: the making panel (LEFT) + EquationPane (RIGHT).
 *
 * Detective mode (spec.kind === 'detective'): Pip already painted a buggy
 * number; the shelves arrive pre-filled with his miscount and Alana diagnoses
 * and fixes it. Same submit path, same warmth.
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { useDigitKeys } from '@/manipulatives/useDigitKeys'
import { EquationPane } from '@/manipulatives/EquationPane'
import { commas, toWords } from '@/engine/numberWords'
import { digitsToNumber, numberToDigits, PLACE_LABELS } from '@/engine/placeValue'

/** A little-endian digit array (index 0 = ones) seeded to match the spec. */
function initialDigits(homes: number, kind: string, bug?: string): (number | null)[] {
  // Detective mode: pre-fill Pip's buggy miscount so she can debug it.
  if (kind === 'detective' && bug != null) {
    const buggy = Number(bug)
    if (Number.isFinite(buggy)) {
      return numberToDigits(buggy, homes)
    }
  }
  return Array<number | null>(homes).fill(null)
}

export function PlaceValueChart({ spec, onAttempt, onComplete }: ManipProps) {
  const homes = spec.homes ?? String(Math.abs(Number(spec.target) || 0)).length
  const target = Number(spec.target)
  const isDetective = spec.kind === 'detective'

  const seeded = useMemo(
    () => initialDigits(homes, spec.kind, spec.bug),
    [homes, spec.kind, spec.bug],
  )

  const [digits, setDigits] = useState<(number | null)[]>(seeded)
  // Start on the left-most home (highest place), matching the prototype.
  const [activeHome, setActiveHome] = useState<number>(homes - 1)
  const [attemptNo, setAttemptNo] = useState(0)
  const [solved, setSolved] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  const built = digitsToNumber(digits.map((d) => d ?? 0))
  const allEmpty = digits.every((d) => d === null)

  function selectHome(place: number) {
    if (solved) return
    setActiveHome(place)
  }

  function placeDigit(n: number) {
    if (solved) return
    const next = digits.slice()
    const home = activeHome ?? homes - 1
    next[home] = n
    setDigits(next)
    setFeedback(null)
    // Flow left → right (high place to low), like the prototype.
    if (home > 0) setActiveHome(home - 1)
  }

  function backspaceChart() {
    if (solved) return
    // If the active home is already empty (we flowed on after filling it), step
    // back toward the ones and clear that one — undo the last digit.
    let idx = activeHome
    if (digits[idx] === null && idx < homes - 1) idx += 1
    const next = digits.slice()
    next[idx] = null
    setDigits(next)
    setActiveHome(idx)
    setFeedback(null)
  }

  // Physical keyboard: type a digit, Backspace to undo, Enter to paint the door,
  // ←/→ to move between shelves (← = toward the higher places).
  useDigitKeys({
    enabled: !solved,
    onDigit: placeDigit,
    onBackspace: backspaceChart,
    onEnter: paintDoor,
    onLeft: () => setActiveHome((i) => Math.min(homes - 1, i + 1)),
    onRight: () => setActiveHome((i) => Math.max(0, i - 1)),
  })

  function paintDoor() {
    const value = digitsToNumber(digits.map((d) => d ?? 0))
    const correct = value === target
    setAttemptNo((no) => no + 1)

    onAttempt({ correct, response: String(value), usedManip: true })

    if (correct) {
      setSolved(true)
      setFeedback({
        ok: true,
        text: isDetective
          ? 'Fixed! Every digit is home again — the plaque snaps onto the door and the window glows warm gold. 🪟✨'
          : 'You put every digit in its right home. The plaque snaps onto the door and the window glows warm gold. 🪟✨',
      })
      onComplete({ value })
    } else {
      // Warm, in-fiction, debuggable consequence — never a red-X.
      setFeedback({
        ok: false,
        text: `You painted ${commas(value)} — that reads “${toWords(value)}”. A traveler checks the deed and gently shakes their head; the deed says ${spec.prompt}. Which home needs fixing? Tap a shelf and try a different digit — nothing breaks.`,
      })
    }
  }

  // Render shelves left → right = high place → low.
  const shelfPlaces: number[] = []
  for (let place = homes - 1; place >= 0; place--) shelfPlaces.push(place)

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        📜 Deed: <b>{spec.prompt}</b>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — the making panel (shelves + digit pad). */}
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            {isDetective ? "Pip's plaque — find the muddle" : 'Paint the plaque'}
          </div>

          <div className="flex flex-wrap items-end justify-center gap-2">
            {shelfPlaces.map((place) => {
              const d = digits[place]
              const isThousands = place >= 3
              const isActive = activeHome === place
              return (
                <div key={place} className="contents">
                  <div className="w-[78px] text-center">
                    <div className="flex h-7 items-center justify-center text-[10px] uppercase tracking-wide text-inksoft">
                      {PLACE_LABELS[place]}
                    </div>
                    <button
                      type="button"
                      onClick={() => selectHome(place)}
                      disabled={solved}
                      className={[
                        'flex h-[78px] w-full items-center justify-center rounded-xl border-[3px] text-4xl transition',
                        isThousands ? 'bg-plum/10' : 'bg-paper',
                        isActive ? 'border-berry ring-4 ring-berry/20' : 'border-kraftd',
                        d === null ? 'text-kraftd' : 'text-ink',
                        solved ? 'cursor-default' : 'cursor-pointer',
                      ].join(' ')}
                    >
                      {d === null ? '·' : d}
                    </button>
                  </div>
                  {/* Period comma between thousands group and hundreds group. */}
                  {place === 3 && (
                    <div className="self-center pt-6 text-3xl text-inksoft">,</div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Digit pad. */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => placeDigit(n)}
                disabled={solved}
                className="glued h-[52px] w-[52px] rounded-xl border-2 border-kraftd bg-kraft/40 font-hand text-2xl text-ink transition active:translate-y-[2px] disabled:opacity-50"
              >
                {n}
              </button>
            ))}
          </div>

          <div className="mt-2 text-center text-sm text-inksoft">
            Type a number or tap a digit — it fills the highlighted home. Use ← → to
            move between homes.
          </div>
        </div>

        {/* RIGHT — the live Story Ledger. */}
        <EquationPane value={allEmpty ? NaN : built} />
      </div>

      <div className="mt-5 text-center">
        {!solved && (
          <button
            type="button"
            onClick={paintDoor}
            className="glued rounded-full bg-good px-6 py-3 font-hand text-lg text-paper transition active:translate-y-[3px]"
          >
            🖌️ Paint the door
          </button>
        )}

        {feedback && (
          <div className="mt-4">
            {feedback.ok && (
              <div className="lantern-glow animate-pop mb-3 inline-block rounded-md bg-[#7d5a3a] px-4 py-2 font-hand text-2xl text-glowsoft">
                {commas(target)}
              </div>
            )}
            <p
              className={[
                'mx-auto max-w-xl text-lg leading-relaxed',
                feedback.ok ? 'text-good' : 'text-ink',
              ].join(' ')}
            >
              {feedback.text}
            </p>
            {/* attemptNo is logged via onAttempt above; surfaced here only as a
                gentle reassurance that trying again is normal and free. */}
            {!feedback.ok && attemptNo > 1 && (
              <p className="mt-1 text-sm italic text-inksoft">
                Mistakes help our brains grow — read the deed once more. 🌱
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
