/**
 * FractionBar — the Tape-Diagram Loom (CONTRACTS.md §"Manipulatives", Weeks 4–6).
 *
 * A warm, touch-first tape diagram for the fraction strand. One or more horizontal
 * BARS are partitioned into equal parts; Alana TAPS parts to shade them (every tap
 * is a big, sturdy target). A "Check" action evaluates the shaded fraction against
 * the spec's target — correct gets a lantern-glow; a mismatch gets an in-fiction,
 * physically-truthful "the cloth doesn't line up yet" redo (never a red-X).
 *
 * It serves three problem kinds, each a different weaving:
 *
 *   frac_equiv   {numer/denom = ansNum/ansDen}
 *     TOP bar is pre-shaded numer/denom (the length to match — read-only).
 *     LOWER bar is re-partitioned into ansDen parts; she shades ansNum so the
 *     SAME LENGTH of cloth is covered. Correct when shaded length == top length
 *     (i.e. her ansNum/ansDen equals numer/denom).
 *
 *   frac_addsub  {numer/denom (op) numer2/denom2  →  ansNum/ansDen}
 *     TWO source bars (numer/denom and numer2/denom2 — here denom2 == denom) sit
 *     above a SUM bar of `denom` parts. For '+', she lays both lengths end-to-start
 *     onto the sum bar (shade numer+numer2 parts). For '-', she shades the first
 *     length then "lifts away" the second (shade numer−numer2 parts). Correct when
 *     the sum bar shows ansNum/ansDen.
 *
 *   frac_mult    {whole × numer/denom  →  ansNum/ansDen}
 *     `whole` COPIES of a numer/denom bar are stacked; their shaded parts total
 *     ansNum/ansDen. She shades numer parts on each copy (whole · numer in all).
 *     Correct when the running total equals ansNum/ansDen.
 *
 * A small live Story Ledger (RIGHT) shows the equation building itself, mirroring
 * EquationPane. Pure & deterministic: no clock, no randomness, server-safe (no
 * window access at module/render top-level).
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'

/** Greatest common divisor — for tidying the ledger's simplified read-out. */
function gcd(a: number, b: number): number {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) {
    ;[a, b] = [b, a % b]
  }
  return a || 1
}

/** A clamped, sane positive integer (denominators, counts). */
function posInt(n: number | undefined, fallback: number, max = 24): number {
  const v = Math.floor(n ?? fallback)
  if (!Number.isFinite(v) || v < 1) return fallback
  return Math.min(max, v)
}

/** A clamped non-negative integer (numerators may legitimately be 0). */
function nonNeg(n: number | undefined, fallback: number, max = 240): number {
  const v = Math.floor(n ?? fallback)
  if (!Number.isFinite(v) || v < 0) return fallback
  return Math.min(max, v)
}

/** One weaving bar: a strip cut into `parts` equal cells. */
interface BarSpec {
  /** Number of equal cells across this bar. */
  parts: number
  /** Cells the child has shaded so far (indices into 0..parts-1). */
  shaded: boolean[]
  /** A short label drawn to the left of the bar. */
  label: string
  /** Read-only bars (the model length she's matching) can't be tapped. */
  locked?: boolean
  /** A tint key so the three weavings read as different cloths. */
  tint: 'glow' | 'leaf' | 'plum' | 'berry'
}

const TINT_SHADE: Record<BarSpec['tint'], string> = {
  glow: 'bg-glow/80 border-glow',
  leaf: 'bg-leaf/70 border-leaf',
  plum: 'bg-plum/60 border-plum',
  berry: 'bg-berry/55 border-berry',
}

/** Render a single tape bar with tappable cells. */
function Bar({
  bar,
  onToggle,
  solved,
}: {
  bar: BarSpec
  onToggle: (cell: number) => void
  solved: boolean
}) {
  const cells = Array.from({ length: bar.parts }, (_, i) => i)
  return (
    <div className="flex items-center gap-3">
      <div className="w-[58px] shrink-0 text-right font-hand text-lg leading-tight text-ink">
        {bar.label}
      </div>
      <div className="flex flex-1 overflow-hidden rounded-lg border-[3px] border-kraftd bg-paper2">
        {cells.map((i) => {
          const on = bar.shaded[i] ?? false
          const tappable = !bar.locked && !solved
          return (
            <button
              key={i}
              type="button"
              onClick={() => tappable && onToggle(i)}
              disabled={!tappable}
              aria-pressed={on}
              aria-label={`${bar.label || 'bar'} part ${i + 1} of ${bar.parts}${on ? ', shaded' : ''}`}
              className={[
                'h-12 flex-1 border-l-2 border-kraftd/60 first:border-l-0 transition',
                on ? TINT_SHADE[bar.tint] : 'bg-transparent',
                tappable ? 'cursor-pointer hover:bg-glow/20 active:translate-y-[1px]' : 'cursor-default',
              ].join(' ')}
            />
          )
        })}
      </div>
    </div>
  )
}

export function FractionBar({ spec, onAttempt, onComplete }: ManipProps) {
  const kind = spec.kind

  // ── Normalize the spec into the numbers each weaving needs ──────────────────
  const denom = posInt(spec.denom, 2)
  const numer = nonNeg(spec.numer, 1, denom)
  const denom2 = posInt(spec.denom2, denom)
  const numer2 = nonNeg(spec.numer2, 0, denom2)
  const whole = posInt(spec.whole, 2, 12)
  const ansDen = posInt(spec.ansDen, denom)
  const ansNum = nonNeg(spec.ansNum, numer, ansDen * Math.max(1, whole))
  const op: '+' | '-' = spec.op === '-' ? '-' : '+'

  // The child's working bars. Which bars exist (and which are locked) depends on
  // the kind. Source/model bars are pre-shaded and locked; she works the answer bar.
  const initial = useMemo<BarSpec[]>(() => {
    const mk = (parts: number, shadeCount: number, label: string, tint: BarSpec['tint'], locked?: boolean): BarSpec => ({
      parts,
      shaded: Array.from({ length: parts }, (_, i) => i < shadeCount),
      label,
      locked,
      tint,
    })

    if (kind === 'frac_equiv') {
      // TOP: the model length (numer/denom), locked. LOWER: ansDen parts, hers.
      return [
        mk(denom, numer, `${numer}/${denom}`, 'glow', true),
        mk(ansDen, 0, `?/${ansDen}`, 'leaf'),
      ]
    }

    if (kind === 'frac_addsub') {
      // Two source lengths (locked) + a SUM bar of `denom` parts she works.
      return [
        mk(denom, numer, `${numer}/${denom}`, 'glow', true),
        mk(denom2, numer2, `${numer2}/${denom2}`, 'leaf', true),
        mk(denom, 0, `?/${denom}`, 'plum'),
      ]
    }

    // frac_mult: `whole` copies of a numer/denom bar — each one she shades.
    return Array.from({ length: whole }, (_, k) => mk(denom, 0, `copy ${k + 1}`, k % 2 === 0 ? 'glow' : 'leaf'))
  }, [kind, denom, numer, denom2, numer2, ansDen, whole])

  const [bars, setBars] = useState<BarSpec[]>(initial)
  const [solved, setSolved] = useState(false)
  const [attemptNo, setAttemptNo] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  // The index of the working bar(s) — the ones whose shading "counts" toward the
  // answer. For equiv/addsub it's the last bar; for mult it's all of them.
  const workingIdx = useMemo(() => {
    if (kind === 'frac_mult') return bars.map((_, i) => i)
    return [bars.length - 1]
  }, [kind, bars])

  /** How many parts she's shaded across the working bar(s). */
  const shadedCount = useMemo(
    () => workingIdx.reduce((sum, i) => sum + (bars[i]?.shaded.filter(Boolean).length ?? 0), 0),
    [workingIdx, bars],
  )

  // The denominator the answer is read against (mult totals over a single denom).
  const readDen = kind === 'frac_equiv' ? ansDen : kind === 'frac_mult' ? denom : denom

  function toggleCell(barIndex: number, cell: number) {
    if (solved) return
    setBars((prev) => {
      const next = prev.map((b) => ({ ...b, shaded: [...b.shaded] }))
      const bar = next[barIndex]
      if (!bar || bar.locked) return prev
      bar.shaded[cell] = !bar.shaded[cell]
      return next
    })
    setFeedback(null)
  }

  // ── Targets per kind ────────────────────────────────────────────────────────
  // The number of working parts that means "correct", and the matching ledger.
  const targetParts = useMemo(() => {
    if (kind === 'frac_equiv') return ansNum
    if (kind === 'frac_mult') return ansNum // whole · numer, totalled across copies
    return op === '+' ? numer + numer2 : Math.max(0, numer - numer2)
  }, [kind, ansNum, op, numer, numer2])

  // The completed-value handed up to PLACE & DECORATE (numeric per CONTRACTS).
  const completeValue =
    typeof spec.target === 'number' ? spec.target : kind === 'frac_equiv' ? ansNum : targetParts

  /** Reduce a fraction for the ledger's "that's the same as …" read-out. */
  function simplified(n: number, d: number): string {
    const g = gcd(n, d)
    const sn = n / g
    const sd = d / g
    if (sd === 1) return `${sn}`
    return `${sn}/${sd}`
  }

  function check() {
    setAttemptNo((no) => no + 1)
    const correct = shadedCount === targetParts && targetParts >= 0

    const response =
      kind === 'frac_equiv'
        ? `${numer}/${denom} = ${shadedCount}/${ansDen}`
        : kind === 'frac_addsub'
          ? `${numer}/${denom} ${op} ${numer2}/${denom2} = ${shadedCount}/${denom}`
          : `${whole} × ${numer}/${denom} = ${shadedCount}/${denom}`

    onAttempt({ correct, response, usedManip: true })

    if (correct) {
      setSolved(true)
      const niceEq =
        kind === 'frac_equiv'
          ? `${numer}/${denom} = ${ansNum}/${ansDen}`
          : kind === 'frac_addsub'
            ? `${numer}/${denom} ${op} ${numer2}/${denom2} = ${targetParts}/${denom}`
            : `${whole} × ${numer}/${denom} = ${targetParts}/${denom}`
      setFeedback({
        ok: true,
        text: `The cloth lines up — ${niceEq}. The lantern light catches the weave and the whole strip glows even.`,
      })
      onComplete({ value: completeValue })
      return
    }

    // Warm, physically-truthful redo — name the consequence, never a red-X.
    const tooFew = shadedCount < targetParts
    const diff = Math.abs(shadedCount - targetParts)
    let text: string
    if (kind === 'frac_equiv') {
      const lengthWord = tooFew ? 'falls short of' : 'overshoots'
      text = `Your lower strip ${lengthWord} the top one — ${shadedCount} of ${ansDen} doesn't yet cover the same length as ${numer}/${denom}. ${
        tooFew ? `Shade ${diff} more part${diff === 1 ? '' : 's'}.` : `Lift ${diff} part${diff === 1 ? '' : 's'} back off.`
      } Take your time; nothing tears.`
    } else if (kind === 'frac_addsub') {
      text =
        op === '+'
          ? `Lay both lengths onto the sum strip end to end: ${numer}/${denom} then ${numer2}/${denom2}. You have ${shadedCount} parts shaded — ${
              tooFew ? `add ${diff} more` : `that's ${diff} too many, lift some off`
            }. Nothing tears.`
          : `Start by shading ${numer}/${denom}, then lift away ${numer2}/${denom2}. You have ${shadedCount} parts shaded — ${
              tooFew ? `you've taken off too many, shade ${diff} back` : `lift off ${diff} more`
            }. Take your time.`
    } else {
      text = `Each copy should show ${numer}/${denom}, so ${whole} copies make ${targetParts} shaded parts in all. You have ${shadedCount} — ${
        tooFew ? `shade ${diff} more` : `that's ${diff} too many, lift some off`
      }. Nothing tears.`
    }
    setFeedback({ ok: false, text })
  }

  function resetWork() {
    if (solved) return
    setBars((prev) =>
      prev.map((b) => (b.locked ? b : { ...b, shaded: b.shaded.map(() => false) })),
    )
    setFeedback(null)
  }

  // The live ledger fraction (what she's built so far, before Check).
  const liveNum = shadedCount
  const liveDen = readDen

  // The intro line under the prompt, in the weaving's own language.
  const howTo =
    kind === 'frac_equiv'
      ? `Re-cut the lower strip into ${ansDen} parts and shade until it covers the same length as the top.`
      : kind === 'frac_addsub'
        ? op === '+'
          ? `Lay both shaded lengths end to end onto the sum strip below.`
          : `Shade the first length on the sum strip, then lift away the second.`
        : `Shade ${numer}/${denom} on every copy — then count all the shaded parts together.`

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        {spec.prompt}
        <span className="ml-2 block text-sm text-inksoft sm:ml-2 sm:inline">{howTo}</span>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — the loom: bars she taps to shade (the making panel). */}
        <div>
          <div className="mb-2 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            Weave the cloth
          </div>

          {/* For add/sub we slip a "+ / −" badge between the two source bars. */}
          <div className="space-y-3">
            {bars.map((bar, i) => {
              const isSumDivider =
                kind === 'frac_addsub' && i === 2 ? true : false
              return (
                <div key={i}>
                  {isSumDivider && (
                    <div className="my-2 flex items-center gap-2">
                      <div className="ml-[58px] flex-1 border-t-2 border-dashed border-kraftd/60" />
                      <span className="font-hand text-sm uppercase tracking-wide text-inksoft">
                        sum strip
                      </span>
                      <div className="flex-1 border-t-2 border-dashed border-kraftd/60" />
                    </div>
                  )}
                  {kind === 'frac_addsub' && i === 1 && (
                    <div className="ml-[58px] my-1 font-hand text-2xl leading-none text-ink">
                      {op}
                    </div>
                  )}
                  <Bar bar={bar} solved={solved} onToggle={(cell) => toggleCell(i, cell)} />
                </div>
              )
            })}
          </div>

          {!solved && (
            <p className="mt-4 text-center font-serif text-ink">
              Tap parts to shade them.{' '}
              <button
                type="button"
                onClick={resetWork}
                className="font-hand text-berry underline decoration-dotted underline-offset-2"
              >
                start this strip over
              </button>
            </p>
          )}
        </div>

        {/* RIGHT — the live Story Ledger: the equation building itself. */}
        <div className="paper-texture glued rounded-2xl border-2 border-kraftd/40 bg-paper px-5 py-4 font-serif">
          <div className="mb-3 font-hand text-sm uppercase tracking-wide text-inksoft">
            Story Ledger
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">The pattern</div>
            <div className="font-hand text-3xl leading-tight text-ink">
              {kind === 'frac_equiv' && (
                <>
                  {numer}/{denom} <span className="text-inksoft">=</span> ?/{ansDen}
                </>
              )}
              {kind === 'frac_addsub' && (
                <>
                  {numer}/{denom} <span className="text-inksoft">{op}</span> {numer2}/{denom2}{' '}
                  <span className="text-inksoft">=</span> ?
                </>
              )}
              {kind === 'frac_mult' && (
                <>
                  {whole} <span className="text-inksoft">×</span> {numer}/{denom}{' '}
                  <span className="text-inksoft">=</span> ?
                </>
              )}
            </div>
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">Shaded so far</div>
            <div className="flex items-baseline gap-3">
              <span className="font-hand text-4xl leading-none text-ink">
                {liveNum}
                <span className="text-inksoft">/</span>
                {liveDen}
              </span>
              {liveNum > 0 && (
                <span className="text-sm italic text-inksoft">
                  same as {simplified(liveNum, liveDen)}
                </span>
              )}
            </div>
          </div>

          <div className="border-t-2 border-kraftd/40 pt-3">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">Goal</div>
            <div className="text-lg text-ink">
              {kind === 'frac_equiv'
                ? `Cover the same length as ${numer}/${denom}.`
                : kind === 'frac_addsub'
                  ? `Make the sum strip read ${targetParts}/${denom}.`
                  : `Shade ${targetParts} parts in all (${whole} × ${numer}).`}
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
            Check the weave
          </button>
        )}

        {feedback && (
          <div className="mt-4">
            {feedback.ok && (
              <div className="lantern-glow animate-pop mb-3 inline-block rounded-md bg-[#7d5a3a] px-4 py-2 font-hand text-2xl text-glowsoft">
                {kind === 'frac_equiv'
                  ? `${numer}/${denom} = ${ansNum}/${ansDen}`
                  : kind === 'frac_addsub'
                    ? `${numer}/${denom} ${op} ${numer2}/${denom2} = ${targetParts}/${denom}`
                    : `${whole} × ${numer}/${denom} = ${targetParts}/${denom}`}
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
                Good weaving is slow weaving — line the parts up and try once more. Mistakes help our
                brains grow.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
