import { useEffect, useId, useRef, useState } from 'react'
import { track } from '@/storage/eventLog'

/**
 * A dotted, tappable word with a kid-friendly in-context gloss tooltip — the
 * "never blocked by a hard word" guarantee (spec §6).
 *
 * Tapping (or hovering) reveals the gloss. The very first time a word is opened
 * we log it as a *positive* monitoring move — a good reader clarifying — never a
 * deduction. (`reading_clarify` / `reading_vocab`.)
 *
 * Visually it ports the prototype's `.vocab` span: a berry dotted underline with
 * a help cursor.
 */
export function VocabGloss({ word, gloss }: { word: string; gloss: string }) {
  const [open, setOpen] = useState(false)
  const loggedRef = useRef(false)
  const tooltipId = useId()
  const wrapRef = useRef<HTMLSpanElement | null>(null)

  function logClarifyOnce() {
    if (loggedRef.current) return
    loggedRef.current = true
    track({
      kind: 'reading_clarify',
      skill: 'reading_vocab',
      sessionId: '',
      scene: 'story',
      weekId: 'week1',
      response: word,
      correct: true, // clarifying is always a good move — never a miss
      attemptNo: 1,
      hintUsed: false,
      usedManip: false,
    })
  }

  function reveal() {
    logClarifyOnce()
    setOpen(true)
  }

  // Tap-anywhere-else dismisses the tooltip (so it isn't sticky on touch).
  useEffect(() => {
    if (!open) return
    function onDocClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [open])

  return (
    <span ref={wrapRef} className="relative inline-block">
      <button
        type="button"
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : reveal())}
        onMouseEnter={reveal}
        onMouseLeave={() => setOpen(false)}
        onFocus={reveal}
        onBlur={() => setOpen(false)}
        className="cursor-help border-b-2 border-dotted border-berry bg-transparent p-0 font-serif text-inherit leading-tight"
      >
        {word}
      </button>
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="animate-fade absolute bottom-[calc(100%+8px)] left-1/2 z-20 w-max max-w-[240px] -translate-x-1/2 rounded-xl border-2 border-[#e6cf9c] bg-white px-3 py-2 text-center font-sans text-[14px] leading-snug text-inksoft glued"
        >
          <b className="text-berry">{word}</b>
          {' — '}
          {gloss}
        </span>
      )}
    </span>
  )
}
