import { create } from 'zustand'

/**
 * Wisp's emotional register. Note the tone contract: every mood is warm.
 * There is no "disappointed" or "wrong" — on a miss Wisp is `encourage`,
 * never corrective. The companion models good-maker habits and cheers on
 * strategy, never disappoints.
 */
export type WispMood = 'idle' | 'curious' | 'celebrate' | 'encourage' | 'think'

interface WispState {
  /** The line currently in Wisp's speech bubble (empty when none). */
  message: string
  /** Which warm face/animation Wisp is wearing. */
  mood: WispMood
  /** Whether the speech bubble is shown. */
  visible: boolean
  /** Speak a line (and become visible); defaults to the gentle `idle` mood. */
  say: (message: string, mood?: WispMood) => void
  /** Tuck the bubble away (Wisp the sprite itself stays on screen). */
  hide: () => void
}

/**
 * A single shared auto-dismiss timer so Wisp's notes never linger. Each new
 * `say` resets it; the bubble tucks itself away after a few seconds so a stale
 * line can't sit on screen (and `hide` / scene changes can clear it early).
 */
let hideTimer: ReturnType<typeof setTimeout> | null = null
const AUTO_HIDE_MS = 5200

export const useWisp = create<WispState>((set) => ({
  message: '',
  mood: 'idle',
  visible: false,

  say: (message, mood = 'idle') => {
    if (hideTimer) clearTimeout(hideTimer)
    set({ message, mood, visible: true })
    hideTimer = setTimeout(() => set({ visible: false }), AUTO_HIDE_MS)
  },

  hide: () => {
    if (hideTimer) {
      clearTimeout(hideTimer)
      hideTimer = null
    }
    set({ visible: false })
  },
}))
