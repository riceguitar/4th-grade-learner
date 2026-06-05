import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import App from '@/App'
import { useScene } from '@/state/sceneStore'

/**
 * Region navigation (interaction) — the map is a single-region hub with a
 * Regions switcher that lets Alana hop into any week she's reached to replay
 * chores or re-read the story, without changing her progression. This drives
 * the real click-path: switch into a past region, then come back to "now".
 */

beforeAll(() => {
  ;(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true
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

beforeEach(() => {
  // A player who has reached Week 2: weeks 1–2 are open, week 3 is still "soon".
  localStorage.setItem('lh.player', JSON.stringify({ nickname: 'Test', age: 9, id: 'test-9' }))
  localStorage.setItem('lh.progress.v1', JSON.stringify({ currentWeek: 2, week1Complete: true, started: true, seenChapters: [] }))
  // Reset the scene router so each test starts from a known place.
  useScene.setState({ viewedWeek: 0, history: [] })
  useScene.getState().go('map')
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
function clickWhere(c: HTMLElement, pred: (text: string) => boolean): boolean {
  const b = buttons(c).find((x) => pred(x.textContent ?? ''))
  if (!b) return false
  act(() => b.dispatchEvent(new MouseEvent('click', { bubbles: true })))
  return true
}

describe('region navigation (interaction)', () => {
  it('every region is in the switcher and freely selectable (no locks)', () => {
    const { container, root } = mount()
    // The current region is the heading.
    expect(container.textContent).toContain('The Workshops Row')
    // All ten regions appear as switcher buttons — and NONE are disabled.
    for (const w of ['Week 1', 'Week 3', 'Week 7', 'Week 10']) {
      expect(buttons(container).some((b) => (b.textContent ?? '').includes(w))).toBe(true)
    }
    expect(buttons(container).every((b) => !b.disabled)).toBe(true)
    expect(container.textContent).not.toMatch(/soon/i)
    act(() => root.unmount())
  })

  it('skips straight into a week far ahead, story + finale open, then back', () => {
    const { container, root } = mount()

    // Jump FORWARD to Week 7 (The Coin Mint), which old logic would have locked.
    expect(clickWhere(container, (t) => /Week 7/.test(t) && /Coin Mint/.test(t))).toBe(true)
    expect(container.textContent).toContain('The Coin Mint')
    // Its story and finale are openable right now — no gate, no "tend chores until…".
    expect(buttons(container).some((b) => /Read the story/i.test(b.textContent ?? ''))).toBe(true)
    expect(buttons(container).some((b) => /See how The Coin Mint ends/i.test(b.textContent ?? ''))).toBe(true)
    expect(container.textContent).not.toMatch(/the way onward opens/i)

    // "Back to The Workshops Row" returns the map to her current week.
    expect(clickWhere(container, (t) => /Back to The Workshops Row/i.test(t))).toBe(true)
    expect(container.textContent).toContain('The Workshops Row')

    act(() => root.unmount())
  })

  it('the NavBar offers a Back step once there is history', () => {
    // From the title, step forward to the map — now there is somewhere to go back to.
    useScene.setState({ history: [] })
    useScene.getState().go('title')
    useScene.getState().go('map')
    const { container, root } = mount()
    expect(buttons(container).some((b) => (b.textContent ?? '').trim() === '←Back')).toBe(true)
    act(() => root.unmount())
  })
})
