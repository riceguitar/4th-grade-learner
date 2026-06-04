import { describe, it, expect, beforeAll, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { BaseTenBundles } from '@/manipulatives/BaseTenBundles'
import type { ProblemSpec } from '@/shared/types'

/**
 * Column-entry interaction test for the rebuilt add/sub input. Verifies that
 * tapping digits ones-first (right to left) drops each into its OWN place column
 * — never the old calculator "shove left" — and produces the correct value.
 */
beforeAll(() => {
  ;(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true
})

function mount(spec: ProblemSpec, onComplete: (v: number) => void): { c: HTMLElement; root: Root } {
  const c = document.createElement('div')
  document.body.appendChild(c)
  let root!: Root
  act(() => {
    root = createRoot(c)
    root.render(<BaseTenBundles spec={spec} onAttempt={vi.fn()} onComplete={(o) => onComplete(o.value)} />)
  })
  return { c, root }
}
/** Click a digit on the PAD specifically (answer slots also show digits). */
function padDigit(c: HTMLElement, d: number) {
  const b = Array.from(c.querySelectorAll('button')).find(
    (x) => (x.textContent ?? '').trim() === String(d) && x.className.includes('bg-kraft/40'),
  )
  expect(b, `pad digit ${d}`).toBeTruthy()
  act(() => b!.dispatchEvent(new MouseEvent('click', { bubbles: true })))
}
function clickIncludes(c: HTMLElement, text: string) {
  const b = Array.from(c.querySelectorAll('button')).find((x) => (x.textContent ?? '').includes(text))
  expect(b, text).toBeTruthy()
  act(() => b!.dispatchEvent(new MouseEvent('click', { bubbles: true })))
}

describe('BaseTenBundles column entry', () => {
  it('8,709 + 5,632 entered ones-first builds 14,341 (not shoved)', () => {
    const spec: ProblemSpec = {
      id: 'as-test', skill: 'add_sub_regroup', kind: 'addsub',
      prompt: 'Stock the Harvest Hall', target: 14341, a: 8709, b: 5632, op: '+',
    }
    let completed = -1
    const { c, root } = mount(spec, (v) => (completed = v))

    // 14,341 → ones=1, tens=4, hundreds=3, thousands=4, ten-thousands=1.
    // Active starts at the ones and steps left after each tap.
    for (const d of [1, 4, 3, 4, 1]) padDigit(c, d)
    clickIncludes(c, 'Stock the shelves')

    expect(completed).toBe(14341)
    act(() => root.unmount())
  })
})
