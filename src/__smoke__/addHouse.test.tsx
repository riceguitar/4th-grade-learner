import { describe, it, expect, beforeEach, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DecorateScene } from '@/scenes/DecorateScene'
import { useWorld } from '@/state/worldStore'
import { useScene } from '@/state/sceneStore'
import { setProgress } from '@/storage/store'

/**
 * Building houses is the Week-1 reward: locked until Lantern Square's finale
 * ('ch3') is finished, then "+ Add a house" places (and persists) cottages she
 * can paint and step inside.
 */

beforeEach(() => {
  ;(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true
  const synth = { speak: vi.fn(), cancel: vi.fn(), getVoices: () => [] as unknown[] }
  ;(globalThis as Record<string, unknown>).speechSynthesis = synth
  ;(window as unknown as Record<string, unknown>).speechSynthesis = synth
  useWorld.setState({ placements: [] })
  useScene.setState({ params: {} }) // no newCottage → the free-decorate hill
  setProgress({ seenChapters: [] }) // Week 1 not finished → reward locked
})

function mount(): { c: HTMLElement; root: Root } {
  const c = document.createElement('div')
  document.body.appendChild(c)
  let root!: Root
  act(() => {
    root = createRoot(c)
    root.render(<DecorateScene />)
  })
  return { c, root }
}

describe('Add a house on the hill', () => {
  it('is locked until Week 1 is finished', () => {
    const { c, root } = mount()
    expect(Array.from(c.querySelectorAll('button')).some((b) => /Add a house/i.test(b.textContent ?? ''))).toBe(false)
    expect(c.textContent).toMatch(/Finish Week 1 to build houses/i)
    act(() => root.unmount())
  })

  it('once Week 1 is done, adds houses on tap', () => {
    setProgress({ seenChapters: ['ch3'] }) // Lantern Square finale finished → unlocked
    const { c, root } = mount()
    expect(useWorld.getState().placements.length).toBe(0)

    const btn = Array.from(c.querySelectorAll('button')).find((b) => /Add a house/i.test(b.textContent ?? ''))
    expect(btn, 'the "+ Add a house" button exists').toBeTruthy()

    act(() => btn!.dispatchEvent(new MouseEvent('click', { bubbles: true })))
    expect(useWorld.getState().placements.length).toBe(1)

    // tapping again adds another (she can build a whole village)
    act(() => btn!.dispatchEvent(new MouseEvent('click', { bubbles: true })))
    expect(useWorld.getState().placements.length).toBe(2)

    act(() => root.unmount())
  })
})
