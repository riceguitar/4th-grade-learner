import { useState } from 'react'
import type { ChapterStep } from '@/shared/types'
import { track } from '@/storage/eventLog'
import { useWisp } from '@/state/wispStore'

type PredictStep = Extract<ChapterStep, { type: 'predict' }>
type ComprehendStep = Extract<ChapterStep, { type: 'comprehend' }>

/**
 * The comprehension-as-choice keystone (spec §6).
 *
 * No "comprehension quiz" screen exists — the choice IS the check, dressed as a
 * story branch. Two modes:
 *
 *  - **predict**: there is no wrong prediction. Any pick is honored as good
 *    thinking, logged as `reading_predict`, then we move on.
 *
 *  - **comprehend**: the correct value advances (show `step.success`); a wrong
 *    pick is met with a warm, in-fiction reread from `step.reread[value]`
 *    (ported from the prototype's `muddlePick` — the traveler knocks on the
 *    wrong door, Tova warmly re-reads the deed), the learner simply tries again.
 *    NO red X, ever. Each outcome is logged as `reading_inference`
 *    (first-try-right vs recovered-after-reread — there is no "fail" state).
 *
 * `onDone({correct, value})` fires once the beat resolves (predict: immediately;
 * comprehend: only on the correct pick, since a miss loops back to retry).
 */
export function ComprehensionChoice({
  step,
  sessionId,
  onDone,
}: {
  step: PredictStep | ComprehendStep
  sessionId: string
  onDone: (r: { correct: boolean; value: string }) => void
}) {
  if (step.type === 'predict') {
    return <Predict step={step} sessionId={sessionId} onDone={onDone} />
  }
  return <Comprehend step={step} sessionId={sessionId} onDone={onDone} />
}

// ---------------------------------------------------------------------------
// PREDICT — every answer honored; predicting is thinking, not testing.
// ---------------------------------------------------------------------------
function Predict({
  step,
  sessionId,
  onDone,
}: {
  step: PredictStep
  sessionId: string
  onDone: (r: { correct: boolean; value: string }) => void
}) {
  const say = useWisp((s) => s.say)
  const [picked, setPicked] = useState<string | null>(null)

  function pick(choice: string) {
    if (picked !== null) return
    setPicked(choice)
    say("Good thinking! Let's find out... 🌙", 'curious')
    track({
      kind: 'reading_predict',
      skill: 'reading_predict',
      sessionId,
      scene: 'chapter',
      weekId: 'week1',
      response: choice,
      correct: true, // every prediction is honored — never a miss
      attemptNo: 1,
      hintUsed: false,
      usedManip: false,
    })
    // A short beat so the warm acknowledgement lands, then advance.
    window.setTimeout(() => onDone({ correct: true, value: choice }), 850)
  }

  return (
    <div className="animate-fade">
      <h2 className="my-2 font-hand text-[30px] text-[#3a2e1f]">A hunch...</h2>
      <p className="mb-4 font-serif text-[17px] text-inksoft">
        Reading skill: <b>predicting</b> — every answer is honored. This is
        thinking, not testing.
      </p>
      <p className="my-3.5 font-serif text-[20px] leading-relaxed text-ink">
        {step.prompt}
      </p>
      <div className="my-3.5 flex flex-col gap-3">
        {step.choices.map((choice, i) => (
          <button
            key={i}
            type="button"
            onClick={() => pick(choice)}
            style={{
              opacity: picked === null || picked === choice ? 1 : 0.5,
              borderColor: picked === choice ? '#3f8f5f' : '#e0cda0',
            }}
            className="cursor-pointer rounded-[14px] border-2 bg-[#fff8ea] px-[18px] py-3.5 text-left font-serif text-[19px] text-ink transition glued hover:translate-x-[3px] hover:border-berry"
          >
            {choice}
          </button>
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// COMPREHEND — correct advances; wrong → warm in-fiction reread, retry. No red.
// ---------------------------------------------------------------------------
function Comprehend({
  step,
  sessionId,
  onDone,
}: {
  step: ComprehendStep
  sessionId: string
  onDone: (r: { correct: boolean; value: string }) => void
}) {
  const say = useWisp((s) => s.say)
  // The warm reread text after a miss (null = no miss showing yet).
  const [rereadText, setRereadText] = useState<string | null>(null)
  // Attempt counter so the log distinguishes first-try-right from recovered.
  const [attemptNo, setAttemptNo] = useState(1)
  const [solved, setSolved] = useState(false)

  function pick(value: string) {
    if (solved) return
    const correct = value === step.correct

    track({
      kind: 'reading_inference',
      skill: 'reading_inference',
      sessionId,
      scene: 'chapter',
      weekId: 'week1',
      response: value,
      correct,
      attemptNo,
      hintUsed: attemptNo > 1, // a recovered-after-reread is still a win
      usedManip: false,
    })

    if (correct) {
      setSolved(true)
      setRereadText(null)
      say('Yes! You read what she meant, not just the words. 🎉', 'celebrate')
      // Let the success line show, then advance.
      window.setTimeout(() => onDone({ correct: true, value }), 1100)
    } else {
      // Warm, in-fiction reread — ported from the prototype's muddlePick.
      const line =
        step.reread[value] ?? "Let's read it together again — no worries."
      setRereadText(line)
      setAttemptNo((n) => n + 1)
      say("Let's read it together again — no worries. 🌿", 'encourage')
    }
  }

  return (
    <div className="animate-fade">
      <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#e6cf9c] bg-[#fff7e6] px-3 py-1 text-[13px] text-inksoft font-sans">
        🔊 Read aloud · the answer is hiding in what she <i>means</i>
      </span>

      {/* The deed / story line the choice depends on understanding */}
      <div className="my-3.5 rounded-xl border-2 border-dashed border-[#d8b673] bg-[#fff7e6] px-4 py-3 font-serif text-[20px] text-ink">
        📜 {step.deed}
      </div>

      <p className="my-3.5 font-serif text-[20px] leading-relaxed text-ink">
        <b>{step.prompt}</b>
      </p>

      <div className="my-2.5 flex flex-wrap items-center justify-center gap-3.5">
        {step.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            disabled={solved}
            onClick={() => pick(opt.value)}
            className="h-[60px] cursor-pointer rounded-[10px] border-2 border-[#cdb98c] bg-[#fbe6c6] px-5 font-serif text-[30px] text-[#5a3d12] shadow-[0_3px_0_#cdb98c] transition active:translate-y-[2px] active:shadow-[0_1px_0_#cdb98c] disabled:cursor-default"
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Success line (correct) */}
      {solved && (
        <p className="animate-fade my-3.5 font-serif text-[20px] leading-relaxed text-good">
          <b>{step.success}</b>
        </p>
      )}

      {/* Warm in-fiction reread (wrong) — never a red X */}
      {!solved && rereadText && (
        <div className="animate-fade">
          <p className="my-3.5 font-serif text-[20px] leading-relaxed text-ink">
            {/* In-fiction the wrong number knocks on the wrong door — warm. */}
            {rereadText}
          </p>
          <p className="my-3.5 font-serif text-[20px] leading-relaxed text-ink">
            <span className="font-semibold italic text-berry">
              Tova (warmly):{' '}
            </span>
            Try once more? Nothing breaks — mistakes help our brains grow. 🌱
          </p>
        </div>
      )}
    </div>
  )
}
