import { useEffect } from 'react'
import { useScene } from '@/state/sceneStore'
import { useWisp } from '@/state/wispStore'
import { useWorld } from '@/state/worldStore'
import { track } from '@/storage/eventLog'
import { getProgress, setProgress } from '@/storage/store'
import { weekDef, MAX_WEEK } from '@/content/weeks'
import { rewardFor } from '@/rewards/rewards'
import { WorldView } from '@/decorate/WorldView'

/**
 * FinaleScene — the warm beat after a region's finale CHAPTER (which carries the
 * week's own story). A moment to look at the glowing world she readied, then
 * travel on to the next region (advancing the current week), or — at the end —
 * a gentle "more is on the road."
 *
 * The week advance happens on her click, never automatically, so it can't double.
 */
export function FinaleScene() {
  const go = useScene((s) => s.go)
  const params = useScene((s) => s.params)
  const setViewedWeek = useScene((s) => s.setViewedWeek)
  const sessionId = useScene((s) => s.sessionId)
  const say = useWisp((s) => s.say)
  const placements = useWorld((s) => s.placements)
  const items = useWorld((s) => s.items)
  const theme = useWorld((s) => s.theme)

  const progress = getProgress()
  // The finale celebrates the week she just finished — which may be any week she
  // jumped to, not necessarily her furthest. Params carry it; fall back to current.
  const wk = weekDef((params?.week as number) ?? progress.currentWeek)
  const hasNext = wk.num < MAX_WEEK
  const nextWk = hasNext ? weekDef(wk.num + 1) : null
  const reward = rewardFor(wk.num)

  useEffect(() => {
    track({
      sessionId, scene: 'finale', weekId: wk.id, kind: 'build_complete',
      attemptNo: 1, hintUsed: false, usedManip: false, response: `${wk.id}_finale`,
    })
    say('Look what you readied — a whole region, glowing. You did that. 💛', 'celebrate')
  }, [say, sessionId, wk.id])

  function travelOn() {
    // Furthest-progress only ever moves forward (she may have jumped around).
    setProgress({
      currentWeek: Math.max(progress.currentWeek, wk.num + 1),
      week1Complete: progress.week1Complete || wk.num === 1,
    })
    // Show the next region she just unlocked the road to.
    setViewedWeek(wk.num + 1)
    go('map')
  }

  return (
    <div className="text-center">
      <h2 className="font-hand text-4xl text-[#3a2e1f]">🌙 {wk.title} is ready</h2>
      <p className="font-serif text-inksoft mb-2">Week {wk.num} complete</p>

      <WorldView placements={placements} items={items} theme={theme} height={240} />

      <p className="font-serif text-lg text-ink my-4 max-w-3xl mx-auto leading-relaxed">
        The lanterns are lit, the work of your hands stands strong, and the village is a little more
        whole — because you stayed with the tricky parts and built them true.
      </p>

      {reward && (
        <div className="mx-auto my-5 max-w-xl animate-pop rounded-2xl border-2 border-good/50 bg-good/10 px-5 py-4">
          <p className="font-hand text-2xl text-good">New reward unlocked — {reward.label}!</p>
          <p className="font-serif text-ink mt-1">{reward.blurb}</p>
        </div>
      )}

      {hasNext ? (
        <button
          onClick={travelOn}
          className="font-serif cursor-pointer rounded-3xl border-none bg-good px-7 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#2c6a44]"
        >
          Travel on to {nextWk!.title} →
        </button>
      ) : (
        <>
          <p className="font-hand text-2xl text-good my-3">You've readied the whole village — for now. ✨</p>
          <p className="font-serif text-inksoft mb-4">More regions are on the road. Tend your village any time.</p>
          <button
            onClick={() => go('map')}
            className="font-serif cursor-pointer rounded-3xl border-none bg-good px-7 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5"
          >
            Back to your village →
          </button>
        </>
      )}
    </div>
  )
}
