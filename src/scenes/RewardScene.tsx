import { useEffect } from 'react'
import { useScene } from '@/state/sceneStore'
import { useWisp } from '@/state/wispStore'
import { HillScene } from './HillScene'

/**
 * RewardScene — the small, warm win at the end of a beat.
 *
 * Wisp praises STRATEGY and persistence (never speed or ability), the line that
 * was just earned is shown over the glowing hill, and two always-optional cozy
 * doors appear: a gentle "good place to stop" (never a timer, never a streak)
 * and an invitation card to give a grown-up a tour (skipping costs nothing).
 * Continue carries her wherever the caller asked (params.next), defaulting to
 * the village map.
 */
export function RewardScene() {
  const go = useScene((s) => s.go)
  const params = useScene((s) => s.params)
  const say = useWisp((s) => s.say)

  const line: string =
    params?.line ??
    'The village is a little more ready — because you stuck with it.'
  const next = params?.next ?? 'map'
  const nextParams = params?.nextParams

  useEffect(() => {
    say(
      'Look what you did. You put every digit in its right home — that’s the trick: strategy, not speed. 💛',
      'celebrate',
    )
  }, [say])

  return (
    <div>
      <HillScene />

      <h2 className="font-hand text-3xl mt-2 text-[#3a2e1f]">
        Lanternhaven came a little more ready 🌙
      </h2>
      <p className="font-serif text-lg leading-relaxed text-ink my-3">
        {line}
      </p>

      {/* optional cozy stop — never a timer, never a streak */}
      <div className="my-3 rounded-xl border-2 border-[#e6cf9c] bg-[#fff3df] p-4 font-serif">
        <b>🌙 A cozy place to stop.</b>{' '}
        <span className="text-inksoft">
          (Totally optional — there is no timer and no streak. Come back tomorrow;
          more travelers are on the road.)
        </span>
      </div>

      {/* optional invitation card — skipping costs nothing */}
      <div className="my-3 rounded-xl border-2 border-[#e6cf9c] bg-[#fff8ea] p-4 font-serif">
        <b>💌 An invitation (only if you’d like):</b>{' '}
        <span className="text-inksoft">
          Want to give someone a tour of your village? You’d get to explain
          what you built and why. Skipping it costs nothing.
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => go(next, nextParams)}
          className="font-serif cursor-pointer rounded-3xl border-none bg-good px-7 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#2c6a44]"
        >
          Continue →
        </button>
        <button
          onClick={() => go('dashboard')}
          className="font-serif cursor-pointer rounded-3xl border-none bg-paper2 px-5 py-3 text-ink shadow-[0_4px_0_#cdb98c] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#cdb98c]"
        >
          See the parent view →
        </button>
      </div>
    </div>
  )
}
