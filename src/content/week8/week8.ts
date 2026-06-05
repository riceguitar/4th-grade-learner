/**
 * week8 — the Week-8 manifest of in-world practice chores for "The Builder's Yard"
 * (autumn / raising the new hall). Like Week-3's week3.ts, each mode is "just a
 * story chore wrapped around the same manipulatives", so this is config, not code —
 * `key`/`title`/`mode`/`skill` is everything PracticeScene and the map need to
 * launch a chore and track its attempts against the right gate strand.
 *
 * Value beat: STEWARDSHIP / good, careful work. The two chores enact it:
 *   - "Measure the Plots" — area & perimeter, so every beam and bed is cut true.
 *   - "Read the Measuring Rod" — conversion, so paces, hands and rods all agree.
 *
 * `mode` matches the practice navigation param + ProblemKind family;
 * `skill` matches the Skill enum the EventLog tracks.
 */

import type { ProblemKind, Skill } from '@/shared/types'

export interface Week8Mode {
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
 * The two Week-8 chores. Both enact careful stewardship: measuring each plot and
 * frame so nothing is wasted, and reading the measuring rod so every unit agrees.
 */
export const WEEK8_MODES: Week8Mode[] = [
  {
    key: 'plots',
    title: 'Measure the Plots',
    mode: 'area_perimeter',
    skill: 'area_perimeter',
  },
  {
    key: 'convert',
    title: 'Read the Measuring Rod',
    mode: 'convert',
    skill: 'measure_convert',
  },
]
