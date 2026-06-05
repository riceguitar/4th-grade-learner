/**
 * Chapter aggregator — one lookup across every week's chapters, so the
 * ChapterScene can load any chapter by id without knowing which week it lives in.
 */

import type { Chapter } from '@/shared/types'
import { WEEK1_CHAPTERS } from '@/content/week1/chapters'
import { WEEK2_CHAPTERS } from '@/content/week2/chapters'
import { WEEK3_CHAPTERS } from '@/content/week3/chapters'
import { WEEK4_CHAPTERS } from '@/content/week4/chapters'
import { WEEK5_CHAPTERS } from '@/content/week5/chapters'
import { WEEK6_CHAPTERS } from '@/content/week6/chapters'
import { WEEK7_CHAPTERS } from '@/content/week7/chapters'
import { WEEK8_CHAPTERS } from '@/content/week8/chapters'
import { WEEK9_CHAPTERS } from '@/content/week9/chapters'
import { WEEK10_CHAPTERS } from '@/content/week10/chapters'

const ALL_CHAPTERS: Record<string, Chapter> = {
  ...WEEK1_CHAPTERS,
  ...WEEK2_CHAPTERS,
  ...WEEK3_CHAPTERS,
  ...WEEK4_CHAPTERS,
  ...WEEK5_CHAPTERS,
  ...WEEK6_CHAPTERS,
  ...WEEK7_CHAPTERS,
  ...WEEK8_CHAPTERS,
  ...WEEK9_CHAPTERS,
  ...WEEK10_CHAPTERS,
}

/** Load a chapter by id; falls back to the very first so the walk never dead-ends. */
export function getChapter(id: string): Chapter {
  return ALL_CHAPTERS[id] ?? WEEK1_CHAPTERS.ch1
}
