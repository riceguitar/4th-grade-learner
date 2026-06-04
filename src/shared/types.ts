import { z } from 'zod'

/** The fine-grained skills we track (math + reading), spec §3/§6. */
export const Skill = z.enum([
  // Week 1 — place value
  'place_value_build',
  'place_value_read',
  'compare',
  'round',
  'add_sub_regroup',
  'placeholder_zero',
  // Week 2 — multiplication
  'multiply',
  'multiplicative_compare',
  // Week 3 — division & factors
  'long_division',
  'interpret_remainder',
  'factors',
  'patterns',
  // Reading comprehension (all weeks)
  'reading_predict',
  'reading_inference',
  'reading_vocab',
  'reading_retell',
  'reading_monitor',
])
export type Skill = z.infer<typeof Skill>

export const EventKind = z.enum([
  'math_attempt',
  'reading_inference',
  'reading_retell',
  'reading_clarify',
  'reading_predict',
  'warmup',
  'build_complete',
  'placement',
])
export type EventKind = z.infer<typeof EventKind>

/** The append-only attempt-event — the analytics spine (spec §10). */
export const AttemptEvent = z.object({
  ts: z.number(),
  sessionId: z.string(),
  scene: z.string(),
  weekId: z.string(),
  chapterId: z.string().optional(),
  kind: EventKind,
  skill: Skill.optional(),
  itemId: z.string().optional(),
  itemPayload: z.string().optional(),
  correct: z.boolean().optional(),
  attemptNo: z.number().default(1),
  hintUsed: z.boolean().default(false),
  usedManip: z.boolean().default(false),
  msOnItem: z.number().optional(),
  response: z.string().optional(),
})
export type AttemptEvent = z.infer<typeof AttemptEvent>

export const ProblemKind = z.enum(['build', 'read', 'compare', 'round', 'addsub', 'detective', 'multiply', 'factors', 'divide'])
export type ProblemKind = z.infer<typeof ProblemKind>

/** A single generated problem, consumed by a manipulative (spec §7/§10). */
export const ProblemSpec = z.object({
  id: z.string(),
  skill: Skill,
  kind: ProblemKind,
  prompt: z.string(),
  target: z.union([z.number(), z.string()]),
  homes: z.number().optional(),
  options: z.array(z.union([z.number(), z.string()])).optional(),
  place: z.string().optional(),
  bug: z.string().optional(),
  // numeric helpers for specific manipulatives
  n: z.number().optional(),
  low: z.number().optional(),
  high: z.number().optional(),
  mid: z.number().optional(),
  a: z.number().optional(),
  b: z.number().optional(),
  op: z.enum(['+', '-']).optional(),
  // division (genDivide): a ÷ b = quotient remainder remainder
  quotient: z.number().optional(),
  remainder: z.number().optional(),
})
export type ProblemSpec = z.infer<typeof ProblemSpec>

/** Content: a chapter is data walked by ChapterScene's step machine (spec §10). */
export interface StoryPanel {
  speaker?: string
  text: string
  vocab?: Record<string, string>
}
export type ChapterStep =
  | { type: 'story'; panels: StoryPanel[] }
  | { type: 'predict'; prompt: string; choices: string[] }
  | {
      type: 'comprehend'
      prompt: string
      deed: string
      options: { label: string; value: string }[]
      correct: string
      reread: Record<string, string>
      success: string
    }
  | { type: 'make'; build: ProblemSpec; intro?: string }
  | { type: 'place'; cottageNumber: number }
  | { type: 'reward'; line: string }
export interface Chapter {
  id: string
  weekId: string
  title: string
  season?: string
  steps: ChapterStep[]
}
