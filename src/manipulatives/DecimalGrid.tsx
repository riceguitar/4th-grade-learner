/**
 * DecimalGrid — Pip's Lantern Grid: build a decimal on a 10×10 hundredths grid
 * (CONTRACTS.md §"Manipulatives", spec §7, Week 7 — decimal_understand).
 *
 * The whole square is ONE (1.00). It is ruled into 100 little panes — each pane
 * is one hundredth (0.01). A column of ten panes is one tenth (0.10). Alana
 * lights the grid to match the target decimal: she TAPS a single pane to light
 * one hundredth, or taps a column's tenth-button to light a whole tenth at once.
 *
 * The running glow reads two truthful ways at once: as a decimal "0.NN" and as
 * the fraction NN/100 — the same amount of light, two notations. A Check confirms
 * when the lit count equals round(n*100); correct → onComplete({value}) + a warm
 * lantern glow. Too many / too few lit → a warm, in-fiction redo (never a red-X).
 *
 * Tenth columns are visually distinct (alternating warm tints + a tenth tally
 * down the side) so the tens/ones-of-a-hundredth place-value reads at a glance.
 *
 * Pure & deterministic: target comes entirely from spec.n (no clock, no random).
 * Renders on the server safely (no window access at module/render top level —
 * useDigitKeys guards window internally and only the on-screen pad drives taps).
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { useDigitKeys } from '@/manipulatives/useDigitKeys'

const ROWS = 10
const COLS = 10
const CELLS = ROWS * COLS // 100 hundredths

/** Format a 0..100 hundredths count as a "0.NN" / "1.00" decimal string. */
function asDecimal(count: number): string {
  const whole = Math.floor(count / 100)
  const rem = count % 100
  return `${whole}.${String(rem).padStart(2, '0')}`
}

export function DecimalGrid({ spec, onAttempt, onComplete }: ManipProps) {
  // The target, in hundredths. The whole grid is 100 panes (1.00), so a target
  // of e.g. 0.37 lights 37 panes. Clamp into [0, 100] so the picture is honest.
  const n = typeof spec.n === 'number' ? spec.n : 0
  const targetCount = Math.max(0, Math.min(CELLS, Math.round(n * 100)))

  // Which panes are lit (true = glowing). Column-major place value is captured by
  // each cell's (row, col); we store a flat boolean array of length 100.
  const [lit, setLit] = useState<boolean[]>(() => Array<boolean>(CELLS).fill(false))
  const [solved, setSolved] = useState(false)
  const [attemptNo, setAttemptNo] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  const count = useMemo(() => lit.reduce((s, on) => (on ? s + 1 : s), 0), [lit])

  // index of a pane at (row, col), reading row by row, top-left = 0.
  const idx = (r: number, c: number): number => r * COLS + c

  function toggleCell(i: number) {
    if (solved) return
    setLit((prev) => {
      const next = [...prev]
      next[i] = !next[i]
      return next
    })
    setFeedback(null)
  }

  // Fill (or clear) a whole tenth = one column of ten panes at once. If the column
  // is already fully lit, the tenth-button clears it (so it's a gentle toggle).
  function toggleColumn(c: number) {
    if (solved) return
    setLit((prev) => {
      const colFull = Array.from({ length: ROWS }, (_v, r) => prev[idx(r, c)]).every(Boolean)
      const next = [...prev]
      for (let r = 0; r < ROWS; r++) next[idx(r, c)] = !colFull
      return next
    })
    setFeedback(null)
  }

  function clearAll() {
    if (solved) return
    setLit(Array<boolean>(CELLS).fill(false))
    setFeedback(null)
  }

  // ── number-pad entry (mobile + physical keyboard) ─────────────────────────
  // Typing a digit lights exactly that many MORE panes (a friendly "light N more"),
  // capped at 100. Backspace dims the most-recently-lit pane. This keeps the pad
  // useful on phones without making it the primary path (tapping is).
  function lightN(d: number) {
    if (solved || d <= 0) return
    setLit((prev) => {
      const next = [...prev]
      let added = 0
      for (let i = 0; i < CELLS && added < d; i++) {
        if (!next[i]) {
          next[i] = true
          added++
        }
      }
      return next
    })
    setFeedback(null)
  }
  function dimOne() {
    if (solved) return
    setLit((prev) => {
      const next = [...prev]
      for (let i = CELLS - 1; i >= 0; i--) {
        if (next[i]) {
          next[i] = false
          break
        }
      }
      return next
    })
    setFeedback(null)
  }

  function check() {
    const correct = count === targetCount
    setAttemptNo((no) => no + 1)

    onAttempt({
      correct,
      response: `${asDecimal(count)} (${count}/100)`,
      usedManip: true,
    })

    if (correct) {
      setSolved(true)
      setFeedback({
        ok: true,
        text: `The whole grid agrees — ${count} of 100 panes glow, and that reads ${asDecimal(targetCount)}. Pip cups the warm light in both hands.`,
      })
      onComplete({ value: targetCount })
    } else {
      const diff = targetCount - count
      let text: string
      if (diff > 0) {
        text =
          diff === 1
            ? `So close — one more pane to light. ${asDecimal(count)} needs to become ${asDecimal(targetCount)} (${targetCount}/100). Tap one more, nothing breaks.`
            : `A little dim still — ${diff} more panes to light to reach ${asDecimal(targetCount)} (${targetCount}/100). Count them as hundredths and light a few more.`
      } else {
        const extra = -diff
        text =
          extra === 1
            ? `One pane too bright — dim a single one. ${asDecimal(count)} needs to settle back to ${asDecimal(targetCount)} (${targetCount}/100). Tap a lit pane to dim it.`
            : `A touch too bright — ${extra} panes too many to read ${asDecimal(targetCount)} (${targetCount}/100). Tap a few lit panes to dim them.`
      }
      setFeedback({ ok: false, text })
    }
  }

  // Physical keyboard: a digit lights that many more panes, Backspace dims one,
  // Enter checks. The same handlers drive the on-screen pad on phones.
  useDigitKeys({
    enabled: !solved,
    onDigit: lightN,
    onBackspace: dimOne,
    onEnter: check,
  })

  // Per-column tenths count (down the right rail) and a tally of full tenths.
  const colCounts = useMemo(
    () =>
      Array.from({ length: COLS }, (_v, c) => {
        let s = 0
        for (let r = 0; r < ROWS; r++) if (lit[idx(r, c)]) s++
        return s
      }),
    [lit],
  )
  const fullTenths = colCounts.filter((c) => c === ROWS).length
  const looseHundredths = count - fullTenths * ROWS

  // Alternating warm tints so each tenth-column reads as its own place.
  const colTint = (c: number) => (c % 2 === 0 ? 'bg-glow/5' : 'bg-leaf/5')

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        {spec.prompt}
        <span className="ml-2 text-sm text-inksoft">
          The whole grid is one (1.00). Each little pane is one hundredth (0.01); a
          column is one tenth (0.10). Light it to read{' '}
          <b className="text-ink">{asDecimal(targetCount)}</b>.
        </span>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — the lantern grid she lights (the making panel). */}
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            Light the grid
          </div>

          <div className="mx-auto w-fit">
            {/* Tenth-fill buttons across the top — tap to light a whole column. */}
            <div className="ml-[34px] flex">
              {Array.from({ length: COLS }, (_v, c) => {
                const full = colCounts[c] === ROWS
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleColumn(c)}
                    disabled={solved}
                    aria-label={`Light the ${c + 1}${c === 0 ? 'st' : c === 1 ? 'nd' : c === 2 ? 'rd' : 'th'} tenth (a whole column)`}
                    title="Light a whole tenth"
                    className={[
                      'mx-[1px] mb-1 h-5 w-[30px] rounded-t-md border-2 border-b-0 font-hand text-[10px] leading-none transition active:translate-y-[1px]',
                      full
                        ? 'border-good bg-good/30 text-good'
                        : 'border-kraftd bg-kraft/30 text-inksoft hover:bg-glow/30',
                      solved ? 'cursor-default opacity-70' : 'cursor-pointer',
                    ].join(' ')}
                  >
                    {full ? '✓' : '+⅒'}
                  </button>
                )
              })}
            </div>

            <div className="flex items-start">
              {/* The 10×10 grid of hundredths. */}
              <div
                className="grid gap-[2px] rounded-lg border-[3px] border-kraftd bg-paper2 p-1.5"
                style={{
                  gridTemplateColumns: `repeat(${COLS}, 30px)`,
                  gridTemplateRows: `repeat(${ROWS}, 30px)`,
                }}
              >
                {Array.from({ length: ROWS }, (_vr, r) =>
                  Array.from({ length: COLS }, (_vc, c) => {
                    const i = idx(r, c)
                    const on = lit[i]
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => toggleCell(i)}
                        disabled={solved}
                        aria-label={`Pane row ${r + 1}, column ${c + 1} — ${on ? 'lit' : 'dark'} hundredth`}
                        aria-pressed={on}
                        className={[
                          'rounded-[3px] border transition-colors duration-150',
                          on
                            ? 'border-glow bg-glow shadow-[0_0_6px_rgba(255,214,110,0.7)]'
                            : `border-kraftd/40 ${colTint(c)} hover:bg-glow/30`,
                          solved ? 'cursor-default' : 'cursor-pointer',
                        ].join(' ')}
                      />
                    )
                  }),
                )}
              </div>

              {/* Right rail — per-tenth tally so place value reads vertically too. */}
              <div className="ml-2 flex flex-col gap-[2px] pt-[6px] font-hand text-[10px] text-inksoft">
                {colCounts.map((c, ci) => (
                  <span
                    key={ci}
                    className={[
                      'flex h-[30px] items-center',
                      c === ROWS ? 'text-good' : c > 0 ? 'text-ink' : 'text-kraftd',
                    ].join(' ')}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Number pad — light N more / dim one (drives mobile + physical keys). */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => lightN(d)}
                disabled={solved}
                aria-label={`Light ${d} more panes`}
                className="glued h-[44px] w-[44px] rounded-xl border-2 border-kraftd bg-kraft/40 font-hand text-xl text-ink transition active:translate-y-[2px] disabled:opacity-50"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={dimOne}
              disabled={solved}
              aria-label="Dim the last lit pane"
              className="glued h-[44px] w-[44px] rounded-xl border-2 border-kraftd bg-paper2 font-hand text-xl text-inksoft transition active:translate-y-[2px] disabled:opacity-50"
            >
              ⌫
            </button>
            <button
              type="button"
              onClick={clearAll}
              disabled={solved || count === 0}
              className="glued h-[44px] rounded-xl border-2 border-kraftd bg-paper2 px-3 font-hand text-sm text-inksoft transition active:translate-y-[2px] disabled:opacity-50"
            >
              clear
            </button>
          </div>

          <p className="mt-2 text-center text-sm text-inksoft">
            Tap a pane for one <b className="text-ink">hundredth</b> (0.01), or the{' '}
            <b className="text-ink">+⅒</b> button to light a whole <b className="text-ink">tenth</b>{' '}
            (0.10) at once.
          </p>
        </div>

        {/* RIGHT — the live Story Ledger: the same light, two notations. */}
        <div className="paper-texture glued rounded-2xl border-2 border-kraftd/40 bg-paper px-5 py-4 font-serif">
          <div className="mb-3 font-hand text-sm uppercase tracking-wide text-inksoft">
            Story Ledger
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">Light to read</div>
            <div className="font-hand text-3xl leading-tight text-ink">{asDecimal(targetCount)}</div>
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">Lit so far</div>
            <div className="flex items-baseline gap-3">
              <span
                className={[
                  'font-hand text-5xl leading-none',
                  count === targetCount ? 'text-good' : 'text-ink',
                ].join(' ')}
              >
                {asDecimal(count)}
              </span>
              <span className="font-hand text-2xl text-inksoft">= {count}/100</span>
            </div>
          </div>

          <div className="border-t-2 border-kraftd/40 pt-3 text-lg text-ink">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">
              Counted as place value
            </div>
            <div className="mt-1 font-hand">
              <span className={fullTenths > 0 ? 'text-ink' : 'text-kraftd'}>
                {fullTenths} {fullTenths === 1 ? 'tenth' : 'tenths'}
              </span>{' '}
              <span className="text-inksoft">+</span>{' '}
              <span className={looseHundredths > 0 ? 'text-ink' : 'text-kraftd'}>
                {looseHundredths} {looseHundredths === 1 ? 'hundredth' : 'hundredths'}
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
            Check the light
          </button>
        )}

        {feedback && (
          <div className="mt-4">
            {feedback.ok && (
              <div className="lantern-glow animate-pop mb-3 inline-block rounded-md bg-[#7d5a3a] px-4 py-2 font-hand text-2xl text-glowsoft">
                {asDecimal(targetCount)} = {targetCount}/100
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
                Lovely care — a decimal is just a count of tenths and hundredths. Mistakes help our
                brains grow.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
