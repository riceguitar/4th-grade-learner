/**
 * week10 — the Week-10 manifest of in-world practice chores for "The Festival of
 * Lanterns" (first frost / the whole village gathers). Like Week-3's week3.ts,
 * each mode is "just a story chore wrapped around the same manipulatives", so this
 * is config, not code — `key`/`title`/`mode`/`skill` is everything PracticeScene
 * and the map need to launch a chore and track its attempts against the right gate.
 *
 * Value beat: GRATITUDE & community. This is the GRAND FINALE — a mixed sampler of
 * the whole journey, so the three chores reach back across the regions:
 *   - "Light the Garland" — add fractions, lighting the festival garland.
 *   - "Count the Festival Coins" — build decimals, counting the festival coins.
 *   - "Lay Out the Stalls" — area & perimeter, laying out the festival stalls.
 * The village is lit together, so no one stands in the dark.
 *
 * `mode` matches the practice navigation param + ProblemKind family;
 * `skill` matches the Skill enum the EventLog tracks.
 */

import type { ProblemKind, Skill } from '@/shared/types'

export interface Week10Mode {
  /** Stable id for routing + the map's chore markers. */
  key: string
  /** Warm, in-fiction chore name shown to Alana. */
  title: string
  /** Which manipulative family / generator drives it. */
  mode: ProblemKind
  /** The tracked skill — drives the mastery gate strand. */
  skill: Skill
}

/**
 * The three Week-10 chores — a sampler of the whole adventure, all enacting the
 * festival's gratitude and community: the garland lit, the coins counted, the
 * stalls laid out, so the village can gather and celebrate together.
 */
export const WEEK10_MODES: Week10Mode[] = [
  {
    key: 'garland',
    title: 'Light the Garland',
    mode: 'frac_addsub',
    skill: 'fraction_add_sub',
  },
  {
    key: 'coins',
    title: 'Count the Festival Coins',
    mode: 'dec_build',
    skill: 'decimal_understand',
  },
  {
    key: 'stalls',
    title: 'Lay Out the Stalls',
    mode: 'area_perimeter',
    skill: 'area_perimeter',
  },
]
