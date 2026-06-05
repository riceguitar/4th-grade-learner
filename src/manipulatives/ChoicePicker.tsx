/**
 * ChoicePicker — the warm "which one?" tile, a generic multiple-choice
 * manipulative (CONTRACTS.md §"Manipulatives").
 *
 * One gentle tool serves four kinds where the answer is a CHOICE, not a built
 * number:
 *   - frac_compare  — is 2/3 <, >, or = 3/4 ?   (options ['<','>','='])
 *   - dec_compare   — is 0.4 <, >, or = 0.40 ?  (options ['<','>','='])
 *   - convert       — how many cm in 3 m?        (options are labelled strings)
 *   - classify      — acute, right, or obtuse?   (options are labelled strings)
 *
 * She taps a big, friendly button. Correct when the picked string equals
 * String(spec.target). A wrong pick is NEVER a red-X — the tile gently settles
 * back and an in-fiction line invites another look. On a right pick a short
 * success line glows, the choices lock, and we hand the value up via
 * onComplete({ value: 0 }) (the target here is a relation/label, not a count).
 *
 * COMPARE kinds get a special, lovely layout: the two values are pulled from the
 * prompt and shown LARGE on either side of three operator buttons (< > =), so the
 * symbol she taps literally sits between the two things it relates. List kinds
 * (convert / classify) render the prompt above a column of word-buttons.
 *
 * Pure + deterministic + SSR-safe: no window/clock access at module or render
 * top-level; all variability comes from the spec the generators emit.
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'

/** Is this one of the two relation-picker kinds (options are < > =)? */
function isCompareKind(kind: string): boolean {
  return kind === 'frac_compare' || kind === 'dec_compare'
}

/**
 * For compare kinds, pull the two things being compared out of the prompt so we
 * can show them on either side of the operator. Prompts read like
 *   "Compare 0.4 and 0.40 …"  or  "Which is greater: 2/3 or 3/4?"
 * We look for an "A and B" / "A or B" pair of value-looking tokens. If we can't
 * find a clean pair we simply fall back to no side-values (the buttons still work).
 */
function compareSides(prompt: string): { left: string; right: string } | null {
  // A "value token": digits with optional decimal point or a fraction slash,
  // e.g. 0.40, 2/3, 12. Keep it conservative so prose words aren't captured.
  const tokenRe = /\d+(?:\.\d+)?(?:\/\d+)?/g
  const tokens = prompt.match(tokenRe)
  if (!tokens || tokens.length < 2) return null
  // The last two value-looking tokens are the pair being compared (prompts put
  // the two operands together, after any framing numbers in the lead-in).
  const left = tokens[tokens.length - 2]
  const right = tokens[tokens.length - 1]
  return { left, right }
}

export function ChoicePicker({ spec, onAttempt, onComplete }: ManipProps) {
  const target = String(spec.target)
  const options = useMemo<string[]>(
    () => (spec.options ?? []).map((o) => String(o)),
    [spec.options],
  )

  const compare = isCompareKind(spec.kind)
  const sides = useMemo(() => (compare ? compareSides(spec.prompt) : null), [compare, spec.prompt])

  const [picked, setPicked] = useState<string | null>(null)
  const [solved, setSolved] = useState(false)
  const [attemptNo, setAttemptNo] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  // A warm, in-fiction "look again" line for a wrong pick — varied so the second
  // and third tries don't read like a stuck record. Never punitive, never a red-X.
  function redoLine(choice: string): string {
    if (compare) {
      const a = sides?.left ?? 'the first'
      const b = sides?.right ?? 'the second'
      return `Hmm — set ${a} beside ${b} once more. Picture them side by side: which truly tips heavier, or do they balance? Take another look — nothing is lost.`
    }
    return `Not quite this one. Hold the question gently and look again — “${choice}” doesn’t settle right. Try another. You can always change your mind.`
  }

  function pick(choice: string) {
    if (solved) return
    setPicked(choice)
    const correct = choice === target
    setAttemptNo((no) => no + 1)

    onAttempt({ correct, response: choice, usedManip: true })

    if (correct) {
      setSolved(true)
      setFeedback({
        ok: true,
        text: compare
          ? `Yes — that reads true. The two sit just so. Well looked.`
          : `That’s the one. It fits neatly into place. Well chosen.`,
      })
      onComplete({ value: 0 })
    } else {
      setFeedback({ ok: false, text: redoLine(choice) })
    }
  }

  // ── COMPARE layout: big A  [< > =]  big B ────────────────────────────────
  if (compare) {
    return (
      <div className="animate-fade">
        <div className="mb-4 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
         {spec.prompt}
        </div>

        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5">
          {/* The two values, with the operator buttons cradled between them. */}
          <div className="flex w-full flex-wrap items-center justify-center gap-3 sm:gap-5">
            {sides && (
              <div className="paper-texture glued flex min-w-[88px] items-center justify-center rounded-2xl border-2 border-kraftd/50 bg-paper px-5 py-4 font-hand text-4xl text-ink sm:text-5xl">
                {sides.left}
              </div>
            )}

            <div className="flex items-center gap-2 sm:gap-3">
              {options.map((opt) => {
                const isPicked = picked === opt
                const isTarget = opt === target
                const showGood = solved && isTarget
                const showRedo = !solved && isPicked
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => pick(opt)}
                    disabled={solved}
                    aria-label={`Choose ${opt}`}
                    className={[
                      'glued flex h-[68px] w-[68px] items-center justify-center rounded-2xl border-[3px] font-hand text-4xl transition active:translate-y-[2px] sm:h-[80px] sm:w-[80px] sm:text-5xl',
                      showGood
                        ? 'border-good bg-good/15 text-good'
                        : showRedo
                          ? 'border-dashed border-berry bg-berry/10 text-berry'
                          : 'border-kraftd bg-glow/20 text-ink hover:bg-glow/40',
                      solved && !isTarget ? 'opacity-40' : '',
                      solved ? 'cursor-default' : 'cursor-pointer',
                    ].join(' ')}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>

            {sides && (
              <div className="paper-texture glued flex min-w-[88px] items-center justify-center rounded-2xl border-2 border-kraftd/50 bg-paper px-5 py-4 font-hand text-4xl text-ink sm:text-5xl">
                {sides.right}
              </div>
            )}
          </div>

          {!sides && (
            <p className="text-center text-sm italic text-inksoft">
              Tap the symbol that makes the sentence true.
            </p>
          )}
        </div>

        <Feedback feedback={feedback} attemptNo={attemptNo} />
      </div>
    )
  }

  // ── LIST layout: prompt above a column of word-buttons (convert / classify) ─
  return (
    <div className="animate-fade">
      <div className="mb-4 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        {spec.prompt}
      </div>

      <div className="mx-auto flex max-w-md flex-col gap-3">
        {options.map((opt) => {
          const isPicked = picked === opt
          const isTarget = opt === target
          const showGood = solved && isTarget
          const showRedo = !solved && isPicked
          return (
            <button
              key={opt}
              type="button"
              onClick={() => pick(opt)}
              disabled={solved}
              aria-label={`Choose ${opt}`}
              className={[
                'glued flex min-h-[60px] items-center justify-center rounded-2xl border-[3px] px-5 py-3 text-center font-hand text-2xl transition active:translate-y-[2px]',
                showGood
                  ? 'border-good bg-good/15 text-good'
                  : showRedo
                    ? 'border-dashed border-berry bg-berry/10 text-berry'
                    : 'border-kraftd bg-glow/20 text-ink hover:bg-glow/40',
                solved && !isTarget ? 'opacity-40' : '',
                solved ? 'cursor-default' : 'cursor-pointer',
              ].join(' ')}
            >
              {opt}
            </button>
          )
        })}
      </div>

      <Feedback feedback={feedback} attemptNo={attemptNo} />
    </div>
  )
}

/** The shared success / warm-redo footer, mirroring AreaModel's feedback block. */
function Feedback({
  feedback,
  attemptNo,
}: {
  feedback: { ok: boolean; text: string } | null
  attemptNo: number
}) {
  if (!feedback) return null
  return (
    <div className="mt-6 text-center">
      <p
        className={[
          'animate-pop mx-auto max-w-xl text-lg leading-relaxed',
          feedback.ok ? 'text-good' : 'text-ink',
        ].join(' ')}
      >
        {feedback.text}
      </p>
      {!feedback.ok && attemptNo > 1 && (
        <p className="mt-1 text-sm italic text-inksoft">
          Looking twice is what careful thinkers do. Mistakes help our brains grow.
        </p>
      )}
    </div>
  )
}
