/**
 * week4 — the Week-4 manifest of in-world practice chores for "Ribbon Row"
 * (late summer / the weaver's lane). Like Week-3's week3.ts, each mode is "just a
 * story chore wrapped around the same manipulatives", so this is config, not code —
 * `key`/`title`/`mode`/`skill` is everything PracticeScene and the map need to
 * launch a chore and track its attempts against the right gate strand.
 *
 * Value beat: HONESTY in measuring — a fair length, truly cut. The two chores
 * enact it:
 *   - "Match the Ribbons" — fraction equivalence, so two names for the same true length agree.
 *   - "Which Length is Longer?" — fraction comparison, so a fair cut is never sold short.
 *
 * `mode` matches the practice navigation param + ProblemKind family;
 * `skill` matches the Skill enum the EventLog tracks.
 */

import type { ProblemKind, Skill } from '@/shared/types'

export interface Week4Mode {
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
 * The two Week-4 chores. Both enact honest measuring: matching ribbons whose
 * fraction-names are truly equal, and comparing lengths so no buyer is sold short.
 */
export const WEEK4_MODES: Week4Mode[] = [
  {
    key: 'ribbons',
    title: 'Match the Ribbons',
    mode: 'frac_equiv',
    skill: 'fraction_equiv',
  },
  {
    key: 'measure',
    title: 'Which Length is Longer?',
    mode: 'frac_compare',
    skill: 'fraction_compare',
  },
]
