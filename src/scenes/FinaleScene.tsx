import { useEffect } from 'react'
import { useScene } from '@/state/sceneStore'
import { useWisp } from '@/state/wispStore'
import { setProgress } from '@/storage/store'
import { track } from '@/storage/eventLog'
import { HillScene } from './HillScene'

/**
 * FinaleScene — "The First Travelers Arrive" (spec §12 Week-1 capstone).
 *
 * The square is glowing, every door is numbered, and the season's first
 * travelers find their way home — because Alana read carefully and built true.
 * A quiet gratitude beat (hospitality enacted, never preached). Reaching here
 * flips week1Complete in progress, then she heads back to her village to keep
 * tending it whenever she likes.
 */
export function FinaleScene() {
  const go = useScene((s) => s.go)
  const sessionId = useScene((s) => s.sessionId)
  const say = useWisp((s) => s.say)

  // Mark Week 1 complete once we arrive at the finale (idempotent), and log it.
  useEffect(() => {
    setProgress({ week1Complete: true })
    track({
      sessionId,
      scene: 'finale',
      weekId: 'week1',
      kind: 'build_complete',
      attemptNo: 1,
      hintUsed: false,
      usedManip: false,
      response: 'week1_finale',
    })
    say(
      'The whole square is glowing — and it’s because you stuck with it. Welcome home, Keeper of the Register. 🌟',
      'celebrate',
    )
  }, [say, sessionId])

  return (
    <div>
      <HillScene />

      <h2 className="font-hand text-3xl mt-2 text-[#3a2e1f]">
        The First Travelers Arrive 🌙
      </h2>

      <p className="font-serif text-lg leading-relaxed text-ink my-3">
        Down the old road they come, tired and hopeful in the dusk. And there is
        Lanternhaven — every cottage numbered, every door glowing, no one left
        knocking at the wrong home. They find their way, because you read each
        deed carefully and put every digit in its place.
      </p>

      <p className="font-serif text-lg leading-relaxed text-ink my-3">
        <span className="italic font-semibold text-berry">Tova:</span>{' '}
        “You made strangers feel they belonged here. That is the whole reason
        Lanternhaven exists. Thank you, Keeper of the Register.”
      </p>

      <div className="my-4 rounded-xl border-2 border-[#e6cf9c] bg-[#fff3df] p-4 font-serif text-inksoft">
        A traveler lights a small lantern at your door in thanks, and the hill
        glows a little warmer. Nothing was rushed. Nothing was scored. You simply
        made a place ready for someone to arrive.
      </div>

      <div className="mt-5 text-center">
        <button
          onClick={() => go('map')}
          className="font-serif cursor-pointer rounded-3xl border-none bg-good px-7 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#2c6a44]"
        >
          Back to your village →
        </button>
      </div>
    </div>
  )
}
