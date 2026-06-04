/**
 * cottages — the curated "Number the Cottages" deeds for Week 1 (spec §3).
 *
 * The very first cottages are hand-curated *clean* so Alana gets early wins,
 * then grow toward 1,000,000. Each carries a placeholder-zero lesson in
 * disguise: 407 (a 0 holding the tens), 3,000 (trailing zeros), 12 (a tiny
 * two-home number after the big ones), and 240,006 (internal zeros across the
 * thousands period — read aloud as "two hundred forty thousand, six").
 *
 * `buildSpecFor` turns a curated deed into a ProblemSpec the Place-Value Plaque
 * Builder can consume: `homes` is the digit count, so the plaque shows exactly
 * the right shelves and a missing/extra zero is felt, never told.
 */

import type { ProblemSpec } from '@/shared/types'

/**
 * The curated Week-1 cottage deeds, in build order (clean wins first, then the
 * stretch number). `prompt` is the spoken/word-form deed Alana reads.
 */
export const CURATED_DEEDS: { target: number; prompt: string }[] = [
  { target: 407, prompt: 'four hundred seven' },
  { target: 3000, prompt: 'three thousand' },
  { target: 12, prompt: 'twelve' },
  { target: 240006, prompt: 'two hundred forty thousand, six' },
]

/**
 * buildSpecFor — make a `build` ProblemSpec for a curated cottage. `homes` is
 * the number of digit-shelves on the plaque (one per digit of the target), so
 * the builder sizes itself to the deed and placeholder zeros have a home to
 * sit in.
 */
export function buildSpecFor(target: number, prompt: string): ProblemSpec {
  return {
    id: `cottage-${target}`,
    skill: 'place_value_build',
    kind: 'build',
    prompt,
    target,
    homes: String(Math.abs(target)).length,
  }
}
