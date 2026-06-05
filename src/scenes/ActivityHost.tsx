import { useRef, useState } from 'react'
import type { ProblemSpec } from '@/shared/types'
import type { ManipResult } from '@/manipulatives/types'
import { PlaceValueChart } from '@/manipulatives/PlaceValueChart'
import { NumberLine } from '@/manipulatives/NumberLine'
import { BaseTenBundles } from '@/manipulatives/BaseTenBundles'
import { AreaModel } from '@/manipulatives/AreaModel'
import { PartialQuotients } from '@/manipulatives/PartialQuotients'
import { FactorTool } from '@/manipulatives/FactorTool'
import { FractionBar } from '@/manipulatives/FractionBar'
import { DecimalGrid } from '@/manipulatives/DecimalGrid'
import { AreaPerimeter } from '@/manipulatives/AreaPerimeter'
import { AngleTool } from '@/manipulatives/AngleTool'
import { ChoicePicker } from '@/manipulatives/ChoicePicker'
import { EquationPane } from '@/manipulatives/EquationPane'
import { track } from '@/storage/eventLog'
import { useWisp } from '@/state/wispStore'
import { commas } from '@/engine/numberWords'

/**
 * ActivityHost — the bridge between a single `ProblemSpec` and the right
 * manipulative. It owns NOTHING about the math itself; it just:
 *   1. picks the manipulative for `spec.kind`,
 *   2. logs EVERY attempt as a `math_attempt` event (the analytics spine), and
 *   3. hands the finished value up via `onComplete`.
 *
 * Tone: there is no "wrong" state here. A miss is logged (so the dashboard can
 * re-serve), but the manipulative shows the warm, in-fiction reread — never a
 * red X. The manipulative owns its own EquationPane (picture + equation side by
 * side), so this host stays a thin, readable shell.
 */
export function ActivityHost({
  spec,
  sessionId,
  weekId,
  onComplete,
}: {
  spec: ProblemSpec
  sessionId: string
  weekId: string
  onComplete: (value: number) => void
}) {
  // attemptNo climbs across every try on THIS item, so the log can tell a
  // first-try-right from a recovered-after-reread (never a "fail" state).
  const attemptNo = useRef(1)

  /** Log one attempt, then advance the counter for the next try. */
  function recordAttempt(r: ManipResult) {
    track({
      kind: 'math_attempt',
      skill: spec.skill,
      itemId: spec.id,
      correct: r.correct,
      attemptNo: attemptNo.current,
      hintUsed: false,
      usedManip: r.usedManip ?? true,
      sessionId,
      scene: 'activity',
      weekId,
      response: r.response,
    })
    attemptNo.current += 1
  }

  // Each branch wires the same two callbacks: onAttempt → log, onComplete → up.
  switch (spec.kind) {
    case 'build':
      return (
        <PlaceValueChart spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'detective':
      // The Mistake Detective beat reuses the plaque builder in "fix mode":
      // Pip built it wrong; Alana rebuilds it true. Same tool, story framing.
      return (
        <PlaceValueChart spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'round':
      return (
        <NumberLine spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'addsub':
      return (
        <BaseTenBundles spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'compare':
      return (
        <ComparePicker spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'read':
      return (
        <ReadPicker spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'multiply':
      // Week 2 — the area model / partial products (Tile-a-Floor).
      return (
        <AreaModel spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'divide':
      // Week 3 — partial-quotients long division (Share the Harvest).
      return (
        <PartialQuotients spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'factors':
      // Week 3 — factor pairs + prime/composite (Sort the Mill Gears).
      return (
        <FactorTool spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'frac_equiv':
    case 'frac_addsub':
    case 'frac_mult':
      // Weeks 4–6 — fractions on a tape-diagram loom.
      return (
        <FractionBar spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'dec_build':
      // Week 7 — tenths/hundredths on the 10×10 coin-grid.
      return (
        <DecimalGrid spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'area_perimeter':
      // Week 8 — area & perimeter on a unit-grid plot.
      return (
        <AreaPerimeter spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'angle':
      // Week 9 — read the protractor.
      return (
        <AngleTool spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    case 'frac_compare':
    case 'dec_compare':
    case 'convert':
    case 'classify':
      // Multiple-choice beats (compare fractions/decimals, convert units, classify shapes).
      return (
        <ChoicePicker spec={spec} onAttempt={recordAttempt} onComplete={(o) => onComplete(o.value)} />
      )
    default:
      // Exhaustive by ProblemKind; this only fires if a new kind is added.
      return null
  }
}

/* -------------------------------------------------------------------------- */
/* Inline pickers — tiny manipulatives the host owns directly (per CONTRACTS). */
/* These conform to the same shape as the file-backed manipulatives.          */
/* -------------------------------------------------------------------------- */

interface PickerProps {
  spec: ProblemSpec
  onAttempt: (r: ManipResult) => void
  onComplete: (o: { value: number }) => void
}

/** The gatekeeper's <  >  = picker (compare). Two travelers wait at the gate. */
function ComparePicker({ spec, onAttempt, onComplete }: PickerProps) {
  const say = useWisp((s) => s.say)
  const [done, setDone] = useState(false)
  const [nudge, setNudge] = useState<string | null>(null)

  const a = spec.a ?? 0
  const b = spec.b ?? 0
  const options = (spec.options as string[]) ?? ['<', '>', '=']
  const target = String(spec.target)

  function pick(glyph: string) {
    if (done) return
    const correct = glyph === target
    onAttempt({ correct, response: glyph, usedManip: false })
    if (correct) {
      setDone(true)
      setNudge(null)
      say('You read the bigger number from the left-most home. 🚪', 'celebrate')
    } else {
      // Warm, in-fiction, NO red X — the travelers just smile and wait.
      setNudge(
        `Hmm — read each number from its left-most home first. The travelers wait happily; try the sign that fits.`,
      )
      say('Read the left-most home first — which is truly bigger? 🌿', 'encourage')
    }
  }

  return (
    <div className="text-center">
      <h2 className="font-hand text-3xl text-ink mb-1">At the Welcome Gate</h2>
      <p className="font-serif text-inksoft mb-4">
        Two travelers arrive. Place the sign that tells who steps in first.
      </p>

      <div className="flex items-center justify-center gap-5 my-4">
        <span className="font-hand text-5xl text-ink">{commas(a)}</span>
        <span className="font-hand text-4xl text-berry w-12">{done ? target : '?'}</span>
        <span className="font-hand text-5xl text-ink">{commas(b)}</span>
      </div>

      <div className="flex items-center justify-center gap-3 my-4">
        {options.map((g) => (
          <button
            key={g}
            onClick={() => pick(g)}
            disabled={done}
            className="font-hand text-3xl w-16 h-16 rounded-xl border-2 border-kraftd bg-glowsoft text-ink glued disabled:opacity-60 active:translate-y-[2px] transition"
          >
            {g}
          </button>
        ))}
      </div>

      {nudge && !done && <p className="font-serif text-ink max-w-md mx-auto my-2">{nudge}</p>}

      {done && (
        <div className="animate-fade">
          <p className="font-serif text-good my-3">
            {commas(a)} {target} {commas(b)} — the gate swings open.
          </p>
          <button
            onClick={() => onComplete({ value: a })}
            className="font-hand text-xl px-7 py-3 rounded-3xl bg-good text-white glued active:translate-y-[3px] transition"
          >
            Continue →
          </button>
        </div>
      )}
    </div>
  )
}

/** Read-back: a plaque is painted; pick its word form (place_value_read). */
function ReadPicker({ spec, onAttempt, onComplete }: PickerProps) {
  const say = useWisp((s) => s.say)
  const [done, setDone] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)

  const n = spec.n ?? 0
  const options = (spec.options as string[]) ?? [String(spec.target)]
  const target = String(spec.target)

  function pick(word: string) {
    if (done) return
    setPicked(word)
    const correct = word === target
    onAttempt({ correct, response: word, usedManip: false })
    if (correct) {
      setDone(true)
      say('You read every home in order — beautifully done. 📖', 'celebrate')
    } else {
      say('Read it home by home, left to right. Try the words that match. 🌿', 'encourage')
    }
  }

  return (
    <div className="text-center">
      <h2 className="font-hand text-3xl text-ink mb-1">Read the Plaque</h2>
      <p className="font-serif text-inksoft mb-4">A traveler points at a door. Read its number aloud.</p>

      <div className="inline-block bg-[#7d5a3a] text-glowsoft rounded-md px-5 py-2 font-hand text-4xl glued mb-2">
        {commas(n)}
      </div>

      <div className="flex flex-col gap-3 max-w-md mx-auto my-4">
        {options.map((word) => {
          const isPicked = picked === word
          const isRight = done && word === target
          return (
            <button
              key={word}
              onClick={() => pick(word)}
              disabled={done}
              className={
                'font-serif text-lg text-left px-4 py-3 rounded-2xl border-2 bg-[#fff8ea] text-ink glued transition disabled:cursor-default ' +
                (isRight
                  ? 'border-good'
                  : isPicked && !done
                    ? 'border-berry'
                    : 'border-kraftd hover:border-berry')
              }
            >
              “{word}”
            </button>
          )
        })}
      </div>

      {!done && picked && (
        <p className="font-serif text-ink max-w-md mx-auto my-2">
          That isn’t quite the deed — read the plaque home by home and pick again. Nothing breaks.
        </p>
      )}

      {done && (
        <div className="animate-fade">
          <p className="font-serif text-good my-3">“{target}.” The traveler smiles and finds the door.</p>
          <button
            onClick={() => onComplete({ value: n })}
            className="font-hand text-xl px-7 py-3 rounded-3xl bg-good text-white glued active:translate-y-[3px] transition"
          >
            Continue →
          </button>
        </div>
      )}

      <div className="mt-5 flex justify-center">
        <EquationPane value={n} />
      </div>
    </div>
  )
}
