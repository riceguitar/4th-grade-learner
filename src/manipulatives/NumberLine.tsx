/**
 * NumberLine — the Ribbon / Number-Line hero tool (CONTRACTS.md §"Manipulatives").
 *
 * Week-1 job: rounding. A lantern-ribbon strung between two posts — the low
 * multiple (Post low) and the high multiple (Post high) — with the number's
 * marker pinned at its true position and a midpoint flag ("halfway → round up").
 * The child clicks the post the number is *nearer* to:
 *   click → onAttempt (every time);
 *   correct → the post lights up + onComplete(rounded);
 *   wrong → a warm nudge ("look which post the dot is nearer to"), NO red-X.
 *
 * This is deliberately ONE component reused later: in Weeks 4–5 the SAME
 * number line carries FRACTIONS and DECIMALS (½ and 0.5 land on the same
 * point) — magnitude and ordering live here, not in pie charts. The post
 * positions/labels just become unit-fraction ticks and two-name decimal tags.
 */

import { useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { EquationPane } from '@/manipulatives/EquationPane'
import { commas } from '@/engine/numberWords'

export function NumberLine({ spec, onAttempt, onComplete }: ManipProps) {
  const n = spec.n ?? 0
  const low = spec.low ?? 0
  const high = spec.high ?? low + 1
  const mid = spec.mid ?? (low + high) / 2
  const place = spec.place ?? 'ten'
  const target = Number(spec.target)

  const [litPost, setLitPost] = useState<'low' | 'high' | null>(null)
  const [nudge, setNudge] = useState<'low' | 'high' | null>(null)
  const [solved, setSolved] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  // Marker position as a percentage of the span between the two posts.
  const span = high - low || 1
  const markerPct = Math.max(0, Math.min(100, ((n - low) / span) * 100))
  // The posts sit at 6% and 94% of the track; place the marker between them.
  const markerLeft = `calc(6% + ${markerPct} * 0.88%)`

  function pick(side: 'low' | 'high') {
    if (solved) return
    const value = side === 'low' ? low : high
    const correct = value === target
    onAttempt({ correct, response: String(value), usedManip: true })

    if (correct) {
      setLitPost(side)
      setSolved(true)
      setFeedback({
        ok: true,
        text: `${commas(n)} rounds to ${commas(value)} — that post flares to life on the hill. 🏮`,
      })
      onComplete({ value })
    } else {
      // Warm bob on the wrong post; no red, no penalty — the lantern still waits.
      setNudge(side)
      window.setTimeout(() => setNudge(null), 320)
      setFeedback({
        ok: false,
        text: `Hmm — ${commas(n)} is closer to the other post. No worries, the lantern's still waiting. Look which post the dot is nearer to. 🌿`,
      })
    }
  }

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        🏮 {spec.prompt}
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — the lantern-ribbon number line. */}
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            Round to the nearest {place}
          </div>

          <div className="relative mx-2 my-6 h-[150px]">
            {/* The ribbon track. */}
            <div className="absolute left-0 right-0 top-[78px] h-[5px] rounded-full bg-kraftd" />

            {/* Post low. */}
            <PostButton
              left="6%"
              label={commas(low)}
              lit={litPost === 'low'}
              nudged={nudge === 'low'}
              disabled={solved}
              onClick={() => pick('low')}
            />

            {/* Midpoint flag — halfway rounds up. */}
            <div
              className="absolute top-[96px] -translate-x-1/2 text-center text-xs text-plum"
              style={{ left: '50%' }}
            >
              ↑ halfway {commas(mid)} (round up)
            </div>

            {/* Post high. */}
            <PostButton
              left="94%"
              label={commas(high)}
              lit={litPost === 'high'}
              nudged={nudge === 'high'}
              disabled={solved}
              onClick={() => pick('high')}
            />

            {/* The number's marker, pinned at its true position. */}
            <div
              className="absolute top-[18px] -translate-x-1/2 text-center transition-[left] duration-500"
              style={{ left: markerLeft }}
            >
              <div className="font-hand text-xl text-ink">{commas(n)}</div>
              <div className="mx-auto mt-1 h-4 w-4 rounded-full bg-berry ring-4 ring-berry/20" />
            </div>
          </div>

          <div className="mt-2 text-center text-sm text-inksoft">
            Slide your eye along the line — which lantern-post is it closest to?
          </div>
        </div>

        {/* RIGHT — the live Story Ledger shows the rounded value once chosen. */}
        <EquationPane value={solved ? target : n} />
      </div>

      {feedback && (
        <div className="mt-4 text-center">
          <p
            className={[
              'mx-auto max-w-xl text-lg leading-relaxed',
              feedback.ok ? 'text-good' : 'text-ink',
            ].join(' ')}
          >
            {feedback.text}
          </p>
        </div>
      )}
    </div>
  )
}

/** A single lantern-post on the number line (a tap-to-round target). */
function PostButton({
  left,
  label,
  lit,
  nudged,
  disabled,
  onClick,
}: {
  left: string
  label: string
  lit: boolean
  nudged: boolean
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="absolute top-[54px] -translate-x-1/2 cursor-pointer text-center transition-transform disabled:cursor-default"
      style={{ left, transform: nudged ? 'translateX(-50%) translateY(4px)' : undefined }}
    >
      <div
        className={[
          'mx-auto h-6 w-[18px] rounded-[5px_5px_6px_6px] border-2 transition',
          lit ? 'lantern-glow border-[#e3a93f] bg-glow' : 'border-kraftd bg-kraft/60',
        ].join(' ')}
      />
      <div className="mt-1 text-[15px] text-inksoft">{label}</div>
    </button>
  )
}
