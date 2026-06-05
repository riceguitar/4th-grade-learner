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
  // Weeks 4–6 — fractions (the most-repeated strand)
  'fraction_equiv',
  'fraction_compare',
  'fraction_add_sub',
  'fraction_multiply',
  // Week 7 — decimals
  'decimal_understand',
  'decimal_compare',
  // Week 8 — measurement, area & perimeter
  'area_perimeter',
  'measure_convert',
  // Week 9 — geometry & angles
  'angle_measure',
  'classify_geometry',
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

export const ProblemKind = z.enum([
  'build', 'read', 'compare', 'round', 'addsub', 'detective', 'multiply', 'factors', 'divide',
  // Weeks 4–6 — fractions (build kinds render through <FractionBar>;
  // frac_compare is multiple-choice through <ChoicePicker>)
  'frac_equiv', 'frac_addsub', 'frac_mult', 'frac_compare',
  // Week 7 — decimals (dec_build → <DecimalGrid>, dec_compare → <ChoicePicker>)
  'dec_build', 'dec_compare',
  // Week 8 — area / perimeter (→ <AreaPerimeter>) + conversion (→ <ChoicePicker>)
  'area_perimeter', 'convert',
  // Week 9 — angles (→ <AngleTool>) + geometry classification (→ <ChoicePicker>)
  'angle', 'classify',
])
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
  // Weeks 4–6 fractions: one or two fractions (numer/denom), plus an optional
  // whole-number multiplier and the answer fraction (ansNum/ansDen).
  numer: z.number().optional(),
  denom: z.number().optional(),
  numer2: z.number().optional(),
  denom2: z.number().optional(),
  whole: z.number().optional(),
  ansNum: z.number().optional(),
  ansDen: z.number().optional(),
  // Week 8 area/perimeter: which measure is asked + an optional unit label.
  metric: z.enum(['area', 'perimeter']).optional(),
  unit: z.string().optional(),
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
