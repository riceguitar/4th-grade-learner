import { useEffect, useRef, useState } from 'react'
import { getSettings } from '@/storage/store'

/**
 * Offline text-to-speech via the Web Speech API (`speechSynthesis`).
 *
 * Warm narration is the default presentation (spec §6/§9) — it front-loads the
 * prosody Alana's comprehension is shaky on, and it means she is never blocked
 * by a hard word. This is the MVP stand-in for human VO.
 *
 * It honors the learner's settings on every press:
 *  - `narrationOn` false → the control is hidden entirely (she's reading herself).
 *  - `muted` true        → tapping does nothing audible (still a no-op, no error).
 *  - `ttsRate`           → the gentle "cozier pace" dial.
 *
 * There is no autoplay here — StoryView decides when to auto-narrate by calling
 * the same API; this button is the always-one-tap "read it to me / replay this
 * sentence" affordance.
 */
export function NarrationButton({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false)
  // Re-read settings fresh on each render so a settings change takes effect.
  const settings = getSettings()
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null)

  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window

  // Stop any in-flight speech if this button unmounts (scene change, etc.).
  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel()
    }
  }, [supported])

  // If narration is turned off in settings, the control simply isn't here.
  if (!settings.narrationOn || !supported) return null

  function speak() {
    const synth = window.speechSynthesis
    // A second tap while speaking is a gentle "stop" — never a hard error.
    if (synth.speaking) {
      synth.cancel()
      setSpeaking(false)
      return
    }
    if (settings.muted || !text.trim()) return

    const utter = new SpeechSynthesisUtterance(text)
    utter.rate = settings.ttsRate
    utter.pitch = 1.0
    utter.volume = 1.0
    utter.onend = () => setSpeaking(false)
    utter.onerror = () => setSpeaking(false)
    utterRef.current = utter
    setSpeaking(true)
    synth.cancel() // clear any queued leftovers first
    synth.speak(utter)
  }

  return (
    <button
      type="button"
      onClick={speak}
      aria-label={speaking ? 'Stop reading aloud' : 'Read this aloud'}
      title={speaking ? 'Stop' : 'Read aloud'}
      className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#e6cf9c] bg-[#fff7e6] px-3 py-1 text-[13px] text-inksoft font-sans transition hover:bg-glowsoft/40 active:translate-y-px"
    >
      <span aria-hidden="true">{speaking ? '⏸' : '🔊'}</span>
      <span>{speaking ? 'Stop' : 'Read aloud'}</span>
    </button>
  )
}
