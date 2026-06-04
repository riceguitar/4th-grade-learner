/**
 * mastery — the Week-1 "the village comes ready" gate, expressed as pure
 * rules over the append-only attempt log (spec §10). Retry-friendly and
 * rolling-window: a gate needs `needed` clean correct answers inside the last
 * `window` attempts of that skill. Misses NEVER subtract — a wrong answer just
 * delays the gate and re-serves practice; nothing is ever destructive.
 *
 * A gate Alana hasn't passed is invisible to her — there is no "mastery quiz"
 * screen; the next chapter simply opens as a story beat when criteria are met.
 */

import type { AttemptEvent, Skill } from '@/shared/types'

export interface GateSpec {
  skill: Skill
  /** How many clean correct answers are needed inside the window. */
  needed: number
  /** How many of the most-recent attempts of this skill to look at. */
  window: number
}

/**
 * The five Week-1 strands (§5 win conditions): read/write, compare, round,
 * standard-algorithm add/subtract. `place_value_build` covers the read/write
 * (build-from-deed) strand; `place_value_read` the read-back strand.
 */
export const WEEK1_GATE: GateSpec[] = [
  { skill: 'place_value_build', needed: 4, window: 8 },
  { skill: 'place_value_read', needed: 3, window: 8 },
  { skill: 'compare', needed: 3, window: 8 },
  { skill: 'round', needed: 3, window: 8 },
  { skill: 'add_sub_regroup', needed: 3, window: 8 },
]

/** Week 2 — multiplication (area model). Fractions & long-mult get the most reps. */
export const WEEK2_GATE: GateSpec[] = [{ skill: 'multiply', needed: 5, window: 12 }]

/** Week 3 — long division (interpret the remainder) + factor pairs / prime. */
export const WEEK3_GATE: GateSpec[] = [
  { skill: 'long_division', needed: 5, window: 12 },
  { skill: 'factors', needed: 3, window: 10 },
]

const GATES: Record<number, GateSpec[]> = { 1: WEEK1_GATE, 2: WEEK2_GATE, 3: WEEK3_GATE }

/** The mastery gate for a given week number (defaults to Week 1). */
export function gateForWeek(week: number): GateSpec[] {
  return GATES[week] ?? WEEK1_GATE
}

/** True when every strand of `gate` has passed. */
export function weekComplete(events: AttemptEvent[], gate: GateSpec[]): boolean {
  return gate.every((g) => gatePassed(g.skill, events, { needed: g.needed, window: g.window }))
}

/**
 * True when, among the most-recent `window` attempts for `skill`, at least
 * `needed` were correct. Misses inside the window simply don't count as
 * correct — they never push the gate backwards.
 */
export function gatePassed(
  skill: Skill,
  events: AttemptEvent[],
  { needed, window }: { needed: number; window: number },
): boolean {
  // Most-recent-first slice of this skill's attempts.
  const recent = events.filter((e) => e.skill === skill).slice(-window)
  const correct = recent.filter((e) => e.correct === true).length
  return correct >= needed
}

/** True when every Week-1 strand gate has passed. */
export function week1Complete(events: AttemptEvent[]): boolean {
  return WEEK1_GATE.every((g) =>
    gatePassed(g.skill, events, { needed: g.needed, window: g.window }),
  )
}

/**
 * Per-skill pass/fail map for the village "ready" strands — drives the lit
 * lantern-strands on the map (§ VillageMapScene). Keyed by skill name.
 */
export function gateProgress(events: AttemptEvent[], gate: GateSpec[] = WEEK1_GATE): Record<string, boolean> {
  const out: Record<string, boolean> = {}
  for (const g of gate) {
    out[g.skill] = gatePassed(g.skill, events, { needed: g.needed, window: g.window })
  }
  return out
}
