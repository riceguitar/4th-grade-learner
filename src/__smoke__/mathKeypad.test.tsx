import { describe, it, expect, beforeEach, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MathKeypad } from '@/manipulatives/MathKeypad'
import { useDigitInput } from '@/manipulatives/digitInput'

/**
 * The on-screen number pad is what makes the math usable on a phone. These drive
 * it the way a finger would: pretend we're on a touch device, register the digit
 * handlers a manipulative would publish, and confirm taps route through them.
 */

beforeEach(() => {
  ;(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true
  // Pretend the primary pointer is a finger.
  ;(window as unknown as Record<string, unknown>).matchMedia = (q: string) => ({
    matches: q.includes('coarse'),
    media: q,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false
    },
  })
  useDigitInput.getState().setHandlers(null)
})

function mount(): { c: HTMLElement; root: Root } {
  const c = document.createElement('div')
  document.body.appendChild(c)
  let root!: Root
  act(() => {
    root = createRoot(c)
    root.render(<MathKeypad />)
  })
  return { c, root }
}
function press(c: HTMLElement, label: string): boolean {
  const b = Array.from(c.querySelectorAll('button')).find((x) => (x.textContent ?? '').trim() === label)
  if (!b) return false
  act(() => b.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true })))
  return true
}

describe('MathKeypad (touch)', () => {
  it('renders nothing when no manipulative is asking for input', () => {
    const { c, root } = mount()
    expect(c.querySelectorAll('button').length).toBe(0)
    act(() => root.unmount())
  })

  it('shows the digit keys and routes taps to the active handlers', () => {
    const onDigit = vi.fn()
    const onEnter = vi.fn()
    const onBackspace = vi.fn()
    act(() => useDigitInput.getState().setHandlers({ onDigit, onEnter, onBackspace, enabled: true }))
    const { c, root } = mount()

    expect(press(c, '7')).toBe(true)
    expect(press(c, '0')).toBe(true)
    expect(onDigit).toHaveBeenCalledWith(7)
    expect(onDigit).toHaveBeenCalledWith(0)

    expect(press(c, '✓')).toBe(true)
    expect(onEnter).toHaveBeenCalledTimes(1)
    expect(press(c, '⌫')).toBe(true)
    expect(onBackspace).toHaveBeenCalledTimes(1)

    act(() => root.unmount())
  })

  it('only shows the ←/→ keys when the manipulative provides them', () => {
    act(() => useDigitInput.getState().setHandlers({ onDigit: vi.fn(), enabled: true }))
    const { c, root } = mount()
    const labels = Array.from(c.querySelectorAll('button')).map((b) => (b.textContent ?? '').trim())
    expect(labels).not.toContain('←')
    expect(labels).toContain('5')
    act(() => root.unmount())
  })
})
