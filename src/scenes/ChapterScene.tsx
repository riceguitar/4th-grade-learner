import { useEffect, useMemo, useState } from 'react'
import { useScene } from '@/state/sceneStore'
import { getChapter } from '@/content/chapters'
import { weekForFinale } from '@/content/weeks'
import { getProgress, setProgress } from '@/storage/store'
import { StoryView } from '@/story/StoryView'
import { ComprehensionChoice } from '@/story/ComprehensionChoice'
import { ActivityHost } from '@/scenes/ActivityHost'

/**
 * ChapterScene — the spine of the core loop (READ → COMPREHEND → MAKE → PLACE
 * → reward). ONE component renders every chapter of every WEEK: it loads the
 * chapter as data via `getChapter(id)` and walks `chapter.steps` with an
 * internal index, rendering the matching piece for each step.
 *
 * Whenever she leaves a chapter (to decorate, to a reward, or off the end), the
 * chapter is marked "seen" so the map knows to offer the next one. A chapter that
 * is its week's finale routes to the finale scene; otherwise back to the map.
 */
export function ChapterScene() {
  const { params, sessionId, go } = useScene()
  const chapterId: string = params?.chapterId ?? 'ch1'
  const chapter = useMemo(() => getChapter(chapterId), [chapterId])

  const [index, setIndex] = useState(0)
  useEffect(() => {
    setIndex(0)
  }, [chapterId])

  /** Record this chapter as finished (idempotent) — drives the map's "next". */
  function markSeen() {
    const seen = getProgress().seenChapters ?? []
    if (!seen.includes(chapterId)) setProgress({ seenChapters: [...seen, chapterId] })
  }

  function advance() {
    const nextIndex = index + 1
    if (nextIndex >= chapter.steps.length) {
      endChapter()
      return
    }
    setIndex(nextIndex)
  }

  /** End of chapter: any week's finale leads to that week's finale scene; else
   * back to the map. Works no matter which week she jumped to. */
  function endChapter() {
    markSeen()
    const finaleWeek = weekForFinale(chapterId)
    if (finaleWeek != null) go('finale', { week: finaleWeek })
    else go('map')
  }

  const step = chapter.steps[index]
  if (!step) {
    endChapter()
    return null
  }

  switch (step.type) {
    case 'story':
      return (
        <div className="animate-fade">
          <ChapterHeading title={chapter.title} season={chapter.season} />
          <StoryView panels={step.panels} onDone={advance} />
        </div>
      )

    case 'predict':
    case 'comprehend':
      return (
        <div className="animate-fade">
          <ChapterHeading title={chapter.title} season={chapter.season} />
          <ComprehensionChoice step={step} sessionId={sessionId} onDone={() => advance()} />
        </div>
      )

    case 'make':
      return (
        <div className="animate-fade">
          <ChapterHeading title={chapter.title} season={chapter.season} />
          {step.intro && (
            <p className="font-serif text-lg text-ink leading-relaxed my-3 px-1">{step.intro}</p>
          )}
          <ActivityHost spec={step.build} sessionId={sessionId} weekId={chapter.weekId} onComplete={() => advance()} />
        </div>
      )

    case 'place':
      // The sacred, never-graded zone lives in its own scene. This chapter is
      // done once she's built her thing; hand off the freshly-built cottage.
      markSeen()
      go('decorate', { newCottage: step.cottageNumber })
      return null

    case 'reward':
      markSeen()
      go('reward', { line: step.line, next: 'map' })
      return null

    default:
      endChapter()
      return null
  }
}

function ChapterHeading({ title, season }: { title: string; season?: string }) {
  return (
    <div className="mb-2">
      <h2 className="font-hand text-3xl text-ink">{title}</h2>
      {season && <p className="font-serif text-sm text-inksoft italic">{season}</p>}
    </div>
  )
}
