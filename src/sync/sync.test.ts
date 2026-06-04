import { describe, it, expect, beforeEach } from 'vitest'
import { slugId, setPlayer, getPlayer, clearPlayer } from '@/sync/identity'
import { readBlob, writeBlob } from '@/sync/blob'

describe('player identity (nickname + age)', () => {
  beforeEach(() => localStorage.clear())

  it('slugs nickname+age into a stable, sanitized id', () => {
    expect(slugId('Alana', 9)).toBe('alana-9')
    expect(slugId('  Big Bird! ', 10)).toBe('big-bird-10')
    expect(slugId('', 7)).toBe('player-7')
  })

  it('stores and reads back the current player', () => {
    expect(getPlayer()).toBeNull()
    const p = setPlayer('Alana', 9)
    expect(p.id).toBe('alana-9')
    expect(getPlayer()?.nickname).toBe('Alana')
    clearPlayer()
    expect(getPlayer()).toBeNull()
  })
})

describe('save blob round-trip', () => {
  beforeEach(() => localStorage.clear())

  it('writes a server blob into the four keys and reads it back', () => {
    writeBlob({
      progress: { currentWeek: 2 },
      world: { placements: [], items: [] },
      settings: { muted: true },
      events: [{ ts: 1 }],
    })
    const b = readBlob()
    expect((b.progress as { currentWeek: number }).currentWeek).toBe(2)
    expect((b.settings as { muted: boolean }).muted).toBe(true)
    expect(Array.isArray(b.events)).toBe(true)
  })
})
