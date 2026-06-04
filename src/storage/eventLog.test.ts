import { describe, expect, it } from 'vitest'
import { EventLog } from '@/storage/eventLog'
import type { AttemptEvent } from '@/shared/types'

function roundEvent(correct: boolean): AttemptEvent {
  return {
    ts: Date.now(),
    sessionId: 'test-session',
    scene: 'activity',
    weekId: 'week1',
    kind: 'math_attempt',
    skill: 'round',
    itemId: 'round-1',
    correct,
    attemptNo: 1,
    hintUsed: false,
    usedManip: false,
  }
}

describe('EventLog', () => {
  it('appends round events and reports recent length and accuracy', () => {
    const log = new EventLog(false) // in-memory; no localStorage needed

    log.append(roundEvent(true))
    log.append(roundEvent(false))

    expect(log.recent('round', 8)).toHaveLength(2)
    expect(log.accuracy('round')).toBe(0.5)
  })
})
