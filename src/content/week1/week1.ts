/**
 * week1 — the Week-1 manifest: title, the in-world practice chores, and the
 * mastery gate (spec §4 / §6). Each practice mode is "just a story chore
 * wrapped around the same three manipulatives", so this is config, not code —
 * `key`/`title`/`mode`/`skill` is everything PracticeScene and the map need to
 * launch a chore and track its attempts against the right gate strand.
 *
 * `mode` matches the practice navigation param + ProblemKind family;
 * `skill` matches the Skill enum the EventLog and `WEEK1_GATE` track.
 */

import type { ProblemKind, Skill } from '@/shared/types'
import { WEEK1_GATE } from '@/engine/mastery'

export interface PracticeMode {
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
 * The five Week-1 chores (spec §4.2–4.6). All reuse the Plaque Builder, Number
 * Line, and Base-Ten Bundles — no new UI per mode. "Number the Cottages" (the
 * build chore) lives inside Chapter 2's MAKE loop; these are the evergreen
 * spiral-practice chores around it.
 */
const practiceModes: PracticeMode[] = [
  {
    key: 'read',
    title: 'Read the Register Aloud',
    mode: 'read',
    skill: 'place_value_read',
  },
  {
    key: 'compare',
    title: 'Two Travelers at the Gate',
    mode: 'compare',
    skill: 'compare',
  },
  {
    key: 'round',
    title: 'Lantern Round-Up',
    mode: 'round',
    skill: 'round',
  },
  {
    key: 'addsub',
    title: 'Stock the Harvest Hall',
    mode: 'addsub',
    skill: 'add_sub_regroup',
  },
  {
    key: 'detective',
    title: 'Mistake Detective: Pip’s Muddle',
    mode: 'detective',
    skill: 'place_value_build',
  },
]

/** The Week-1 manifest consumed by the map, practice router, and gate logic. */
export const WEEK1 = {
  id: 'week1',
  title: 'Lantern Square',
  practiceModes,
  gate: WEEK1_GATE,
} as const
