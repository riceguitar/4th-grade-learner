import { renderToString } from 'react-dom/server'
import { describe, it, expect } from 'vitest'
import { AreaModel } from '@/manipulatives/AreaModel'
import { PartialQuotients } from '@/manipulatives/PartialQuotients'
import { FactorTool } from '@/manipulatives/FactorTool'
import { genMultiply, genDivide, genFactors } from '@/engine/generators'
import { ChapterScene } from '@/scenes/ChapterScene'
import { useScene } from '@/state/sceneStore'
import { getChapter } from '@/content/chapters'
import { weekDef } from '@/content/weeks'

const noop = () => {}

describe('Week 2/3 manipulatives mount', () => {
  it('AreaModel renders for a multiply spec', () => {
    expect(() => renderToString(<AreaModel spec={genMultiply(1)} onAttempt={noop} onComplete={noop} />)).not.toThrow()
  })
  it('PartialQuotients renders for a divide spec', () => {
    expect(() => renderToString(<PartialQuotients spec={genDivide(1)} onAttempt={noop} onComplete={noop} />)).not.toThrow()
  })
  it('FactorTool renders for a factors spec', () => {
    expect(() => renderToString(<FactorTool spec={genFactors(1)} onAttempt={noop} onComplete={noop} />)).not.toThrow()
  })
})

describe('Week 2/3 content + framework', () => {
  it('every week chapter resolves and the new intros render', () => {
    for (const id of ['w2-ch1', 'w2-finale', 'w3-ch1', 'w3-finale']) {
      expect(getChapter(id).id).toBe(id)
    }
    for (const id of ['w2-ch1', 'w3-ch1']) {
      useScene.getState().go('chapter', { chapterId: id })
      expect(() => renderToString(<ChapterScene />)).not.toThrow()
    }
    useScene.getState().go('title')
  })

  it('the week registry exposes regions 1–3 with finales + gates', () => {
    expect(weekDef(2).title).toMatch(/Workshop/i)
    expect(weekDef(3).title).toMatch(/Mill|Orchard/i)
    expect(weekDef(2).finale).toBe('w2-finale')
    expect(weekDef(3).gate.length).toBeGreaterThan(0)
  })
})
