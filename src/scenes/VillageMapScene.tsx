import { useEffect, useState } from 'react'
import { useScene } from '@/state/sceneStore'
import { useWorld } from '@/state/worldStore'
import { eventLog } from '@/storage/eventLog'
import { getProgress } from '@/storage/store'
import { gateProgress } from '@/engine/mastery'
import { weekDef, MAX_WEEK } from '@/content/weeks'
import { WorldView } from '@/decorate/WorldView'
import { isUnlocked } from '@/rewards/rewards'
import { useVillageSong } from '@/audio/villageSong'

/** Let the village scene use about half the window (the rest scrolls), so the
 * hub feels like a place, not a thumbnail. */
function useSceneHeight(): number {
  const [h, setH] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 800))
  useEffect(() => {
    if (typeof window === 'undefined') return
    const on = () => setH(window.innerHeight)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return Math.max(300, Math.min(640, Math.round(h * 0.5)))
}

/**
 * VillageMapScene — the hub. It shows ONE region (a week). Nothing is locked:
 * the Regions switcher hops to ANY week, and the story + finale of whatever
 * region she's looking at are always openable. This is a supplementary practice
 * world, so she's free to skip ahead, jump back, or replay anything she likes.
 * The lantern-strand still shows how warm a region is, but it's encouragement,
 * never a gate.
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
  const wk = weekDef(week)

  const events = eventLog.all()
  const ready = gateProgress(events, wk.gate)
  const readyCount = wk.gate.filter((g) => ready[g.skill]).length
  const allReady = readyCount === wk.gate.length

  const seen = progress.seenChapters ?? []
  const nextStory = wk.storyChapters.find((id) => !seen.includes(id))
  const storyToRead = nextStory ?? wk.storyChapters[0] // there's always a story to open

  // Earned rewards: the village screen comes alive as she finishes regions.
  const sceneHeight = useSceneHeight()
  useVillageSong(isUnlocked('song', seen))

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-hand text-3xl text-[#3a2e1f]">{wk.title}</h2>
        <span className="font-serif text-sm text-inksoft italic">
          Week {wk.num} · {wk.season}
        </span>
      </div>

      {/* REGIONS switcher — hop to ANY week, anytime (no locks) */}
      <div className="mt-2 mb-3 flex flex-wrap gap-2">
        {Array.from({ length: MAX_WEEK }, (_, i) => i + 1).map((n) => {
          const def = weekDef(n)
          const active = n === week
          const done = seen.includes(def.finale)
          return (
            <button
              key={n}
              onClick={() => setViewedWeek(n === cur ? 0 : n)}
              className={[
                'rounded-xl border-2 px-3 py-1.5 text-left font-serif text-sm transition cursor-pointer',
                active
                  ? 'border-berry bg-glow/40 text-ink'
                  : 'border-kraftd/50 bg-paper2/70 text-inksoft hover:bg-glow/20',
              ].join(' ')}
            >
              <span className="block text-[11px] uppercase tracking-wide">
                Week {n}
                {done ? ' ✓' : n === cur ? ' · here' : ''}
              </span>
              <span className="block leading-tight">{def.title}</span>
            </button>
          )
        })}
      </div>

      <WorldView
        placements={placements}
        items={items}
        theme={theme}
        height={sceneHeight}
        showAirplane={isUnlocked('airplane', seen)}
        showGorilla={isUnlocked('gorilla', seen)}
      />

      {/* the lantern-strand — warmth, never a gate */}
      <div className="my-3 text-center">
        <span className="text-2xl tracking-[3px]">{wk.gate.map((g) => (ready[g.skill] ? '🏮' : '·')).join('')}</span>
        <p className="font-serif text-sm text-inksoft">
          {allReady
            ? 'Every lantern in this region is glowing.'
            : `${readyCount} of ${wk.gate.length} lanterns lit — each chore you tend lights one more.`}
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

      {/* the doorway — story + finale always open; jump back; decorate */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          onClick={() => go('chapter', { chapterId: storyToRead })}
          className="font-serif cursor-pointer rounded-3xl border-none bg-berry px-6 py-3 text-lg text-white shadow-[0_4px_0_#8e3d2c] transition active:translate-y-0.5"
        >
          📖 {nextStory ? 'Read the story' : 'Re-read the story'} →
        </button>

        <button
          onClick={() => go('chapter', { chapterId: wk.finale })}
          className="font-serif cursor-pointer rounded-3xl border-none bg-good px-6 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition active:translate-y-0.5"
        >
          ✨ See how {wk.title} ends →
        </button>

        {week !== cur && (
          <button
            onClick={() => setViewedWeek(0)}
            className="font-serif cursor-pointer rounded-3xl border-2 border-kraftd/60 bg-paper2 px-5 py-3 text-ink shadow-[0_4px_0_#cdb98c] transition active:translate-y-0.5"
          >
            Back to {weekDef(cur).title} →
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
