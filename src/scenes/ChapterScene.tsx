import { useEffect, useMemo, useState } from 'react'
import { useScene } from '@/state/sceneStore'
import { getChapter } from '@/content/week1/chapters'
import { StoryView } from '@/story/StoryView'
import { ComprehensionChoice } from '@/story/ComprehensionChoice'
import { ActivityHost } from '@/scenes/ActivityHost'

/**
 * ChapterScene — the spine of the core loop (READ → COMPREHEND → MAKE → PLACE
 * → reward). ONE component renders every chapter of every week: it loads the
 * chapter as data via `getChapter(id)` and walks `chapter.steps` with an
 * internal index, rendering the matching piece for each step.
 *
 * Steps that hand off to another scene (place → decorate, reward → reward) call
 * `go(...)` and stop the walk here; the loop resumes when that scene returns
 * the learner to the map. Steps that resolve in place (story, predict,
 * comprehend, make) advance the local index when done.
 */
export function ChapterScene() {
  const { params, sessionId, go } = useScene()
  const chapterId: string = params?.chapterId ?? 'ch1'
  const chapter = useMemo(() => getChapter(chapterId), [chapterId])

  // Where we are in this chapter's step list.
  const [index, setIndex] = useState(0)

  // If the chapter id changes under us (navigating chapter→chapter), restart.
  useEffect(() => {
    setIndex(0)
  }, [chapterId])

  /** Advance to the next step, or end the chapter when we run off the list. */
  function advance() {
    const nextIndex = index + 1
    if (nextIndex >= chapter.steps.length) {
      endChapter()
      return
    }
    setIndex(nextIndex)
  }

  /** End of chapter: ch3 leads to the finale; ch1/ch2 return to the map. */
  function endChapter() {
    if (chapterId === 'ch3') {
      go('finale')
    } else {
      go('map')
    }
  }

  const step = chapter.steps[index]
  if (!step) {
    // Defensive: an empty chapter still resolves gracefully.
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
          <ComprehensionChoice
            step={step}
            sessionId={sessionId}
            onDone={() => advance()}
          />
        </div>
      )

    case 'make':
      return (
        <div className="animate-fade">
          <ChapterHeading title={chapter.title} season={chapter.season} />
          {step.intro && (
            <p className="font-serif text-lg text-ink leading-relaxed my-3 px-1">{step.intro}</p>
          )}
          <ActivityHost
            spec={step.build}
            sessionId={sessionId}
            weekId={chapter.weekId}
            onComplete={() => advance()}
          />
        </div>
      )

    case 'place':
      // The sacred, never-graded zone lives in its own scene. Hand off the
      // freshly-built cottage number; the decorate scene returns to the map.
      go('decorate', { cottageNumber: step.cottageNumber })
      return null

    case 'reward':
      // A small cozy win, then back to the map (or, after ch3, the finale).
      go('reward', { line: step.line, next: 'map' })
      return null

    default:
      // Exhaustive over ChapterStep; unreachable in practice.
      endChapter()
      return null
  }
}

/** A small hand-lettered chapter header, reused above every in-place step. */
function ChapterHeading({ title, season }: { title: string; season?: string }) {
  return (
    <div className="mb-2">
      <h2 className="font-hand text-3xl text-ink">{title}</h2>
      {season && <p className="font-serif text-sm text-inksoft italic">{season}</p>}
    </div>
  )
}
