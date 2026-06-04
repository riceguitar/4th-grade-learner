import { describe, it, expect, beforeAll, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import App from '@/App'
import { useScene } from '@/state/sceneStore'

/**
 * Interaction smoke — drives the real click-path in jsdom (event handlers +
 * effects), the part renderToString can't reach. Focused on the two beats that
 * matter most: the arrival, and the 407 comprehension-as-choice (warm wrong →
 * correct), the heart of the reading thread.
 */

beforeAll(() => {
  // Tell React this is a valid act() environment (silences the warning).
  ;(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true
  // Identify a player so the game renders past the PlayerGate.
  localStorage.setItem('lh.player', JSON.stringify({ nickname: 'Test', age: 9, id: 'test-9' }))
  // Web Speech isn't in jsdom; stub it so narration effects don't throw.
  const synth = { speak: vi.fn(), cancel: vi.fn(), getVoices: () => [] as unknown[] }
  ;(globalThis as Record<string, unknown>).speechSynthesis = synth
  ;(window as unknown as Record<string, unknown>).speechSynthesis = synth
  class Utt {
    text: string
    rate = 1
    constructor(t: string) {
      this.text = t
    }
  }
  ;(globalThis as Record<string, unknown>).SpeechSynthesisUtterance = Utt
  ;(window as unknown as Record<string, unknown>).SpeechSynthesisUtterance = Utt
})

function mount(): { container: HTMLElement; root: Root } {
  const container = document.createElement('div')
  document.body.appendChild(container)
  let root!: Root
  act(() => {
    root = createRoot(container)
    root.render(<App />)
  })
  return { container, root }
}
function buttons(c: HTMLElement) {
  return Array.from(c.querySelectorAll('button'))
}
function clickIncludes(c: HTMLElement, text: string): boolean {
  const b = buttons(c).find((x) => (x.textContent ?? '').includes(text))
  if (!b) return false
  act(() => b.dispatchEvent(new MouseEvent('click', { bubbles: true })))
  return true
}
function clickExact(c: HTMLElement, text: string): boolean {
  const b = buttons(c).find((x) => (x.textContent ?? '').trim() === text)
  if (!b) return false
  act(() => b.dispatchEvent(new MouseEvent('click', { bubbles: true })))
  return true
}

describe('golden path (interaction)', () => {
  it('Title → Begin → Chapter 1 arrival renders', () => {
    useScene.getState().go('title')
    const { container, root } = mount()
    expect(container.textContent).toContain('Lanternhaven')
    expect(clickIncludes(container, 'Begin')).toBe(true)
    expect(container.textContent).toMatch(/dusk|Tova|traveler|Wisp/i)
    act(() => root.unmount())
  })

  it('Chapter 2: wrong pick gives a warm reread (no red-X), 407 succeeds', () => {
    useScene.getState().go('chapter', { chapterId: 'ch2' })
    const { container, root } = mount()

    // Advance through the story panel(s) until the 4 comprehension options show.
    let guard = 0
    while (!buttons(container).some((b) => b.textContent?.trim() === '407') && guard++ < 8) {
      if (!clickIncludes(container, 'Continue')) break
    }
    expect(buttons(container).some((b) => b.textContent?.trim() === '407')).toBe(true)

    // A wrong-but-plausible pick → warm in-fiction reread, never a red X.
    expect(clickExact(container, '47')).toBe(true)
    expect(container.textContent).toMatch(/forty-seven|fell out|no worries/i)

    // The right pick → the success line (the 0 holds the tens' place).
    expect(clickExact(container, '407')).toBe(true)
    expect(container.textContent).toMatch(/hundreds/i)

    act(() => root.unmount())
    useScene.getState().go('title')
  })
})
