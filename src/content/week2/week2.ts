/**
 * week2 — the Week-2 manifest of cozy practice chores for the Workshops Row
 * (early summer). Same config-not-code shape as `@/content/week1/week1.ts`:
 * each chore is just an in-fiction wrapper around the multiply manipulative, so
 * `key`/`title`/`mode`/`skill` is everything PracticeScene and the map need to
 * launch a chore and track its attempts against the right gate strand.
 *
 * Region value beat: SERVICE / diligence — every chore is work done so another
 * maker on the Row can do their own work well.
 *
 *   mode  — matches the practice navigation param + ProblemKind family ('multiply')
 *   skill — matches the Skill enum the EventLog tracks ('multiply')
 */

import type { ProblemKind, Skill } from '@/shared/types'

export const WEEK2_MODES: { key: string; title: string; mode: ProblemKind; skill: Skill }[] = [
  {
    key: 'tile',
    title: 'Tile the Workshop Floors',
    mode: 'multiply',
    skill: 'multiply',
  },
  {
    key: 'banners',
    title: 'Fill the Banner Orders',
    mode: 'multiply',
    skill: 'multiply',
  },
]
