import { describe, it, expect, vi, beforeAll } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { useDigitKeys, type DigitKeyHandlers } from '@/manipulatives/useDigitKeys'

beforeAll(() => {
  ;(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true
})

function Probe(props: DigitKeyHandlers) {
  useDigitKeys(props)
  return null
}
function press(key: string) {
  act(() => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key }))
  })
}

describe('useDigitKeys', () => {
  it('routes number/Backspace/Enter/arrow keys to handlers', () => {
    const onDigit = vi.fn()
    const onBackspace = vi.fn()
    const onEnter = vi.fn()
    const onLeft = vi.fn()
    const onRight = vi.fn()
    const c = document.createElement('div')
    document.body.appendChild(c)
    let root!: Root
    act(() => {
      root = createRoot(c)
      root.render(<Probe onDigit={onDigit} onBackspace={onBackspace} onEnter={onEnter} onLeft={onLeft} onRight={onRight} />)
    })

    press('7')
    press('Backspace')
    press('Enter')
    press('ArrowLeft')
    press('ArrowRight')

    expect(onDigit).toHaveBeenCalledWith(7)
    expect(onBackspace).toHaveBeenCalledTimes(1)
    expect(onEnter).toHaveBeenCalledTimes(1)
    expect(onLeft).toHaveBeenCalledTimes(1)
    expect(onRight).toHaveBeenCalledTimes(1)

    act(() => root.unmount())
  })

  it('does nothing once disabled', () => {
    const onDigit = vi.fn()
    const c = document.createElement('div')
    document.body.appendChild(c)
    let root!: Root
    act(() => {
      root = createRoot(c)
      root.render(<Probe onDigit={onDigit} enabled={false} />)
    })
    press('5')
    expect(onDigit).not.toHaveBeenCalled()
    act(() => root.unmount())
  })
})
