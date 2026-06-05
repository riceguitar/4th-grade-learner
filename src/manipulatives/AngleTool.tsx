/**
 * AngleTool — Wren's Brass Protractor (CONTRACTS.md §"Manipulatives", Week 9).
 *
 * The geometry strand asks her to READ an angle, not build one. Two brass rays
 * swing out from a single vertex; a friendly half-circle protractor is laid over
 * them with tick marks every 10° (and faint minor ticks every 5°). Alana reads
 * where the upper ray crosses the scale and types the measure on the number pad
 * (USE useDigitKeys so the on-screen pad drives the very same handlers on phones).
 *
 * Correct when her entered number === spec.target (the true degree measure, a
 * multiple of 5). On success the angle is gently NAMED — acute / right / obtuse —
 * so the reading and the vocabulary land together. A wrong read is never a red-X:
 * the protractor whispers which way to look ("a touch wider", "a touch tighter")
 * and invites another reading. Nothing breaks.
 *
 * Pure + deterministic + server-safe: all geometry is derived from spec.n; no
 * window access, no clock, no randomness at render top-level.
 */

import { useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { useDigitKeys } from '@/manipulatives/useDigitKeys'

/** SVG canvas geometry for the protractor (a half-circle resting on its base). */
const W = 360
const H = 210
const CX = W / 2 // vertex x
const CY = 180 // vertex y (the baseline sits low so the arc has room above)
const R = 150 // protractor radius (outer rim)

/** Degrees → a point on the protractor rim, measured CCW from the +x baseline. */
function rim(deg: number, radius: number): { x: number; y: number } {
  const rad = (deg * Math.PI) / 180
  // SVG y grows downward, so subtract the sine to sweep UP from the baseline.
  return { x: CX + radius * Math.cos(rad), y: CY - radius * Math.sin(rad) }
}

/** Name an angle the way a 4th-grade book does: acute / right / obtuse. */
function nameAngle(deg: number): 'acute' | 'right' | 'obtuse' | 'straight' {
  if (deg === 90) return 'right'
  if (deg === 180) return 'straight'
  return deg < 90 ? 'acute' : 'obtuse'
}

export function AngleTool({ spec, onAttempt, onComplete }: ManipProps) {
  // The true measure. spec.n is the drawn angle; spec.target is what she must read
  // (numeric for this kind). Clamp to the readable 5..180 band, snapped to 5°.
  const rawTarget = typeof spec.target === 'number' ? spec.target : Number(spec.target)
  const drawn = Number.isFinite(spec.n) ? (spec.n as number) : rawTarget
  const angle = Math.max(5, Math.min(180, Math.round((drawn || rawTarget) / 5) * 5))
  const target = Number.isFinite(rawTarget) ? rawTarget : angle

  // Her typed reading (null = nothing entered yet). We accumulate digits.
  const [entry, setEntry] = useState<number | null>(null)
  const [solved, setSolved] = useState(false)
  const [attemptNo, setAttemptNo] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  function pushDigit(d: number) {
    if (solved) return
    setEntry((prev) => {
      const grown = prev == null ? d : Number(`${prev}${d}`)
      // An angle reading never exceeds 180 — keep the pad honest, restart if over.
      return grown > 180 ? d : grown
    })
    setFeedback(null)
  }
  function backspace() {
    if (solved) return
    setEntry((prev) => {
      if (prev == null) return null
      const s = String(prev)
      return s.length <= 1 ? null : Number(s.slice(0, -1))
    })
    setFeedback(null)
  }

  function check() {
    if (solved) return
    const value = entry
    const correct = value != null && value === target
    setAttemptNo((no) => no + 1)

    onAttempt({
      correct,
      response: value == null ? '—' : `${value}°`,
      usedManip: true,
    })

    if (correct) {
      setSolved(true)
      const kind = nameAngle(target)
      const kindLine =
        kind === 'right'
          ? `Exactly 90° — a perfect RIGHT angle, square as a corner.`
          : kind === 'straight'
            ? `A full 180° — a STRAIGHT angle, flat as the horizon.`
            : kind === 'acute'
              ? `Under 90°, so it's an ACUTE angle — small and sharp, like a slice of pie.`
              : `Over 90°, so it's an OBTUSE angle — wide and open, leaning back.`
      setFeedback({
        ok: true,
        text: `${target}° — you read it true! ${kindLine} Wren marks it in her brass-bound book.`,
      })
      onComplete({ value: target })
    } else if (value == null) {
      setFeedback({
        ok: false,
        text: `No reading yet — follow the upper ray out to the brass scale and see which mark it crosses. Type that number. Nothing breaks.`,
      })
    } else {
      const tooWide = value > target
      setFeedback({
        ok: false,
        text: `Close reading — but the ray opens a touch ${tooWide ? 'tighter than ' + value + '°' : 'wider than ' + value + '°'}. Trace it out to the scale once more and read where it crosses. Try again.`,
      })
    }
  }

  useDigitKeys({
    enabled: !solved,
    onDigit: pushDigit,
    onBackspace: backspace,
    onEnter: check,
  })

  // ── Geometry of the drawn angle ────────────────────────────────────────────
  // Lower ray rests on the baseline (0°); upper ray opens to `angle`.
  const base = rim(0, R)
  const swung = rim(angle, R)
  const live = solved ? angle : entry // what the moving wedge previews

  // Major ticks every 10°, minor every 5° — the readable brass scale.
  const majors: number[] = []
  for (let d = 0; d <= 180; d += 10) majors.push(d)
  const minors: number[] = []
  for (let d = 5; d < 180; d += 10) minors.push(d)
  // Numbered labels every 30° keep the rim from getting noisy.
  const labels: number[] = []
  for (let d = 0; d <= 180; d += 30) labels.push(d)

  // Wedge (filled fan) showing her CURRENT reading, so the pad feels connected
  // to the picture even before she's right.
  const wedgePath =
    live != null && live > 0
      ? `M ${CX} ${CY} L ${rim(0, R - 18).x} ${rim(0, R - 18).y} ` +
        describeArc(R - 18, 0, Math.min(180, live)) +
        ` Z`
      : ''

  const namedNow = solved ? nameAngle(target) : null

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        {spec.prompt}
        <span className="ml-2 text-sm text-inksoft">
          Read where the upper ray crosses Wren's brass scale, then type the degrees.
        </span>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — the protractor + the two rays (the making panel). */}
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            Read the angle
          </div>

          <div className="mx-auto w-fit rounded-2xl border-[3px] border-kraftd bg-paper2 p-2">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="block h-auto w-[320px] max-w-full"
              role="img"
              aria-label={`An angle of ${angle} degrees on a protractor`}
            >
              {/* Protractor body — a warm brass half-disc. */}
              <path
                d={`M ${rim(0, R).x} ${rim(0, R).y} ${describeArc(R, 0, 180)} Z`}
                fill="#f3e2c0"
                stroke="#b98c4e"
                strokeWidth={2.5}
              />
              {/* Inner rim line for the scale band. */}
              <path
                d={`M ${rim(0, R - 26).x} ${rim(0, R - 26).y} ${describeArc(R - 26, 0, 180)}`}
                fill="none"
                stroke="#cBA46a"
                strokeWidth={1.5}
              />

              {/* The current-reading wedge (glows green once solved). */}
              {wedgePath && (
                <path
                  d={wedgePath}
                  fill={solved ? 'rgba(106,153,78,0.30)' : 'rgba(201,138,107,0.22)'}
                  stroke="none"
                />
              )}

              {/* Minor ticks (every 5°). */}
              {minors.map((d) => {
                const a = rim(d, R - 26)
                const b = rim(d, R - 16)
                return (
                  <line
                    key={`mn-${d}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="#b98c4e"
                    strokeWidth={1}
                  />
                )
              })}
              {/* Major ticks (every 10°). */}
              {majors.map((d) => {
                const a = rim(d, R - 26)
                const b = rim(d, R)
                return (
                  <line
                    key={`mj-${d}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="#9a6f38"
                    strokeWidth={1.6}
                  />
                )
              })}
              {/* Numbered labels every 30°. */}
              {labels.map((d) => {
                const p = rim(d, R - 38)
                return (
                  <text
                    key={`lb-${d}`}
                    x={p.x}
                    y={p.y}
                    fontSize={12}
                    fill="#7a5a2e"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontFamily="ui-serif, Georgia, serif"
                  >
                    {d}
                  </text>
                )
              })}

              {/* The two rays of the angle she's reading. */}
              {/* Lower ray (the 0° baseline arm). */}
              <line
                x1={CX}
                y1={CY}
                x2={base.x}
                y2={base.y}
                stroke="#5a4632"
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              {/* Upper ray (opens to `angle`). */}
              <line
                x1={CX}
                y1={CY}
                x2={swung.x}
                y2={swung.y}
                stroke={solved ? '#6a994e' : '#9c4a2f'}
                strokeWidth={3.5}
                strokeLinecap="round"
              />

              {/* The vertex pin. */}
              <circle cx={CX} cy={CY} r={5} fill="#5a4632" />
            </svg>
          </div>

          {/* Her live reading, big and friendly. */}
          <p className="mt-3 text-center font-serif text-ink">
            Your reading:{' '}
            <b
              className={[
                'rounded px-2 py-0.5 font-hand text-2xl',
                entry == null ? 'bg-glow/40 text-kraftd' : solved ? 'bg-good/20 text-good' : 'bg-glow/50 text-ink',
              ].join(' ')}
            >
              {entry == null ? '▮°' : `${entry}°`}
            </b>
          </p>

          {/* Digit pad — same shape & tap-targets as AreaModel's. */}
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => pushDigit(d)}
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

          <p className="mt-2 text-center text-sm text-inksoft">
            Start the lower ray at <b className="text-ink">0</b>, follow the upper ray out to the
            scale, and read its mark.
          </p>
        </div>

        {/* RIGHT — the Story Ledger: the reading + its geometry name. */}
        <div className="paper-texture glued rounded-2xl border-2 border-kraftd/40 bg-paper px-5 py-4 font-serif">
          <div className="mb-3 font-hand text-sm uppercase tracking-wide text-inksoft">
            Story Ledger
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">The reading</div>
            <div className="font-hand text-4xl leading-tight text-ink">
              {entry == null ? '—' : `${entry}°`}
            </div>
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">Kind of angle</div>
            <div className="text-lg italic text-inksoft">
              {namedNow == null ? (
                <>
                  is it <span className="text-ink">acute</span>,{' '}
                  <span className="text-ink">right</span>, or{' '}
                  <span className="text-ink">obtuse</span>?
                </>
              ) : namedNow === 'right' ? (
                <span className="not-italic text-good">a right angle — exactly 90°</span>
              ) : namedNow === 'straight' ? (
                <span className="not-italic text-good">a straight angle — a flat 180°</span>
              ) : namedNow === 'acute' ? (
                <span className="not-italic text-good">an acute angle — less than 90°</span>
              ) : (
                <span className="not-italic text-good">an obtuse angle — more than 90°</span>
              )}
            </div>
          </div>

          <div className="border-t-2 border-kraftd/40 pt-3 text-sm text-inksoft">
            A right angle is a square corner (90°). Smaller than that is acute; wider is obtuse.
          </div>
        </div>
      </div>

      <div className="mt-5 text-center">
        {!solved && (
          <button
            type="button"
            onClick={check}
            className="glued rounded-full bg-good px-6 py-3 font-hand text-lg text-paper transition active:translate-y-[3px]"
          >
            Read the angle
          </button>
        )}

        {feedback && (
          <div className="mt-4">
            {feedback.ok && (
              <div className="lantern-glow animate-pop mb-3 inline-block rounded-md bg-[#7d5a3a] px-4 py-2 font-hand text-2xl text-glowsoft">
                {target}°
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
            {!feedback.ok && attemptNo > 1 && (
              <p className="mt-1 text-sm italic text-inksoft">
                Reading a scale takes a steady eye — line up the ray, then the number. Mistakes help
                our brains grow.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Build an SVG arc-path segment along the protractor rim, sweeping from `from`°
 * to `to`° (CCW from the baseline) at the given radius. Returns the path data
 * AFTER an implied move/line to the `from` point (callers prepend the M/L).
 */
function describeArc(radius: number, from: number, to: number): string {
  const start = rim(from, radius)
  const end = rim(to, radius)
  const large = Math.abs(to - from) > 180 ? 1 : 0
  // sweep-flag 0 = counter-clockwise in SVG's y-down space, which draws the arc
  // UP and over the baseline (the half-disc we want).
  return `L ${start.x} ${start.y} A ${radius} ${radius} 0 ${large} 0 ${end.x} ${end.y}`
}
