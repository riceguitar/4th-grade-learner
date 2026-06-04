import { beforeEach, describe, it, expect } from 'vitest'
import { useScene } from '@/state/sceneStore'
import { getProgress, resetAll } from '@/storage/store'

describe('save / resume breadcrumbs', () => {
  beforeEach(() => localStorage.clear())

  it('starts not-started; navigating off the title marks started + lastScene', () => {
    expect(getProgress().started).toBe(false)
    useScene.getState().go('chapter', { chapterId: 'ch1' })
    const p = getProgress()
    expect(p.started).toBe(true)
    expect(p.lastScene).toBe('chapter')
  })

  it('navigating to the title does not flip started', () => {
    useScene.getState().go('title')
    expect(getProgress().started).toBe(false)
  })

  it('resetAll wipes the started flag (start a new village)', () => {
    useScene.getState().go('map')
    expect(getProgress().started).toBe(true)
    resetAll()
    expect(getProgress().started).toBe(false)
  })
})
