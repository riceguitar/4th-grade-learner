import { useScene } from '@/state/sceneStore'
import { useWorld } from '@/state/worldStore'
import { eventLog } from '@/storage/eventLog'
import { getProgress } from '@/storage/store'
import { gateProgress } from '@/engine/mastery'
import { weekDef, MAX_WEEK } from '@/content/weeks'
import { WorldView } from '@/decorate/WorldView'

/**
 * VillageMapScene — the hub. It shows ONE region (a week). By default that's her
 * current/furthest week, but the Regions switcher lets her hop back into any week
 * she's reached to replay chores or re-read the story — without changing her
 * progression. The doorway adapts: the current region can advance to its finale;
 * a completed region just offers a re-read and a way back to "now".
 */
export function VillageMapScene() {
  const go = useScene((s) => s.go)
  const viewedWeek = useScene((s) => s.viewedWeek)
  const setViewedWeek = useScene((s) => s.setViewedWeek)
  const placements = useWorld((s) => s.placements)
  const items = useWorld((s) => s.items)
  const theme = useWorld((s) => s.theme)

  const progress = getProgress()
  const cur = progress.currentWeek
  const week = viewedWeek || cur // 0 = follow current
  const isCurrent = week === cur
  const isPast = week < cur

  const wk = weekDef(week)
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
        <span className="font-serif text-sm text-inksoft italic">
          Week {wk.num} · {wk.season}
          {isPast && ' · revisiting'}
        </span>
      </div>

      {/* REGIONS switcher — hop to any week she's reached */}
      <div className="mt-2 mb-3 flex flex-wrap gap-2">
        {Array.from({ length: MAX_WEEK }, (_, i) => i + 1).map((n) => {
          const def = weekDef(n)
          const reached = n <= cur
          const active = n === week
          return (
            <button
              key={n}
              disabled={!reached}
              onClick={() => setViewedWeek(n === cur ? 0 : n)}
              className={[
                'rounded-xl border-2 px-3 py-1.5 text-left font-serif text-sm transition',
                !reached
                  ? 'cursor-default border-kraftd/30 bg-paper2/40 opacity-50'
                  : active
                    ? 'border-berry bg-glow/40 text-ink'
                    : 'border-kraftd/50 bg-paper2/70 text-inksoft hover:bg-glow/20',
              ].join(' ')}
            >
              <span className="block text-[11px] uppercase tracking-wide">
                Week {n}
                {n < cur ? ' ✓' : n > cur ? ' · soon' : ' · here'}
              </span>
              <span className="block leading-tight">{def.title}</span>
            </button>
          )
        })}
      </div>

      <WorldView placements={placements} items={items} theme={theme} height={250} />

      {/* the lantern-strand */}
      <div className="my-3 text-center">
        <span className="text-2xl tracking-[3px]">{wk.gate.map((g) => (ready[g.skill] ? '🏮' : '·')).join('')}</span>
        <p className="font-serif text-sm text-inksoft">
          {allReady
            ? 'The whole region is glowing — it is ready.'
            : `${readyCount} of ${wk.gate.length} lights are warm. Each chore you tend lights one more.`}
        </p>
      </div>

      {/* chores for this region (always replayable) */}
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

      {/* the doorway */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {isPast ? (
          <>
            <span className="font-serif font-semibold text-good">✓ This region is complete.</span>
            <button
              onClick={() => go('chapter', { chapterId: wk.storyChapters[0] })}
              className="font-serif cursor-pointer rounded-3xl border-2 border-kraftd/60 bg-paper2 px-5 py-3 text-ink shadow-[0_4px_0_#cdb98c] transition active:translate-y-0.5"
            >
              📖 Re-read the story
            </button>
            <button
              onClick={() => setViewedWeek(0)}
              className="font-serif cursor-pointer rounded-3xl border-none bg-good px-6 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition active:translate-y-0.5"
            >
              Back to {weekDef(cur).title} →
            </button>
          </>
        ) : allReady ? (
          <button
            onClick={() => go('chapter', { chapterId: wk.finale })}
            className="font-serif cursor-pointer rounded-3xl border-none bg-good px-6 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition active:translate-y-0.5"
          >
            ✨ {wk.title} is ready — see what happens →
          </button>
        ) : nextStory ? (
          <button
            onClick={() => go('chapter', { chapterId: nextStory })}
            className="font-serif cursor-pointer rounded-3xl border-none bg-berry px-6 py-3 text-lg text-white shadow-[0_4px_0_#8e3d2c] transition active:translate-y-0.5"
          >
            📖 Continue the story →
          </button>
        ) : (
          <span className="font-serif text-inksoft">Tend the chores until all the lanterns glow — then the way onward opens.</span>
        )}

        {isCurrent && allReady && nextStory && (
          <button
            onClick={() => go('chapter', { chapterId: nextStory })}
            className="font-serif cursor-pointer rounded-3xl border-2 border-kraftd/60 bg-paper2 px-5 py-3 text-ink shadow-[0_4px_0_#cdb98c] transition active:translate-y-0.5"
          >
            📖 Read on
          </button>
        )}

        <button
          onClick={() => go('decorate')}
          className="font-serif cursor-pointer rounded-3xl border-2 border-kraftd/60 bg-paper2 px-5 py-3 text-ink shadow-[0_4px_0_#cdb98c] transition active:translate-y-0.5"
        >
          🎨 Decorate your hill
        </button>
      </div>
    </div>
  )
}
