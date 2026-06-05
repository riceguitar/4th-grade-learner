/**
 * Week-5 chapters — the story data the ChapterScene step machine walks (spec §12).
 * Content is data, the engine is code: these chapters are pure data objects; no
 * rendering logic lives here. They follow the EXACT shapes of Week-3's chapters.ts
 * (Chapter / ChapterStep / ProblemSpec from '@/shared/types').
 *
 * Region: "The Bakehouse" — late summer, the warm ovens.
 * Value beat: HOSPITALITY / sharing food so all are fed.
 * Reading focus: SEQUENCE / following the steps of a recipe in order.
 * Math taught: FRACTIONS — add & subtract with like denominators.
 *
 *   w5-ch1 "The Warm Ovens" — arrival at the Bakehouse, a COMPREHEND beat about
 *     SEQUENCE (the right order of the bread-making steps), then the first MAKE: a
 *     fraction ADD problem (3/8 seeded + 2/8 plain = 5/8 of the trays baked), then
 *     PLACE the new cottage (number 8).
 *   w5-finale "The Long Table at Dusk" — a short celebration: the bread shared,
 *     hospitality enacted, an honest gratitude beat.
 *
 * Cast: Alana (you), Brannon the baker (generous, orderly), a hungry traveler at
 * the door, plus Tova (the Lantern-Keeper), Pip (the eager muddle), Wisp (the
 * folded-paper companion). Faith is enacted — a stranger fed, a fair share kept,
 * gratitude spoken plainly — never preached.
 */

import type { Chapter } from '@/shared/types'

const w5ch1: Chapter = {
  id: 'w5-ch1',
  weekId: 'week5',
  title: 'Chapter 1 — The Warm Ovens',
  season: 'late summer · the bakehouse',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'You follow the smell before you ever see the door — warm bread on the late-summer air, the best smell in all of Lanternhaven. At the end of the row stands the Bakehouse, low and round, with two great brick ovens breathing heat into the cooling evening.',
          vocab: {
            bakehouse: 'a small building with ovens, where bread is baked',
            oven: 'a hot stone box that bakes bread and pies',
          },
        },
        {
          text: 'Inside, every surface is dusted with flour and lined up neat as soldiers: bowls in a row, trays in a stack, jars of seeds and salt each in its place. Nothing is out of order, and yet it is the coziest room you have stepped into.',
          vocab: { hearth: 'the warm stone floor and front of an oven, where the fire lives' },
        },
        {
          speaker: 'Brannon, the baker',
          text: '“Welcome, welcome — mind the trays. I am Brannon. Bread is a patient craft: you do the steps in their right order, or you get a sad flat loaf and a sadder face.” He laughs, kind and floury, and slides a tray toward the heat.',
          vocab: { knead: 'to push and fold the dough with your hands until it turns soft and stretchy' },
        },
        {
          speaker: 'Pip',
          text: 'Pip is already up on a stool, sleeves rolled, flour on his nose. “I helped! I put the bread in the oven first and THEN I mixed the dough!” Brannon raises a gentle eyebrow. Pip’s ears go pink. “…that is not the right order, is it.”',
        },
        {
          text: 'A soft knock at the door. A traveler stands there, road-dusty and thin, hat in hand. “I have come a long way,” the stranger says quietly, “and I have nothing to trade for supper.” Brannon does not even pause. “Then you have come to the right door. We always bake more than we need — for exactly this.”',
          vocab: { hospitality: 'making a stranger or a guest feel welcome, and seeing that they are fed' },
        },
        {
          speaker: 'Wisp',
          text: 'Wisp drifts up from your basket, paper edges glowing warm in the oven-light. “A full table and an open door,” it whispers. “First we get the steps in order — then everyone eats. Even the one who knocked with empty hands.”',
        },
      ],
    },
    {
      type: 'comprehend',
      prompt:
        'Pip muddled the order. Bread must be made in the RIGHT sequence. Which set of steps is in the correct order, from first to last?',
      deed: 'doing the steps of the recipe in their right order',
      options: [
        {
          label: 'First mix the dough, then knead it, then let it rise, and only then bake it in the oven',
          value: 'right',
        },
        {
          label: 'First bake it in the oven, then mix the dough, then knead it, then let it rise',
          value: 'bakefirst',
        },
        {
          label: 'First let it rise, then bake it, then mix the dough, and knead it last',
          value: 'risefirst',
        },
      ],
      correct: 'right',
      reread: {
        bakefirst:
          'Think it through like Brannon would — you cannot bake bread that does not exist yet. Pip tried that and got pink ears! The dough has to be *made* before it can go in the oven. Which step has to come first of all?',
        risefirst:
          'Read the steps again in order. Dough can only rise *after* it has been mixed and kneaded — there is nothing to rise until you have made it. And baking comes at the very end, not the middle. What is the very first thing your hands do?',
      },
      success:
        'Just so — mix, then knead, then rise, then bake. A recipe is a sequence: each step rests on the one before it. Get the order right, and the loaf comes out tall and golden every time.',
    },
    {
      type: 'make',
      intro:
        'Two trays come out of the ovens together — one tray scattered with seeds, one left plain for the little ones. Brannon wants to know how much of the baking is done so far. Add the two like-eighths together to find the fraction of trays that are baked in all.',
      build: {
        id: 'w5-build1',
        skill: 'fraction_add_sub',
        kind: 'frac_addsub',
        prompt: 'Two trays of rolls: 3/8 are seeded and 2/8 are plain. What fraction is baked in all?',
        numer: 3,
        denom: 8,
        numer2: 2,
        denom2: 8,
        op: '+',
        ansNum: 5,
        ansDen: 8,
        target: '5/8',
      },
    },
    {
      type: 'place',
      cottageNumber: 8,
    },
    {
      type: 'reward',
      line: 'Five-eighths of the trays out and cooling, and the smell of them fills the whole row. A soft chime rings, and a new lantern kindles above the eighth cottage — the Bakehouse glows, and its door stays open. Warm bread shared makes a warm light.',
    },
  ],
}

const w5finale: Chapter = {
  id: 'w5-finale',
  weekId: 'week5',
  title: 'Finale — The Long Table at Dusk',
  season: 'late summer · the table laid',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'When the last tray comes out, Brannon does not put the bread on a shelf to sell. He carries it to a long wooden table by the open door and lays loaf after loaf down its length, until the table is full and the room smells like a feast.',
        },
        {
          speaker: 'Brannon',
          text: '“There — eighths and eighths, all added up to plenty.” He sets the seeded rolls beside the plain. “You counted the fractions true, traveler. Now look: more than enough. That is how a bakehouse should always end the day.”',
          vocab: { plenty: 'more than enough — so much that there is some to share' },
        },
        {
          speaker: 'Brannon',
          text: 'The road-weary stranger lingers at the threshold, unsure. Brannon waves them in at once and breaks a warm loaf into their hands. “Sit. Eat. You knocked with empty hands and that is reason enough. No one leaves this door hungry.”',
        },
        {
          speaker: 'Tova',
          text: 'Tova arrives with the Register and her swinging lantern, breathing in the bread-smell. “A full table and an open door,” she says softly. “Lanternhaven feeds whoever knocks. You added the shares right, and so there was enough for the one nobody expected.”',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp settles on the warm hearth-stone, glowing full and content. “Steps in order, fractions added, a stranger fed. Three-eighths and two-eighths and a whole open heart.”',
        },
        {
          text: 'You stand in the bread-light at the long table, the hungry one eating, the loaves still warm. Grateful — plainly, quietly grateful — for the ovens, for hands that kept the count true, and for a door that opens to a stranger. Tomorrow the fires will be lit again. Tonight, the table is full, and no one who knocked is left hungry.',
        },
      ],
    },
  ],
}

export const WEEK5_CHAPTERS: Record<string, Chapter> = {
  'w5-ch1': w5ch1,
  'w5-finale': w5finale,
}

/** Load a Week-5 chapter by id; falls back to w5-ch1 so the walk never dead-ends. */
export function getWeek5Chapter(id: string): Chapter {
  return WEEK5_CHAPTERS[id] ?? WEEK5_CHAPTERS['w5-ch1']
}
