/**
 * AreaPerimeter — Pim's Garden Plot: AREA vs PERIMETER on a unit grid
 * (CONTRACTS.md §"Manipulatives", spec — Week 8 measurement).
 *
 * A small a×b rectangle is drawn as a true unit grid (a = width, b = height,
 * both ≤ 12), so the two ideas are physically honest and countable:
 *
 *   • AREA      — the squares INSIDE the plot (a × b). Every cell is a tile of
 *                 soil she can count, and we tint them so the fill reads as
 *                 "how much ground".
 *   • PERIMETER — the fence AROUND the plot (2 × (a + b)). We highlight the
 *                 border edges as fence-posts so the distance reads as "how far
 *                 around".
 *
 * She enters the number via `useDigitKeys`, so the on-screen number pad works
 * on phones for free. The right-hand panel mirrors EquationPane's "Story Ledger":
 * it shows which measure she's after, the live count she's typed, and folds to a
 * warm success line when the plot is right.
 *
 * Wrong value → a warm, in-fiction redo that points back at the picture (count
 * the squares inside / walk the fence around). Never a red-X, never punitive.
 * Target match → onComplete({ value: target }) + a gentle glow.
 *
 * Pure & deterministic: all geometry comes from spec.a / spec.b — no clock, no
 * randomness, no window access at module or render top-level.
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { useDigitKeys } from '@/manipulatives/useDigitKeys'
import { commas } from '@/engine/numberWords'

/** Pixel size of one unit square — kept generous so small plots tap nicely. */
const CELL = 34
/** Padding around the grid so border fence-posts have room to sit. */
const PAD = 18

export function AreaPerimeter({ spec, onAttempt, onComplete }: ManipProps) {
  // Rectangle sides. Clamp to the small-plot ceiling (≤ 12) so the grid is
  // always countable by eye and never overflows the stage.
  const a = Math.max(1, Math.min(12, Math.abs(Math.floor(spec.a ?? 1)))) // width
  const b = Math.max(1, Math.min(12, Math.abs(Math.floor(spec.b ?? 1)))) // height
  const metric: 'area' | 'perimeter' = spec.metric === 'perimeter' ? 'perimeter' : 'area'
  const unit = spec.unit ?? 'm'

  // The truth she's hunting. Prefer the spec's stated target; fall back to the
  // honest geometry so the picture and the answer can never disagree.
  const truth = metric === 'area' ? a * b : 2 * (a + b)
  const target = typeof spec.target === 'number' ? spec.target : truth

  const unitSquares = `${unit}²` // m² for area

  // ── her entry ─────────────────────────────────────────────────────────────
  const [entry, setEntry] = useState<number | null>(null)
  const [solved, setSolved] = useState(false)
  const [attemptNo, setAttemptNo] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  function pushDigit(d: number) {
    if (solved) return
    setEntry((prev) => {
      const grown = prev == null ? d : Number(`${prev}${d}`)
      // The biggest honest answer is 12×12 = 144 (area) — keep entries sane.
      return grown > 9999 ? d : grown
    })
    setFeedback(null)
  }
  function backspace() {
    if (solved) return
    setEntry((prev) => {
      if (prev == null) return prev
      const s = String(prev)
      return s.length <= 1 ? null : Number(s.slice(0, -1))
    })
    setFeedback(null)
  }

  function check() {
    if (solved) return
    const value = entry ?? 0
    const correct = entry != null && value === target
    setAttemptNo((no) => no + 1)

    onAttempt({
      correct,
      response: `${metric === 'area' ? 'area' : 'perimeter'} = ${commas(value)} ${metric === 'area' ? unitSquares : unit}`,
      usedManip: true,
    })

    if (correct) {
      setSolved(true)
      setFeedback({
        ok: true,
        text:
          metric === 'area'
            ? `Just right — ${commas(a)} rows of ${commas(b)} make ${commas(target)} squares of soil. Pim presses the last seed in and the whole plot greens over.`
            : `Just right — all the way around the plot is ${commas(target)} ${unit}. Pim ties off the last bit of fence and the gate swings shut with a happy click.`,
      })
      onComplete({ value: target })
      return
    }

    // Warm, picture-pointing redo — never a red-X.
    let text: string
    if (entry == null) {
      text =
        metric === 'area'
          ? `The plot is still bare. Count the little squares inside it — ${commas(a)} rows of ${commas(b)} — and type how many there are.`
          : `The fence isn't measured yet. Walk all the way around the edge and add up the steps, then type how far it is.`
    } else {
      const tooMany = value > target
      if (metric === 'area') {
        text = tooMany
          ? `That counts more squares than the plot holds. Look only at the soil INSIDE the fence — ${commas(a)} rows of ${commas(b)}. Count once more and try again.`
          : `That leaves part of the plot uncounted. Each row has ${commas(b)} squares and there are ${commas(a)} rows — count them all inside the fence and try again.`
      } else {
        text = tooMany
          ? `That walks farther than the fence reaches. Trace only the EDGE this time — two sides of ${commas(a)} and two sides of ${commas(b)} — and add them up again.`
          : `That stops short of all the way around. The fence has two sides of ${commas(a)} and two sides of ${commas(b)} — add every edge and try again.`
      }
    }
    setFeedback({ ok: false, text })
  }

  useDigitKeys({
    enabled: !solved,
    onDigit: pushDigit,
    onBackspace: backspace,
    onEnter: check,
  })

  // ── the picture ─────────────────────────────────────────────────────────────
  const gridW = a * CELL
  const gridH = b * CELL
  const svgW = gridW + PAD * 2
  const svgH = gridH + PAD * 2

  // Cells (for area tinting) and edge segments (for perimeter highlighting).
  const cells = useMemo(() => {
    const out: { x: number; y: number }[] = []
    for (let row = 0; row < b; row++) {
      for (let col = 0; col < a; col++) {
        out.push({ x: PAD + col * CELL, y: PAD + row * CELL })
      }
    }
    return out
  }, [a, b])

  const isArea = metric === 'area'

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        {spec.prompt}
        <span className="ml-2 text-sm text-inksoft">
          Pim's plot is {commas(a)} {unit} wide and {commas(b)} {unit} tall.{' '}
          {isArea
            ? 'How many squares of soil fit INSIDE?'
            : 'How long is the fence ALL the way around?'}
        </span>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — the garden plot she's measuring (the making panel). */}
        <div>
          <div className="mb-2 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            {isArea ? 'Count the squares inside' : 'Measure the fence around'}
          </div>

          <div className="mx-auto w-fit rounded-lg border-[3px] border-kraftd bg-paper2 p-3">
            <svg
              width={svgW}
              height={svgH}
              viewBox={`0 0 ${svgW} ${svgH}`}
              role="img"
              aria-label={`A ${commas(a)} by ${commas(b)} ${unit} garden plot`}
              className="block"
            >
              {/* Soil tiles — tinted for area so the fill reads as "how much ground". */}
              {cells.map((c, i) => (
                <rect
                  key={i}
                  x={c.x}
                  y={c.y}
                  width={CELL}
                  height={CELL}
                  className={isArea ? 'fill-good/25' : 'fill-leaf/10'}
                  stroke="currentColor"
                  strokeWidth={1}
                  // kraft-ish gridline via text color
                  style={{ color: '#b79a6f' }}
                />
              ))}

              {/* The fence — the rectangle border. Highlighted for perimeter. */}
              <rect
                x={PAD}
                y={PAD}
                width={gridW}
                height={gridH}
                fill="none"
                className={isArea ? 'stroke-kraftd' : 'stroke-berry'}
                strokeWidth={isArea ? 3 : 6}
                strokeLinejoin="round"
              />

              {/* Perimeter: fence-posts at every unit tick so the distance is countable. */}
              {!isArea && (
                <g className="fill-berry">
                  {Array.from({ length: a + 1 }).map((_, i) => (
                    <g key={`tx${i}`}>
                      <circle cx={PAD + i * CELL} cy={PAD} r={4} />
                      <circle cx={PAD + i * CELL} cy={PAD + gridH} r={4} />
                    </g>
                  ))}
                  {Array.from({ length: b + 1 }).map((_, i) => (
                    <g key={`ty${i}`}>
                      <circle cx={PAD} cy={PAD + i * CELL} r={4} />
                      <circle cx={PAD + gridW} cy={PAD + i * CELL} r={4} />
                    </g>
                  ))}
                </g>
              )}
            </svg>

            {/* Side labels so width / height are unmistakable. */}
            <div className="mt-1 flex items-center justify-center gap-1 font-hand text-sm text-inksoft">
              <span className="rounded bg-glow/40 px-1.5 text-ink">{commas(a)} {unit}</span>
              <span>across</span>
              <span className="mx-1">·</span>
              <span className="rounded bg-glow/40 px-1.5 text-ink">{commas(b)} {unit}</span>
              <span>tall</span>
            </div>
          </div>

          {/* Digit pad — the same callbacks physical keys drive. */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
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
              {'⌫'}
            </button>
          </div>

          <p className="mt-2 text-center text-sm text-inksoft">
            {isArea ? (
              <>
                Area is the soil <b className="text-ink">inside</b> — count the squares (rows ×
                columns).
              </>
            ) : (
              <>
                Perimeter is the fence <b className="text-ink">around</b> — add every side
                (2 across + 2 tall).
              </>
            )}
          </p>
        </div>

        {/* RIGHT — the live ledger that folds to the measure. */}
        <div className="paper-texture glued rounded-2xl border-2 border-kraftd/40 bg-paper px-5 py-4 font-serif">
          <div className="mb-3 font-hand text-sm uppercase tracking-wide text-inksoft">
            Story Ledger
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">The plot</div>
            <div className="font-hand text-3xl leading-tight text-ink">
              {commas(a)} <span className="text-inksoft">{unit} ×</span> {commas(b)}{' '}
              <span className="text-inksoft">{unit}</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">
              {isArea ? 'You are finding the AREA' : 'You are finding the PERIMETER'}
            </div>
            <div className="font-serif text-base leading-relaxed text-ink">
              {isArea ? (
                <>
                  the squares <b>inside</b> the plot
                  <div className="mt-1 font-hand text-inksoft">
                    {commas(a)} <span>×</span> {commas(b)} squares
                  </div>
                </>
              ) : (
                <>
                  the fence <b>all the way around</b>
                  <div className="mt-1 font-hand text-inksoft">
                    {commas(a)} + {commas(b)} + {commas(a)} + {commas(b)} {unit}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="border-t-2 border-kraftd/40 pt-3">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">
              {solved ? 'The plot is measured' : 'Your count so far'}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-hand text-4xl leading-tight text-ink">
                {entry == null ? '—' : commas(entry)}
              </span>
              <span className="font-hand text-lg text-inksoft">
                {isArea ? unitSquares : unit}
              </span>
            </div>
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
            {isArea ? 'Plant the plot' : 'Set the fence'}
          </button>
        )}

        {feedback && (
          <div className="mt-4">
            {feedback.ok && (
              <div className="lantern-glow animate-pop mb-3 inline-block rounded-md bg-[#7d5a3a] px-4 py-2 font-hand text-2xl text-glowsoft">
                {isArea
                  ? `${commas(a)} × ${commas(b)} = ${commas(target)} ${unitSquares}`
                  : `2 × (${commas(a)} + ${commas(b)}) = ${commas(target)} ${unit}`}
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
                Take your time — point at the picture and count out loud. Mistakes help our brains
                grow.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
