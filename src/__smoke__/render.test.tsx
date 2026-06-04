import { renderToString } from 'react-dom/server'
import { describe, it, expect, beforeAll } from 'vitest'
import App from '@/App'
import { TitleScene } from '@/scenes/TitleScene'
import { ChapterScene } from '@/scenes/ChapterScene'
import { useScene } from '@/state/sceneStore'

// A player must be identified before the game renders (else the PlayerGate shows).
beforeAll(() => {
  localStorage.setItem('lh.player', JSON.stringify({ nickname: 'Test', age: 9, id: 'test-9' }))
})

/**
 * Render smoke test — catches mount-time crashes the type-checker can't see
 * (bad hooks, undefined imports, render-time throws). We static-render key
 * scenes; effects (narration, etc.) don't fire under renderToString, which is
 * exactly what we want for a fast, deterministic smoke check.
 */
describe('app smoke', () => {
  it('renders the title scene without throwing', () => {
    const html = renderToString(<App />)
    expect(html).toContain('Lanternhaven')
  })

  it('renders the title scene directly', () => {
    expect(() => renderToString(<TitleScene />)).not.toThrow()
  })

  it('renders Chapter 1 (the arrival) without throwing', () => {
    useScene.getState().go('chapter', { chapterId: 'ch1' })
    expect(() => renderToString(<ChapterScene />)).not.toThrow()
    // reset for any later tests
    useScene.getState().go('title')
  })

  it('renders the decorate world-builder without throwing', () => {
    useScene.getState().go('decorate')
    expect(() => renderToString(<App />)).not.toThrow()
    useScene.getState().go('title')
  })

  it('renders the village map (with the world view) without throwing', () => {
    useScene.getState().go('map')
    expect(() => renderToString(<App />)).not.toThrow()
    useScene.getState().go('title')
  })
})
