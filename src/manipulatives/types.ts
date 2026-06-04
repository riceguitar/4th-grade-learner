/**
 * Manipulative contracts (CONTRACTS.md §"Manipulatives").
 *
 * Every math toy in Lanternhaven renders inside a standard two-panel Workbench:
 *   LEFT  = the Making panel (cardboard pieces her hands work on)
 *   RIGHT = the Story Ledger (the live equation, via <EquationPane/>)
 *
 * A manipulative logs EVERY attempt through `onAttempt` (the append-only event
 * spine), and hands the correctly-sized object up via `onComplete` so the
 * never-graded PLACE & DECORATE zone can receive it. There is no global
 * "incorrect" state — each tool defines a physically truthful, warm,
 * debuggable consequence of the specific wrong value (no red-X, ever).
 */

import type { ProblemSpec } from '@/shared/types'

/** The outcome of one attempt on a manipulative. */
export interface ManipResult {
  /** True when the built/picked value matches the spec's target. */
  correct: boolean
  /** What the child produced, as a string (the equation she physically built). */
  response: string
  /** True if she leaned on the concrete manipulative (a positive signal, never a penalty). */
  usedManip?: boolean
}

/**
 * The single contract every manipulative conforms to (except EquationPane,
 * which is a pure display of a number).
 */
export interface ManipProps {
  /** The generated problem to work. */
  spec: ProblemSpec
  /** Called on EVERY attempt (correct or warm-redo) — the host logs it. */
  onAttempt: (r: ManipResult) => void
  /** Called once the right object is built — hands the value to PLACE & DECORATE. */
  onComplete: (obj: { value: number }) => void
}
