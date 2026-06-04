import { useScene } from '@/state/sceneStore'
import { useWisp } from '@/state/wispStore'
import { getProgress, resetAll } from '@/storage/store'
import { getPlayer, clearPlayer } from '@/sync/identity'
import { HillScene } from './HillScene'
import { useEffect } from 'react'

/**
 * TitleScene — the warm front door to Lanternhaven.
 *
 * A starlit hill with a glowing cottage and lantern-tower, the hand-lettered
 * title, a one-line invitation, a big "Begin" that drops Alana into Chapter 1,
 * and a small, low-key "parent view" door to the dashboard. No score, no timer,
 * just a cozy welcome.
 */
export function TitleScene() {
  const go = useScene((s) => s.go)
  const hideWisp = useWisp((s) => s.hide)
  const started = getProgress().started
  const player = getPlayer()

  function switchPlayer() {
    clearPlayer()
    if (typeof window !== 'undefined') window.location.reload()
  }

  // The title card is a quiet moment — tuck Wisp's bubble away here.
  useEffect(() => {
    hideWisp()
  }, [hideWisp])

  function startFresh() {
    if (
      typeof window !== 'undefined' &&
      window.confirm('Start a brand-new village? Your current village and progress will be cleared (this can’t be undone).')
    ) {
      resetAll()
      window.location.reload()
    }
  }

  return (
    <div className="text-center">
      <HillScene />

      <h1 className="font-hand text-6xl mt-3 mb-1 text-[#2d2417] [text-shadow:1px_2px_0_#fff]">
        Lanternhaven
      </h1>

      <p className="font-serif text-inksoft text-lg mb-3">
        A cozy village that welcomes travelers.
      </p>
      <p className="font-serif text-inksoft mx-auto mb-5 max-w-xl leading-relaxed">
        Reading, math, and building are the same thing here: you read to
        understand what someone needs, do the math that builds it, and watch your
        village light up.
      </p>

      {started ? (
        <>
          <button
            onClick={() => go('map')}
            className="font-serif text-lg cursor-pointer rounded-3xl border-none bg-good px-7 py-3 text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#2c6a44]"
          >
            Continue your village →
          </button>
          <div className="h-2" />
          <div>
            <button
              onClick={startFresh}
              className="font-serif cursor-pointer text-sm text-inksoft underline underline-offset-2 hover:text-berry"
            >
              start a new village
            </button>
          </div>
        </>
      ) : (
        <button
          onClick={() => go('chapter', { chapterId: 'ch1' })}
          className="font-serif text-lg cursor-pointer rounded-3xl border-none bg-good px-7 py-3 text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#2c6a44]"
        >
          Begin ✨
        </button>
      )}

      <div className="h-3" />

      <button
        onClick={() => go('dashboard')}
        className="font-serif cursor-pointer rounded-3xl border-none bg-paper2 px-4 py-2 text-sm text-ink shadow-[0_4px_0_#cdb98c] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#cdb98c]"
      >
        Peek at the parent view →
      </button>

      {player && (
        <p className="mt-4 font-serif text-xs text-inksoft">
          Playing as <b className="text-ink">{player.nickname}</b> ·{' '}
          <button onClick={switchPlayer} className="cursor-pointer underline hover:text-berry">
            switch player
          </button>
        </p>
      )}
    </div>
  )
}
