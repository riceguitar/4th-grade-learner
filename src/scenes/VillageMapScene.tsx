import { useScene } from '@/state/sceneStore'
import { useWorld } from '@/state/worldStore'
import { eventLog } from '@/storage/eventLog'
import { getProgress } from '@/storage/store'
import { gateProgress, WEEK1_GATE } from '@/engine/mastery'
import { WEEK1 } from '@/content/week1/week1'
import { HillScene, Cottage } from './HillScene'

/**
 * VillageMapScene — the hub Alana returns to between story beats.
 *
 * It shows HER hill (the cottages she has placed, from useWorld), a row of cozy
 * "chore" markers that drop her into a practice mode, a strand of lantern-lights
 * that warm up as each Week-1 skill comes "ready" (derived from the event log via
 * gateProgress), and a doorway onward to the next chapter / the finale. No score,
 * no x/y, no timer — just a village quietly coming to life.
 */
export function VillageMapScene() {
  const go = useScene((s) => s.go)
  const placements = useWorld((s) => s.placements)

  // Which strands are "ready" — read fresh from the immutable log each render.
  const ready = gateProgress(eventLog.all())
  const readyCount = WEEK1_GATE.filter((g) => ready[g.skill]).length
  const allReady = readyCount === WEEK1_GATE.length

  const progress = getProgress()

  return (
    <div>
      <h2 className="font-hand text-3xl text-[#3a2e1f]">Lantern Square</h2>
      <p className="font-serif text-inksoft mb-3">
        Your village on the hill. Tend a chore, place a cottage, light the
        square.
      </p>

      {/* HER hill — the cottages she has built and placed */}
      <HillScene>
        {placements.map((p) => (
          <Cottage
            key={p.cottageId}
            lit
            doorColor={p.doorColor}
            label={p.number}
            style={{ left: clamp(p.x, 20, 820), top: clamp(p.y, 30, 150) }}
          />
        ))}
      </HillScene>

      {/* the lantern-strand: warms up as strands come ready (never a score) */}
      <div className="my-3 text-center">
        <span className="text-2xl tracking-[3px]">
          {WEEK1_GATE.map((g) => (ready[g.skill] ? '🏮' : '·')).join('')}
        </span>
        <p className="font-serif text-sm text-inksoft">
          {allReady
            ? 'The whole square is glowing — the village is ready.'
            : `${readyCount} of the square's lights are warm. Each chore you tend lights one more.`}
        </p>
      </div>

      {/* cozy chore markers → practice modes */}
      <h3 className="font-hand text-xl mt-4 mb-2 text-[#3a2e1f]">
        Chores to tend
      </h3>
      <div className="flex flex-wrap gap-3">
        {WEEK1.practiceModes.map((m) => (
          <button
            key={m.key}
            onClick={() =>
              go('practice', { mode: m.mode, title: m.title, skill: m.skill })
            }
            className="font-serif flex-1 min-w-[160px] cursor-pointer rounded-xl border-2 border-[#e0cda0] bg-[#fff8ea] px-4 py-3 text-left text-ink shadow-[1.5px_2px_0_rgba(0,0,0,.06)] transition hover:translate-x-0.5 hover:border-berry"
          >
            <span className="block text-lg">🏮 {m.title}</span>
            {ready[m.skill] && (
              <span className="block text-sm text-good">warm and glowing</span>
            )}
          </button>
        ))}
      </div>

      {/* the doorway onward */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {allReady && !progress.week1Complete ? (
          <button
            onClick={() => go('chapter', { chapterId: 'ch3' })}
            className="font-serif cursor-pointer rounded-3xl border-none bg-good px-6 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#2c6a44]"
          >
            The first travelers are arriving →
          </button>
        ) : (
          <button
            onClick={() => go('chapter', { chapterId: 'ch2' })}
            className="font-serif cursor-pointer rounded-3xl border-none bg-berry px-6 py-3 text-lg text-white shadow-[0_4px_0_#8e3d2c] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#8e3d2c]"
          >
            Help paint the cottage numbers →
          </button>
        )}

        <button
          onClick={() => go('decorate', { cottageNumber: 407 })}
          className="font-serif cursor-pointer rounded-3xl border-none bg-paper2 px-5 py-3 text-ink shadow-[0_4px_0_#cdb98c] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#cdb98c]"
        >
          🎨 Decorate your hill
        </button>
      </div>
    </div>
  )
}

/** Keep a placed cottage comfortably inside the hill panel. */
function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(v, hi))
}
