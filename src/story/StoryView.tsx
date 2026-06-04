import { Fragment, useEffect, useRef } from 'react'
import type { StoryPanel } from '@/shared/types'
import { getSettings } from '@/storage/store'
import { NarrationButton } from './NarrationButton'
import { VocabGloss } from './VocabGloss'

/**
 * StoryView — the READ beat (spec §2/§6).
 *
 * Renders each panel's optional speaker + body text, auto-narrates the panel on
 * arrival (warm voice front-loads motivation/tone), makes any `panel.vocab`
 * words tappable for an in-context gloss (the "never blocked by a hard word"
 * guarantee), and offers a single "Continue →" that calls `onDone`.
 *
 * Auto-narration honors settings exactly like NarrationButton (off / muted /
 * rate) and never fights the manual control — both speak through the same
 * `speechSynthesis`.
 */
export function StoryView({
  panels,
  onDone,
}: {
  panels: StoryPanel[]
  onDone: () => void
}) {
  const narratedRef = useRef(false)

  // Auto-narrate the whole reading on arrival, once. (Replays are one tap via
  // each panel's NarrationButton.) Cancels cleanly if we leave the scene.
  useEffect(() => {
    const settings = getSettings()
    const supported =
      typeof window !== 'undefined' && 'speechSynthesis' in window
    if (
      narratedRef.current ||
      !supported ||
      !settings.narrationOn ||
      settings.muted
    ) {
      return
    }
    narratedRef.current = true
    const synth = window.speechSynthesis
    synth.cancel()
    for (const panel of panels) {
      const line = panel.speaker
        ? `${panel.speaker}: ${panel.text}`
        : panel.text
      if (!line.trim()) continue
      const utter = new SpeechSynthesisUtterance(line)
      utter.rate = settings.ttsRate
      synth.speak(utter)
    }
    return () => synth.cancel()
  }, [panels])

  return (
    <div className="animate-fade">
      <div className="mb-2 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#e6cf9c] bg-[#fff7e6] px-3 py-1 text-[13px] text-inksoft font-sans">
          🔊 Read aloud — you&apos;re never blocked by a hard word
        </span>
      </div>

      {panels.map((panel, i) => (
        <p
          key={i}
          className="my-3.5 px-0.5 font-serif text-[20px] leading-relaxed text-ink"
        >
          {panel.speaker && (
            <span className="font-semibold italic text-berry">
              {panel.speaker}:{' '}
            </span>
          )}
          {renderWithVocab(panel.text, panel.vocab)}{' '}
          <span className="inline-block align-middle">
            <NarrationButton
              text={
                panel.speaker
                  ? `${panel.speaker}: ${panel.text}`
                  : panel.text
              }
            />
          </span>
        </p>
      ))}

      <div className="mt-3 flex">
        <button
          type="button"
          onClick={onDone}
          className="mt-1.5 cursor-pointer rounded-[24px] border-none bg-berry px-6 py-3 font-serif text-[18px] text-white shadow-[0_4px_0_#8e3d2c] transition active:translate-y-[3px] active:shadow-[0_1px_0_#8e3d2c]"
        >
          Continue →
        </button>
      </div>
    </div>
  )
}

/**
 * Split `text` so any word/phrase that appears as a key in `vocab` is rendered
 * as a tappable VocabGloss; everything else stays plain. Longest keys first so
 * multi-word phrases ("morning sky") win over their parts.
 */
function renderWithVocab(
  text: string,
  vocab?: Record<string, string>,
): React.ReactNode {
  const keys = vocab ? Object.keys(vocab) : []
  if (keys.length === 0) return text

  const ordered = [...keys].sort((a, b) => b.length - a.length)
  const escaped = ordered.map(escapeRegExp)
  const re = new RegExp(`(${escaped.join('|')})`, 'gi')

  const parts = text.split(re)
  return parts.map((part, i) => {
    // Find a case-insensitive matching vocab key for this chunk.
    const key = keys.find((k) => k.toLowerCase() === part.toLowerCase())
    if (key && vocab) {
      return <VocabGloss key={i} word={part} gloss={vocab[key]} />
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
