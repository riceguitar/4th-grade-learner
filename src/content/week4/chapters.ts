/**
 * Week-4 chapters — the story data the ChapterScene step machine walks (spec §12).
 * Content is data, the engine is code: these chapters are pure data objects; no
 * rendering logic lives here. They follow the EXACT shapes of Week-3's chapters.ts
 * (Chapter / ChapterStep / ProblemSpec from '@/shared/types').
 *
 * Region: "Ribbon Row" — late summer, the weaver's lane.
 * Value beat: HONESTY in measuring — a fair length, truly cut.
 * Reading focus: MAIN IDEA & supporting DETAIL.
 *
 *   w4-ch1 "Ribbon Row in Late Summer" — arrival at the weaver's lane and Adaia's
 *     loom, a COMPREHEND beat about MAIN IDEA & DETAIL (an honest measure is the
 *     whole of the work), then the first MAKE: a FRACTION-EQUIVALENCE problem
 *     (1/2 of the bolt = 2/4), then PLACE the new cottage (number 12).
 *   w4-finale "The Lane Hung with Ribbons" — a short celebration: ribbons cut true,
 *     honesty enacted, an honest gratitude beat.
 *
 * Cast: Alana (you), Adaia the weaver (precision / honest measure), her apprentice,
 * plus Tova (the Lantern-Keeper), Pip (the eager muddle), Wisp (the folded-paper
 * companion). Faith is enacted — a length cut true, never an inch shaved, gratitude
 * spoken plainly — never preached.
 */

import type { Chapter } from '@/shared/types'

const w4ch1: Chapter = {
  id: 'w4-ch1',
  weekId: 'week4',
  title: 'Chapter 1 — Ribbon Row in Late Summer',
  season: 'late summer · the weaver’s lane',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'The lane narrows and grows colorful. This is Ribbon Row — long ribbons in every shade strung between the houses like a hundred small rivers of silk. At the end stands a tall shop with a loom in the window, its threads catching the late-summer light.',
          vocab: {
            loom: 'a wooden frame that holds threads tight while they are woven into cloth',
            bolt: 'a long roll of cloth or ribbon, wound up so it can be measured and cut',
          },
        },
        {
          text: 'It is late summer, and the row is busy before the cool comes. Bolts of ribbon lean in every doorway, and a measuring stick — worn smooth and marked with careful lines — rests on each sill.',
          vocab: { measure: 'to find exactly how long, how much, or how big a thing is' },
        },
        {
          speaker: 'Adaia, the weaver',
          text: '“Welcome to the Row, traveler. I am Adaia. I weave, and I cut, and above all I measure true. A ribbon sold short is a small lie tied up with a bow — and I will not tie it.” She sets her shears down with a quiet click.',
          vocab: { precise: 'exact and careful, with nothing too much and nothing too little' },
        },
        {
          speaker: 'the apprentice',
          text: 'A boy at the loom looks up, a half-cut ribbon in his hands. “I am her apprentice. Yesterday I cut a length a little short to save the cloth. Adaia made me cut a new one — the right length — and give the first away.”',
        },
        {
          speaker: 'Adaia',
          text: '“Saving cloth by shaving an inch is no saving at all,” she says, not unkindly. “The buyer trusted us. Half a bolt must be half — truly half — or it is not half at all. Here, let me show you what *half* really means.”',
          vocab: { honest: 'telling the truth and dealing fairly, even when no one is watching' },
        },
        {
          speaker: 'Wisp',
          text: 'Wisp unfolds from your basket, its paper edges glowing soft. “Half a bolt… cut into four equal parts instead, and *two* of those parts is the very same length. One-half and two-fourths — different names, same ribbon!”',
        },
      ],
    },
    {
      type: 'comprehend',
      prompt:
        'Adaia teaches her apprentice, cuts a new ribbon, and gives the short one away. What is the MAIN IDEA — the one big thing this whole scene is about?',
      deed: 'a length must be measured true, even when no one is watching',
      options: [
        { label: 'A measure must be honest — a half is only a half if it is truly half', value: 'honest' },
        { label: 'Ribbons come in many bright colors all along the Row', value: 'colors' },
        { label: 'The apprentice is faster at the loom than Adaia is', value: 'faster' },
      ],
      correct: 'honest',
      reread: {
        colors:
          'The colors are a lovely *detail*, but they are not what the scene is *about*. Read Adaia’s words again: “A ribbon sold short is a small lie… and I will not tie it.” The bright ribbons decorate the lane — but the big idea is what she does with her shears. What does she insist on, every time she cuts?',
        faster:
          'Look back — no one is racing, and speed is never the point. The apprentice cut a ribbon *short*, and Adaia made him cut it again, the right length. The scene is not about who is quick. It is about what makes a cut *fair*. What is the one big thing she teaches him?',
      },
      success:
        'Yes — that is the main idea, and the bright ribbons and the busy loom are the supporting details around it. Adaia measures true and teaches the apprentice to do the same, even to give away a length cut short. An honest measure is the whole of her work.',
    },
    {
      type: 'make',
      intro:
        'Adaia unrolls a fresh bolt and hands you the shears. “A buyer wants exactly half of this bolt. But my marks here cut the bolt into four equal parts — fourths. So tell me: how many of those fourths make the same length as one-half? Cut it true, and the number you find is the number we will paint on the new cottage door.”',
      build: {
        id: 'w4-build1',
        skill: 'fraction_equiv',
        kind: 'frac_equiv',
        prompt: 'Cut a ribbon: 1/2 of the bolt is the same as how many fourths?',
        numer: 1,
        denom: 2,
        ansNum: 2,
        ansDen: 4,
        target: '2/4',
      },
    },
    {
      type: 'place',
      cottageNumber: 12,
    },
    {
      type: 'reward',
      line: 'Two-fourths, cut clean and true — the very same length as a half, and not a thread short. Adaia nods her precise nod, the apprentice grins, and a soft chime rings down the Row. A new lantern glows above the twelfth cottage. An honest measure makes a warm light.',
    },
  ],
}

const w4finale: Chapter = {
  id: 'w4-finale',
  weekId: 'week4',
  title: 'Finale — The Lane Hung with Ribbons',
  season: 'late summer · every length cut true',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'By dusk the Row is finished and gleaming. Every bolt is measured, every length cut, and ribbons hang from sill to sill in long, even rows — each one true to the last, not a thread too short or too long.',
        },
        {
          speaker: 'Adaia',
          text: '“Look down the lane,” she says quietly. “Every ribbon there was cut by an honest hand. A half that is truly half. A fourth that is truly a fourth. That is the whole of the craft — not the weaving, not the colors, but the truth in the measure.”',
          vocab: { true: 'exactly right and honest, with nothing changed to fool anyone' },
        },
        {
          speaker: 'the apprentice',
          text: '“I understand now,” the boy says, winding the last bolt. “One-half, two-fourths, three-sixths — so many names, but the honest length is always the same. You taught me to name it true and to cut it true.”',
        },
        {
          speaker: 'Tova',
          text: 'Tova comes up the Row with the Register under her arm, her lantern swinging. “I heard you measured true all day, even when it cost you cloth.” She smiles. “Lanternhaven trusts its weavers because its weavers can be trusted. That trust is worth more than any bolt.”',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp settles on a strung ribbon, glowing soft and full. “Equal parts, honest names, fair lengths. The cozy math of telling the truth.”',
        },
        {
          text: 'You stand a moment in the ribbon-light, the lane all color and quiet. Grateful — plainly, quietly grateful — for the loom, for the shears, and for a hand taught to measure true. Tomorrow the bolts will roll out again. Tonight, every ribbon on the Row is honest, and not one buyer was left short.',
        },
      ],
    },
  ],
}

export const WEEK4_CHAPTERS: Record<string, Chapter> = {
  'w4-ch1': w4ch1,
  'w4-finale': w4finale,
}

/** Load a Week-4 chapter by id; falls back to w4-ch1 so the walk never dead-ends. */
export function getWeek4Chapter(id: string): Chapter {
  return WEEK4_CHAPTERS[id] ?? WEEK4_CHAPTERS['w4-ch1']
}
