/**
 * week5 — the Week-5 manifest of in-world practice chores for "The Bakehouse"
 * (late summer / the warm ovens). Like Week-3's week3.ts, each mode is "just a
 * story chore wrapped around the same manipulatives", so this is config, not
 * code — `key`/`title`/`mode`/`skill` is everything PracticeScene and the map
 * need to launch a chore and track its attempts against the right gate strand.
 *
 * Value beat: HOSPITALITY / sharing food so all are fed. The chore enacts it:
 *   - "Mix the Batter" — add like-denominator fractions, so the trays add up to
 *     plenty and there is enough for everyone who knocks at the door.
 *
 * `mode` matches the practice navigation param + ProblemKind family;
 * `skill` matches the Skill enum the EventLog tracks.
 */

import type { ProblemKind, Skill } from '@/shared/types'

export const WEEK5_MODES: { key: string; title: string; mode: ProblemKind; skill: Skill }[] = [
  { key: 'mix', title: 'Mix the Batter', mode: 'frac_addsub', skill: 'fraction_add_sub' },
]
