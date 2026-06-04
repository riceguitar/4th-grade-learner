import { useEffect, useState } from 'react'

/**
 * True when the primary pointer is "coarse" (a finger) rather than a mouse —
 * i.e. a phone or tablet. Used to show the on-screen number pad only where it's
 * actually needed. Guards for non-browser / jsdom (no matchMedia) by returning
 * false so server render + tests stay calm.
 */
export function useCoarsePointer(): boolean {
  const [coarse, setCoarse] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(pointer: coarse)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(pointer: coarse)')
    const onChange = () => setCoarse(mq.matches)
    onChange()
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  return coarse
}
