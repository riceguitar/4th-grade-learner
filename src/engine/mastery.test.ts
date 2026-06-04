import { describe, it, expect } from 'vitest'
import {
  WEEK1_GATE,
  gatePassed,
  week1Complete,
  gateProgress,
  type GateSpec,
} from '@/engine/mastery'
import type { AttemptEvent, Skill } from '@/shared/types'

/** Minimal attempt-event factory for a given skill + correctness. */
function ev(skill: Skill, correct: boolean, i = 0): AttemptEvent {
  return {
    ts: 1000 + i,
    sessionId: 's',
    scene: 'activity',
    weekId: 'week1',
    kind: 'math_attempt',
    skill,
    correct,
    attemptNo: 1,
    hintUsed: false,
    usedManip: false,
  }
}

/** n events of one skill, all correct (or all wrong). */
function many(skill: Skill, correct: boolean, n: number): AttemptEvent[] {
  return Array.from({ length: n }, (_, i) => ev(skill, correct, i))
}

describe('WEEK1_GATE — the five strands & their thresholds', () => {
  it('matches the CONTRACTS spec exactly', () => {
    const bySkill = Object.fromEntries(WEEK1_GATE.map((g) => [g.skill, g]))
    expect(WEEK1_GATE.map((g) => g.skill)).toEqual([
      'place_value_build',
      'place_value_read',
      'compare',
      'round',
      'add_sub_regroup',
    ])
    expect(bySkill['place_value_build'].needed).toBe(4)
    expect(bySkill['place_value_read'].needed).toBe(3)
    expect(bySkill['compare'].needed).toBe(3)
    expect(bySkill['round'].needed).toBe(3)
    expect(bySkill['add_sub_regroup'].needed).toBe(3)
    for (const g of WEEK1_GATE) expect(g.window).toBe(8)
  })
})

describe('gatePassed', () => {
  const spec: GateSpec = { skill: 'place_value_build', needed: 4, window: 8 }

  it('passes when enough recent correct answers exist', () => {
    expect(gatePassed('place_value_build', many('place_value_build', true, 4), spec)).toBe(true)
  })

  it('fails when too few correct', () => {
    expect(gatePassed('place_value_build', many('place_value_build', true, 3), spec)).toBe(false)
  })

  it('only counts the most-recent `window` attempts', () => {
    // 4 old correct, then 8 wrong → the window holds only the wrong ones.
    const events = [
      ...many('place_value_build', true, 4),
      ...many('place_value_build', false, 8),
    ]
    expect(gatePassed('place_value_build', events, spec)).toBe(false)
  })

  it('misses never subtract — correct still counts within the window', () => {
    // window 8: 4 correct + 4 wrong, interleaved → 4 correct ≥ needed 4.
    const events: AttemptEvent[] = []
    for (let i = 0; i < 4; i++) {
      events.push(ev('place_value_build', true, i * 2))
      events.push(ev('place_value_build', false, i * 2 + 1))
    }
    expect(gatePassed('place_value_build', events, spec)).toBe(true)
  })

  it('ignores events from other skills', () => {
    const events = [
      ...many('compare', true, 20),
      ...many('place_value_build', true, 4),
    ]
    expect(gatePassed('place_value_build', events, spec)).toBe(true)
    expect(gatePassed('round', events, spec)).toBe(false)
  })
})

describe('week1Complete & gateProgress', () => {
  function fullPass(): AttemptEvent[] {
    return [
      ...many('place_value_build', true, 4),
      ...many('place_value_read', true, 3),
      ...many('compare', true, 3),
      ...many('round', true, 3),
      ...many('add_sub_regroup', true, 3),
    ]
  }

  it('week1Complete is false until every strand passes', () => {
    expect(week1Complete([])).toBe(false)
    const almost = fullPass().filter((e) => e.skill !== 'round')
    expect(week1Complete(almost)).toBe(false)
    expect(week1Complete(fullPass())).toBe(true)
  })

  it('gateProgress reports each strand independently', () => {
    const partial = [
      ...many('place_value_build', true, 4),
      ...many('compare', true, 3),
    ]
    const prog = gateProgress(partial)
    expect(prog).toEqual({
      place_value_build: true,
      place_value_read: false,
      compare: true,
      round: false,
      add_sub_regroup: false,
    })
  })
})
