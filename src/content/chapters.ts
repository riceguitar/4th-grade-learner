/**
 * Chapter aggregator — one lookup across every week's chapters, so the
 * ChapterScene can load any chapter by id without knowing which week it lives in.
 */

import type { Chapter } from '@/shared/types'
import { WEEK1_CHAPTERS } from '@/content/week1/chapters'
import { WEEK2_CHAPTERS } from '@/content/week2/chapters'
import { WEEK3_CHAPTERS } from '@/content/week3/chapters'

const ALL_CHAPTERS: Record<string, Chapter> = {
  ...WEEK1_CHAPTERS,
  ...WEEK2_CHAPTERS,
  ...WEEK3_CHAPTERS,
}

/** Load a chapter by id; falls back to the very first so the walk never dead-ends. */
export function getChapter(id: string): Chapter {
  return ALL_CHAPTERS[id] ?? WEEK1_CHAPTERS.ch1
}
