import { useScene } from '@/state/sceneStore'
import { useWorld } from '@/state/worldStore'
import { eventLog } from '@/storage/eventLog'
import { getProgress } from '@/storage/store'
import { gateProgress } from '@/engine/mastery'
import { weekDef } from '@/content/weeks'
import { WorldView } from '@/decorate/WorldView'

/**
 * VillageMapScene — the hub Alana returns to between story beats. It reads the
 * CURRENT week from progress and shows that region: her decorated world, the
 * week's cozy chores, a strand of lanterns that warm as each gate strand comes
 * "ready", and a doorway onward (the next story chapter, or the finale once the
 * region is ready). No score, no x/y, no timer.
 */
export function VillageMapScene() {
  const go = useScene((s) => s.go)
  const placements = useWorld((s) => s.placements)
  const items = useWorld((s) => s.items)
  const theme = useWorld((s) => s.theme)

  const progress = getProgress()
  const wk = weekDef(progress.currentWeek)
  const events = eventLog.all()
  const ready = gateProgress(events, wk.gate)
  const readyCount = wk.gate.filter((g) => ready[g.skill]).length
  const allReady = readyCount === wk.gate.length

  const seen = progress.seenChapters ?? []
  const nextStory = wk.storyChapters.find((id) => !seen.includes(id))

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-hand text-3xl text-[#3a2e1f]">{wk.title}</h2>
        <span className="font-serif text-sm text-inksoft italic">Week {wk.num} · {wk.season}</span>
      </div>
      <p className="font-serif text-inksoft mb-3">
        Your village on the hill. Tend a chore, read on, light the region.
      </p>

      {/* HER decorated world (read-only here; she builds it in the decorate zone) */}
      <WorldView placements={placements} items={items} theme={theme} height={250} />

      {/* the lantern-strand: warms up as gate strands come ready (never a score) */}
      <div className="my-3 text-center">
        <span className="text-2xl tracking-[3px]">
          {wk.gate.map((g) => (ready[g.skill] ? '🏮' : '·')).join('')}
        </span>
        <p className="font-serif text-sm text-inksoft">
          {allReady
            ? 'The whole region is glowing — it is ready.'
            : `${readyCount} of ${wk.gate.length} lights are warm. Each chore you tend lights one more.`}
        </p>
      </div>

      {/* cozy chore markers → practice modes for this week */}
      <h3 className="font-hand text-xl mt-4 mb-2 text-[#3a2e1f]">Chores to tend</h3>
      <div className="flex flex-wrap gap-3">
        {wk.practiceModes.map((m) => (
          <button
            key={m.key}
            onClick={() => go('practice', { mode: m.mode, title: m.title, skill: m.skill })}
            className="font-serif flex-1 min-w-[160px] cursor-pointer rounded-xl border-2 border-[#e0cda0] bg-[#fff8ea] px-4 py-3 text-left text-ink shadow-[1.5px_2px_0_rgba(0,0,0,.06)] transition hover:translate-x-0.5 hover:border-berry"
          >
            <span className="block text-lg">🏮 {m.title}</span>
            {ready[m.skill] && <span className="block text-sm text-good">warm and glowing</span>}
          </button>
        ))}
      </div>

      {/* the doorway onward — MASTERY opens the way: once the region's lanterns
          are all lit (gate met), the finale is always available. Reading the
          story is an optional side-path, never a blocker. */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {/* primary action: read on until ready, then the way onward */}
        {allReady ? (
          <button
            onClick={() => go('chapter', { chapterId: wk.finale })}
            className="font-serif cursor-pointer rounded-3xl border-none bg-good px-6 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#2c6a44]"
          >
            ✨ {wk.title} is ready — see what happens →
          </button>
        ) : nextStory ? (
          <button
            onClick={() => go('chapter', { chapterId: nextStory })}
            className="font-serif cursor-pointer rounded-3xl border-none bg-berry px-6 py-3 text-lg text-white shadow-[0_4px_0_#8e3d2c] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#8e3d2c]"
          >
            📖 Continue the story →
          </button>
        ) : (
          <span className="font-serif text-inksoft">
            Tend the chores until all the lanterns glow — then the way onward opens.
          </span>
        )}

        {/* optional "read on" when the region is already ready but there's more story */}
        {allReady && nextStory && (
          <button
            onClick={() => go('chapter', { chapterId: nextStory })}
            className="font-serif cursor-pointer rounded-3xl border-2 border-kraftd/60 bg-paper2 px-5 py-3 text-ink shadow-[0_4px_0_#cdb98c] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#cdb98c]"
          >
            📖 Read on
          </button>
        )}

        <button
          onClick={() => go('decorate')}
          className="font-serif cursor-pointer rounded-3xl border-2 border-kraftd/60 bg-paper2 px-5 py-3 text-ink shadow-[0_4px_0_#cdb98c] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#cdb98c]"
        >
          🎨 Decorate your hill
        </button>
      </div>
    </div>
  )
}
