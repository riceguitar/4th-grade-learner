import { create } from 'zustand'
import type { DigitKeyHandlers } from '@/manipulatives/useDigitKeys'

/**
 * A one-slot registry for the digit-entry handlers of whichever manipulative is
 * currently asking for number input. `useDigitKeys` writes the active handler
 * set here while it's mounted + enabled; the shared on-screen <MathKeypad>
 * (shown on touch devices) reads it and routes taps to the same callbacks the
 * physical keyboard uses. This is how a phone gets digit entry with no code
 * change in the manipulatives themselves.
 */
interface DigitInputState {
  handlers: DigitKeyHandlers | null
  setHandlers: (h: DigitKeyHandlers | null) => void
}

export const useDigitInput = create<DigitInputState>((set) => ({
  handlers: null,
  setHandlers: (h) => set({ handlers: h }),
}))
