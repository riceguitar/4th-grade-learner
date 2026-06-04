/**
 * Week-2 chapters — the Workshops Row (early summer), the story data the
 * ChapterScene step machine walks (same shape as `@/content/week1/chapters.ts`).
 * Content is data, the engine is code: these chapters are pure data objects.
 *
 *   w2-ch1     "The Workshops Row"   — arrival at the craftsmen's lane + a vocab
 *                                       front-load + a COMPREHEND beat about
 *                                       *motivation* (why Mr. Finch works the way
 *                                       he does — inference, not recall) that gates
 *                                       the first MAKE (multiply 12 × 4 to tile his
 *                                       workshop floor) + a PLACE on the village.
 *   w2-finale  "The Doors Stand Open" — a short celebratory beat: the workshops are
 *                                       ready, service enacted, the first makers
 *                                       come home to their benches.
 *
 * Region value beat: SERVICE / diligence — building well for someone else's sake.
 * Reading focus: INFERENCE + character MOTIVATION (meaning, never recall).
 *
 * Cast: Alana (you), Mr. Finch the carpenter (service / multiplication), plus
 * Tova (the Lantern-Keeper), Pip (the eager muddle), Wisp (the folded-paper
 * companion), and Mara from Week 1. Faith is enacted — careful work, a floor laid
 * straight so someone else can stand on it — never preached.
 */

import type { Chapter } from '@/shared/types'

const ch1: Chapter = {
  id: 'w2-ch1',
  weekId: 'week2',
  title: 'Chapter 1 — The Workshops Row',
  season: 'early summer · the makers arrive',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'Early summer warms the hill. Past Lantern Square, a new lane has been swept clean and lined with empty workshops — the Workshops Row, where the village\'s makers will mend, carve, and build.',
          vocab: {
            workshop: 'a room where a maker does their work — full of tools and good mess',
          },
        },
        {
          speaker: 'Tova, the Lantern-Keeper',
          text: '“The makers are coming with the summer carts,” Tova says, “but not one floor has been laid. A bench needs a true, flat floor under it, or every cut comes out crooked.”',
          vocab: { true: 'straight and even — no wobble, no lean' },
        },
        {
          speaker: 'Mr. Finch the carpenter',
          text: 'A broad, quiet man kneels in the first doorway, sorting square tiles into neat stacks. He does not look up. “Morning,” he says. “Mind the dust. I am measuring before I lay a single one.”',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp flutters down onto a tile and peers at the long, even rows already chalked on the ground. “Ooh — he drew the whole floor before he started! Why would he do all that first?”',
          vocab: { diligence: 'caring enough to do careful work, all the way through' },
        },
        {
          speaker: 'Mr. Finch',
          text: '“It is not my workshop,” Mr. Finch says, smoothing the chalk line with his thumb. “It is the basket-weaver\'s. She will spend her days on this floor. So I will lay it as if I had to stand on it myself.”',
        },
      ],
    },
    {
      type: 'comprehend',
      prompt: 'Mr. Finch measures the whole floor and chalks every row before he sets down even one tile. Why does he take such care over a floor that is not even his own?',
      deed: 'so the basket-weaver can do good work on a true, flat floor',
      options: [
        { label: 'He wants the floor to be the prettiest one on the Row', value: 'prettiest' },
        { label: 'He is laying it well so the basket-weaver can do good work on it', value: 'service' },
        { label: 'He is in a hurry to finish before the carts arrive', value: 'hurry' },
        { label: 'Tova told him exactly how every tile must go', value: 'told' },
      ],
      correct: 'service',
      reread: {
        prettiest:
          'Look again at what he said — he never mentions how it will *look*. He says the basket-weaver “will spend her days on this floor.” His care is for her work, not for praise.',
        hurry:
          'But he is going slowly on purpose — measuring first, chalking every row. A person in a hurry skips that. He is taking time so the floor comes out true the first time.',
        told:
          'Tova only said the floors were not laid yet. The reason Mr. Finch gives is his own: “It is the basket-weaver\'s… I will lay it as if I had to stand on it myself.” The care is his choice.',
      },
      success:
        'That is it. Mr. Finch builds well because someone else will live and work on what he makes. He lays the floor as if it were his own — that is service. Now let us help him lay it.',
    },
    {
      type: 'make',
      intro:
        'Mr. Finch chalked the floor in even rows: 12 tiles across, 4 rows deep. Build the floor as one whole — 12 × 4 — so the basket-weaver has true ground under her bench.',
      build: {
        id: 'w2-build1',
        skill: 'multiply',
        kind: 'multiply',
        prompt: 'Tile Mr. Finch\'s workshop floor: 12 × 4',
        target: 48,
        a: 12,
        b: 4,
      },
    },
    {
      type: 'place',
      cottageNumber: 48,
    },
  ],
}

const finale: Chapter = {
  id: 'w2-finale',
  weekId: 'week2',
  title: 'Finale — The Doors Stand Open',
  season: 'early summer · the workshops ready',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'By evening every floor on the Workshops Row is laid — tile by even tile, row by counted row. The summer carts roll in at dusk, and one by one the makers find their doors already open, swept, and waiting.',
        },
        {
          speaker: 'Mr. Finch',
          text: 'The basket-weaver steps onto her new floor and rocks once on her heels — no wobble, no lean, true as a chalk line. Mr. Finch only nods. “Good,” he says. “It will hold.”',
        },
        {
          speaker: 'Tova',
          text: '“You counted these floors out as carefully as he did,” Tova tells you, “not because they were yours, but because someone else would stand on them. That is how a village gets built — each one laying good ground for the next.”',
          vocab: { service: 'doing good work for someone else\'s sake, not your own' },
        },
        {
          speaker: 'Wisp',
          text: 'Wisp turns a slow happy loop above the lit Row. “Look — every workshop has a lantern now, and every lantern has a floor under it. We built it well!”',
        },
      ],
    },
    {
      type: 'reward',
      line: 'A warm chime runs the length of the Row. The Workshops glow, and the makers settle in to begin — on ground you helped lay true.',
    },
  ],
}

export const WEEK2_CHAPTERS: Record<string, Chapter> = {
  'w2-ch1': ch1,
  'w2-finale': finale,
}

/** Load a Week-2 chapter by id; falls back to ch1 so the walk never dead-ends. */
export function getWeek2Chapter(id: string): Chapter {
  return WEEK2_CHAPTERS[id] ?? WEEK2_CHAPTERS['w2-ch1']
}
