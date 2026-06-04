/**
 * PartialQuotients — the Fair-Share Baskets (CONTRACTS.md §"Manipulatives", spec §7.3).
 *
 * Week-3 long-division mill: 4-digit ÷ 1-digit taught as PARTIAL QUOTIENTS, framed
 * as sharing a pile of apples fairly into `${b}` baskets — the generosity / no-one-
 * left-short value made physical. The whole point: she never wrestles "how many
 * times does 7 go into 4263" in her head. She deals FRIENDLY CHUNKS — "give each
 * basket 100 first", then 50, then 10 — and each chunk she enters is a partial
 * quotient. The tool subtracts chunk × divisor from what's left, shows the running
 * leftover, and writes the partial-quotient ladder beside the running total.
 *
 * She keeps dealing until what's left < the divisor — then the REMAINDER is REAL
 * leftover the app does NOT auto-resolve. It asks, in story: "${remainder} left and
 * ${b} baskets — what do you want to do?" (a smaller share / save for tomorrow / one
 * more cart). That interpret-the-remainder beat is the heart of §7.3 — never a red-X.
 *
 * Two representations side-by-side: the baskets filling (LEFT) + the partial-quotient
 * ladder and live EquationPane (RIGHT). Entry is via useDigitKeys so she can type the
 * chunk on a physical keyboard. onAttempt fires on EVERY deal; the correct final
 * quotient (sum of all chunks) + remainder → onComplete({ value: quotient }) + a warm
 * gold glow. A chunk too big to share (would overfill the baskets / go negative) gets
 * a gentle in-fiction nudge, never a penalty.
 *
 * Ceilings: 4-digit ÷ 1-digit.
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { useDigitKeys } from '@/manipulatives/useDigitKeys'
import { EquationPane } from '@/manipulatives/EquationPane'
import { commas } from '@/engine/numberWords'

/** One dealt chunk: she gave each basket `per` apples, using `per × divisor` total. */
interface Deal {
  /** Apples added to EACH basket this round (the partial quotient). */
  per: number
  /** Apples taken from the pile this round (per × divisor). */
  used: number
  /** What was left in the pile AFTER this deal. */
  leftAfter: number
}

/** A friendly-chunk suggestion ladder, biggest place that still fits → down. */
function friendlyChunks(left: number, divisor: number): number[] {
  const out: number[] = []
  for (const place of [1000, 100, 10, 1]) {
    if (place * divisor <= left) out.push(place)
  }
  return out
}

export function PartialQuotients({ spec, onAttempt, onComplete }: ManipProps) {
  const dividend = spec.a ?? Number(spec.target) ?? 0
  const divisor = spec.b ?? 1
  const quotient = spec.quotient ?? Math.floor(dividend / divisor)
  const remainder = spec.remainder ?? dividend % divisor

  // The running game state: chunks dealt so far + what's left in the pile.
  const [deals, setDeals] = useState<Deal[]>([])
  const [pile, setPile] = useState<number>(dividend)
  const [draft, setDraft] = useState<string>('')
  const [solved, setSolved] = useState(false)
  // The interpret-the-remainder beat: shown once she can't share another whole round.
  const [remainderChoice, setRemainderChoice] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  // The quotient she has built so far = sum of every chunk she's dealt to each basket.
  const dealtPer = useMemo(() => deals.reduce((s, d) => s + d.per, 0), [deals])
  // Can the pile still be shared? Once it drops below the divisor, dealing is done.
  const shareable = pile >= divisor
  // We reach the remainder beat once the pile can no longer make a full round.
  const atRemainder = !shareable && !solved
  const suggestions = friendlyChunks(pile, divisor)

  function pushDigit(d: number) {
    if (solved || !shareable) return
    setFeedback(null)
    // Keep drafts sane for a 4-digit ÷ 1-digit ceiling: a chunk never exceeds 4 digits.
    setDraft((s) => (s.length >= 4 ? s : (s + String(d)).replace(/^0+(?=\d)/, '')))
  }

  function backspaceDraft() {
    if (solved) return
    setFeedback(null)
    setDraft((s) => s.slice(0, -1))
  }

  /** Drop a suggested friendly chunk straight into the draft (a scaffold, not the answer). */
  function suggest(per: number) {
    if (solved || !shareable) return
    setFeedback(null)
    setDraft(String(per))
  }

  /** Deal `draft` apples into EACH basket — the core partial-quotient move. */
  function dealChunk() {
    if (solved || !shareable) return
    const per = Number(draft)
    if (!draft || !Number.isFinite(per) || per <= 0) {
      setFeedback({
        ok: false,
        text: 'Type how many apples to drop into each basket this round, then deal. Even one apple each is a fine, friendly chunk. 🍎',
      })
      return
    }

    const used = per * divisor
    const correct = used <= pile

    // EVERY deal is an attempt — log how she shared, right or warm-redo.
    onAttempt({
      correct,
      response: `+${per} each (used ${used} of ${pile})`,
      usedManip: true,
    })

    if (!correct) {
      // A chunk too big would overfill the baskets / strand a basket short — gentle nudge.
      const couldGive = Math.floor(pile / divisor)
      setFeedback({
        ok: false,
        text: `Whoa — ${commas(used)} apples is more than the ${commas(pile)} left in the cart, so some baskets would come up short and that wouldn't be a fair share. Try a smaller friendly chunk — you can give each basket up to ${commas(couldGive)} right now. Nothing spills; just deal a gentler scoop. 🧺`,
      })
      return
    }

    const leftAfter = pile - used
    setDeals((prev) => [...prev, { per, used, leftAfter }])
    setPile(leftAfter)
    setDraft('')
    setFeedback({
      ok: true,
      text:
        leftAfter >= divisor
          ? `Dealt ${commas(per)} into each of the ${divisor} baskets. ${commas(leftAfter)} apples still in the cart — keep sharing. 🧺`
          : `Dealt ${commas(per)} into each basket. Only ${commas(leftAfter)} left — too few to give everyone another whole apple.`,
    })
  }

  /** She decides what to do with the real leftover, then the share is finished. */
  function chooseRemainder(choice: string) {
    if (solved) return
    setRemainderChoice(choice)

    const builtQuotient = dealtPer
    const correct = builtQuotient === quotient && pile === remainder
    onAttempt({
      correct,
      response: `quotient ${builtQuotient} r ${pile} — chose: ${choice}`,
      usedManip: true,
    })

    if (correct) {
      setSolved(true)
      setFeedback({
        ok: true,
        text: `Every basket holds exactly ${commas(builtQuotient)} apples — a perfectly fair share — and you made a kind plan for the ${commas(remainder)} left over. The baskets glow warm gold on each doorstep. 🧺✨`,
      })
      onComplete({ value: quotient })
    } else {
      // She bottomed out the pile but the running quotient didn't add up — a warm recount,
      // never a red-X. (Defensive: with valid chunk math this branch is essentially
      // unreachable, but we keep the warmth in case a future band feeds odd values.)
      setFeedback({
        ok: false,
        text: `Hmm — let's recount the baskets together. Add up every chunk you dealt into each basket; a fair share should come to ${commas(quotient)} apples each. Tap a basket to look again — nothing's lost. 🌿`,
      })
      setRemainderChoice(null)
    }
  }

  // Physical keyboard: type the chunk, Backspace to fix it, Enter to deal it.
  useDigitKeys({
    enabled: !solved && shareable,
    onDigit: pushDigit,
    onBackspace: backspaceDraft,
    onEnter: dealChunk,
  })

  // The "what's left" pile shrinks as a friendly progress ribbon (never a score).
  const sharedSoFar = dividend - pile
  const sharedPct = dividend > 0 ? Math.round((sharedSoFar / dividend) * 100) : 0

  // Apple icons for the baskets visual — capped so big numbers stay calm and readable.
  const APPLE_CAP = 12
  const perBasketShown = Math.min(dealtPer, APPLE_CAP)
  const basketIdx = Array.from({ length: divisor })

  // Remainder choices — each an in-story, generous way to handle the real leftover.
  const remainderOptions = useMemo(
    () => [
      { key: 'gift', label: `Share the ${commas(remainder)} as a smaller gift basket`, icon: '🎁' },
      { key: 'save', label: 'Save them for tomorrow', icon: '🌙' },
      { key: 'cart', label: 'Send out one more cart to round up', icon: '🛒' },
    ],
    [remainder],
  )

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        🧺 {spec.prompt}
      </div>
      <p className="mb-4 text-center font-serif text-sm text-inksoft">
        Share <b className="text-ink">{commas(dividend)}</b> apples fairly into{' '}
        <b className="text-ink">{divisor}</b> baskets — deal friendly chunks (give each basket{' '}
        <b>100</b> first, then <b>50</b>, then…) until too few are left to share.
      </p>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — the baskets filling + the cart that still holds the pile. */}
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            {solved ? 'A fair share' : 'Deal into the baskets'}
          </div>

          {/* The cart: what's still left to share. */}
          <div className="mb-4 rounded-xl border-2 border-kraftd/40 bg-paper px-3 py-2 text-center">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">Still in the cart</div>
            <div className="font-hand text-3xl text-ink">{commas(pile)}</div>
            <div className="mt-1 text-xs text-inksoft">apples left to share</div>
          </div>

          {/* The baskets, each filling with the same amount as she deals. */}
          <div className="flex flex-wrap items-end justify-center gap-3">
            {basketIdx.map((_, i) => (
              <div key={i} className="w-[64px] text-center">
                <div
                  className={[
                    'mx-auto flex h-[64px] w-[58px] flex-wrap content-end items-end justify-center gap-[2px] overflow-hidden rounded-b-xl rounded-t-md border-2 p-1 transition',
                    solved
                      ? 'lantern-glow border-[#e3a93f] bg-glow/60'
                      : 'border-kraftd bg-kraft/40',
                  ].join(' ')}
                  title={`Basket ${i + 1}: ${commas(dealtPer)} apples`}
                >
                  {Array.from({ length: perBasketShown }).map((_, a) => (
                    <span key={a} className="h-2.5 w-2.5 rounded-full bg-berry/80" />
                  ))}
                  {dealtPer === 0 && (
                    <span className="pb-1 text-[10px] italic text-inksoft">empty</span>
                  )}
                </div>
                <div className="mt-1 font-hand text-lg text-ink">{commas(dealtPer)}</div>
                {dealtPer > APPLE_CAP && (
                  <div className="text-[9px] text-inksoft">(shown smaller)</div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-2 text-center text-xs text-inksoft">
            Each basket gets the same amount — that's what makes it fair.
          </div>

          {/* The friendly "share coming in" ribbon (never x/y, never a score). */}
          <div className="mx-auto mt-4 max-w-xs">
            <div className="mb-1 text-center text-xs text-inksoft">Sharing the harvest…</div>
            <div className="h-3 overflow-hidden rounded-full border border-kraftd bg-paper2">
              <div
                className="h-full rounded-full bg-good transition-[width] duration-500"
                style={{ width: `${sharedPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT — the partial-quotient ladder + the live Story Ledger. */}
        <div className="space-y-4">
          {/* The partial-quotient ladder beside the running total. */}
          <div className="paper-texture glued rounded-2xl border-2 border-kraftd/40 bg-paper px-5 py-4 font-serif">
            <div className="mb-3 font-hand text-sm uppercase tracking-wide text-inksoft">
              🪜 Partial-quotient ladder
            </div>

            <table className="w-full text-left text-ink">
              <thead>
                <tr className="text-[11px] uppercase tracking-wide text-inksoft">
                  <th className="pb-1 font-normal">Each basket</th>
                  <th className="pb-1 font-normal">Apples used</th>
                  <th className="pb-1 text-right font-normal">Cart left</th>
                </tr>
              </thead>
              <tbody className="font-hand text-lg">
                <tr className="text-inksoft">
                  <td className="py-0.5">—</td>
                  <td className="py-0.5">start</td>
                  <td className="py-0.5 text-right">{commas(dividend)}</td>
                </tr>
                {deals.map((d, i) => (
                  <tr key={i} className="border-t border-kraftd/30">
                    <td className="py-0.5 text-good">+{commas(d.per)}</td>
                    <td className="py-0.5 text-inksoft">
                      {commas(d.per)} × {divisor} = {commas(d.used)}
                    </td>
                    <td className="py-0.5 text-right">{commas(d.leftAfter)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-ink font-hand text-xl">
                  <td className="pt-1 text-good">= {commas(dealtPer)}</td>
                  <td className="pt-1 text-[11px] uppercase tracking-wide text-inksoft">
                    each basket
                  </td>
                  <td className="pt-1 text-right text-berry">r {commas(pile)}</td>
                </tr>
              </tfoot>
            </table>

            <div className="mt-3 text-center font-hand text-2xl text-ink">
              {commas(dividend)} ÷ {divisor} = {commas(dealtPer)}
              {pile > 0 && <span className="text-berry"> r {commas(pile)}</span>}
            </div>
          </div>

          {/* The live ledger shows the quotient she's built so far. */}
          <EquationPane value={dealtPer === 0 ? NaN : dealtPer} />
        </div>
      </div>

      {/* The dealing controls — type / tap a friendly chunk, then deal. */}
      {!solved && shareable && (
        <div className="mt-5">
          <div className="mb-2 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            How many apples into each basket this round?
          </div>

          {/* Friendly-chunk suggestion buttons (a scaffold — she can also type any number). */}
          {suggestions.length > 0 && (
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
              <span className="font-serif text-sm text-inksoft">Friendly chunks:</span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => suggest(s)}
                  className="glued rounded-full border-2 border-kraftd bg-glowsoft/50 px-4 py-1.5 font-hand text-lg text-ink transition active:translate-y-[2px]"
                >
                  {commas(s)} each
                </button>
              ))}
            </div>
          )}

          {/* The draft chunk + digit pad. */}
          <div className="mb-3 text-center">
            <span className="font-serif text-sm text-inksoft">Give each basket </span>
            <span className="mx-1 inline-block min-w-[64px] rounded-lg border-2 border-berry bg-paper px-3 py-1 font-hand text-2xl text-ink">
              {draft === '' ? '▯' : commas(Number(draft))}
            </span>
            <span className="font-serif text-sm text-inksoft"> apples</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => pushDigit(n)}
                className="glued h-[46px] w-[46px] rounded-xl border-2 border-kraftd bg-kraft/40 font-hand text-xl text-ink transition active:translate-y-[2px]"
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={backspaceDraft}
              aria-label="Undo last digit"
              className="glued h-[46px] w-[46px] rounded-xl border-2 border-kraftd bg-paper2 font-hand text-xl text-inksoft transition active:translate-y-[2px]"
            >
              ⌫
            </button>
          </div>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={dealChunk}
              className="glued rounded-full bg-good px-6 py-3 font-hand text-lg text-paper transition active:translate-y-[3px]"
            >
              🧺 Deal {draft ? `${commas(Number(draft))} into each basket` : 'a chunk'}
            </button>
            <p className="mt-2 text-xs text-inksoft/80">
              Type a number or tap a friendly chunk · Enter to deal
            </p>
          </div>
        </div>
      )}

      {/* The interpret-the-remainder beat — a real choice the app does NOT auto-resolve. */}
      {atRemainder && (
        <div className="animate-fade mt-6 rounded-2xl border-2 border-dashed border-plum/60 bg-plum/5 px-5 py-4 text-center">
          <p className="mx-auto max-w-xl font-serif text-lg leading-relaxed text-ink">
            Each basket holds <b>{commas(dealtPer)}</b> apples now — a fair share. But there
            {pile === 1 ? ' is ' : ' are '}
            <b className="text-berry">{commas(pile)}</b> apple{pile === 1 ? '' : 's'} left in the
            cart and <b>{divisor}</b> baskets — too few to give everyone another whole one.
          </p>
          <p className="mt-2 font-hand text-xl text-plum">What do you want to do with the leftover?</p>
          <div className="mt-3 flex flex-wrap items-stretch justify-center gap-2">
            {remainderOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => chooseRemainder(opt.label)}
                className="glued max-w-[200px] flex-1 rounded-xl border-2 border-kraftd bg-paper px-4 py-3 font-serif text-base text-ink transition hover:bg-glowsoft/40 active:translate-y-[2px]"
              >
                <div className="text-2xl">{opt.icon}</div>
                <div className="mt-1 leading-snug">{opt.label}</div>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs italic text-inksoft">
            There's no single right answer here — it's your call, the way a generous neighbor decides. 🌿
          </p>
        </div>
      )}

      {/* Feedback — warm and in-fiction, never a red-X. */}
      {feedback && !atRemainder && (
        <div className="mt-4 text-center">
          {solved && (
            <div className="lantern-glow animate-pop mb-3 inline-block rounded-md bg-[#7d5a3a] px-4 py-2 font-hand text-2xl text-glowsoft">
              {commas(quotient)} r {commas(remainder)}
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
        </div>
      )}

      {/* Once solved, name the kind plan she chose — generosity enacted, not preached. */}
      {solved && remainderChoice && (
        <p className="mt-3 text-center font-serif text-base italic text-plum">
          Your plan for the leftover: {remainderChoice}. No one was left short. 🧺
        </p>
      )}
    </div>
  )
}
