import { useEffect } from 'react'
import { useDigitInput } from '@/manipulatives/digitInput'

export interface DigitKeyHandlers {
  /** A number key 0–9 was pressed. */
  onDigit: (d: number) => void
  onBackspace?: () => void
  onEnter?: () => void
  onLeft?: () => void
  onRight?: () => void
  /** Disable (e.g. once the activity is solved). */
  enabled?: boolean
}

/**
 * Enable physical-keyboard entry for a digit manipulative: number keys place a
 * digit, Backspace/Delete undo, Enter submits, ←/→ move between columns.
 *
 * Ignores keystrokes while a text field is focused, and ignores modifier combos
 * (so ⌘R etc. still work). Re-binds each render to capture the latest handler
 * closures — cheap, just one window listener.
 */
export function useDigitKeys({
  onDigit,
  onBackspace,
  onEnter,
  onLeft,
  onRight,
  enabled = true,
}: DigitKeyHandlers): void {
  const setHandlers = useDigitInput((s) => s.setHandlers)

  // Publish the live handlers so the on-screen number pad (touch devices) can
  // route taps through the very same callbacks. Refresh each render to keep the
  // closures current; clear when this manipulative disables or unmounts.
  useEffect(() => {
    if (!enabled) return
    setHandlers({ onDigit, onBackspace, onEnter, onLeft, onRight, enabled })
  })
  useEffect(() => {
    return () => setHandlers(null)
  }, [enabled, setHandlers])

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return
    function handler(e: KeyboardEvent) {
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key >= '0' && e.key <= '9') {
        onDigit(Number(e.key))
        e.preventDefault()
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        onBackspace?.()
        e.preventDefault()
      } else if (e.key === 'Enter') {
        onEnter?.()
        e.preventDefault()
      } else if (e.key === 'ArrowLeft') {
        onLeft?.()
        e.preventDefault()
      } else if (e.key === 'ArrowRight') {
        onRight?.()
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
    // No deps: re-bind every render to always see the latest state closures.
  })
}
