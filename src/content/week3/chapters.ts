/**
 * Week-3 chapters — the story data the ChapterScene step machine walks (spec §12).
 * Content is data, the engine is code: these chapters are pure data objects; no
 * rendering logic lives here. They follow the EXACT shapes of Week-1's chapters.ts
 * (Chapter / ChapterStep / ProblemSpec from '@/shared/types').
 *
 * Region: "The Mill & Orchard Lane" — high summer, the harvest is in.
 * Value beat: GENEROSITY / fair-sharing — so no one is left short.
 * Reading focus: CAUSE & EFFECT + SEQUENCING / summarizing.
 *
 *   w3-ch1 "The Long Lane in High Summer" — arrival at the Mill & Orchard, a
 *     COMPREHEND beat about CAUSE & EFFECT (a storm is coming, so the harvest must
 *     be shared today), then the first MAKE: a DIVIDE problem (share 12 baskets
 *     among 4 families = 3 each), then PLACE the new cottage (number 3).
 *   w3-finale "The Lane Lit at Dusk" — a short celebration: the harvest shared,
 *     generosity enacted, an honest gratitude beat.
 *
 * Cast: Alana (you), Doral the miller (division / diligence), Mara the
 * orchard-keeper's daughter (fair-sharing / generosity), plus Tova (the
 * Lantern-Keeper), Pip (the eager muddle), Wisp (the folded-paper companion).
 * Faith is enacted — fair shares, no one left short, gratitude spoken plainly —
 * never preached.
 */

import type { Chapter } from '@/shared/types'

const w3ch1: Chapter = {
  id: 'w3-ch1',
  weekId: 'week3',
  title: 'Chapter 1 — The Long Lane in High Summer',
  season: 'high summer · the harvest',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'The road dips and the lane opens wide and golden. This is Orchard Lane — apple trees in long rows, a slow creek, and at the bottom a great wooden mill, its wheel turning in the water. The air smells of cut wheat and warm fruit.',
          vocab: {
            orchard: 'a field of fruit trees planted in tidy rows',
            mill: 'a building where a big wheel grinds grain into flour',
          },
        },
        {
          text: 'It is high summer, and everything is ripe at once. Baskets of apples and sacks of grain are stacked along the lane, more than you have ever seen in one place.',
          vocab: { ripe: 'grown and ready to be picked and eaten' },
        },
        {
          speaker: 'Doral, the miller',
          text: '“Ah — a traveler, and just in time. I am Doral. I grind the grain and keep the count straight, for a count that is off leaves a family hungry come winter.” He wipes flour from his hands and nods toward the sky.',
          vocab: { diligence: 'doing careful work, all the way, every time' },
        },
        {
          speaker: 'Mara',
          text: 'A girl about your age hops down from a ladder with apples in her apron. “I am Mara — my mother keeps the orchard. Look at the clouds out past the hills. Father Doral, do you feel it? The wind has changed.”',
        },
        {
          speaker: 'Doral',
          text: '“I feel it. A storm is coming up the valley — by morning, rain. Wet grain rots; bruised fruit spoils. The harvest cannot wait in the lane.”',
          vocab: { spoil: 'to go bad, so it can no longer be used' },
        },
        {
          speaker: 'Wisp',
          text: 'Wisp flutters up from your basket, its paper edges glowing. “If the storm comes tonight, the harvest has to go *somewhere* safe tonight. That is a cause, and an effect!”',
        },
      ],
    },
    {
      type: 'comprehend',
      prompt:
        'Doral and Mara are hurrying. Why must the harvest be shared out among the families TODAY, before nightfall?',
      deed: 'a storm is coming up the valley by morning',
      options: [
        { label: 'Because a storm is coming, and rain would spoil grain and fruit left in the lane', value: 'storm' },
        { label: 'Because the families like to race to see who finishes first', value: 'race' },
        { label: 'Because the mill wheel only turns on summer afternoons', value: 'wheel' },
      ],
      correct: 'storm',
      reread: {
        race:
          'Read Doral’s words again — no one is racing. He said, “Wet grain rots; bruised fruit spoils.” The reason is the *storm*, not a contest. What happens to the harvest if the rain catches it in the lane?',
        wheel:
          'Look back at *why* they are hurrying. Doral pointed at the sky, not the wheel: “A storm is coming up the valley — by morning, rain.” The mill is fine. It is the weather that sets the clock. What is the cause that makes them share it today?',
      },
      success:
        'Exactly — that is the cause and the effect. The storm is coming (cause), so if the harvest sits in the lane it will spoil (effect). Sharing it out today, into dry cottages, is how no family is left short come winter.',
    },
    {
      type: 'make',
      intro:
        'Doral wheels out the first load: 12 baskets of apples, and 4 families waiting at the lane to carry them home. Share them out fairly — the same number to each family — so no one is left short. The number each family carries is the number you will paint on their new cottage door.',
      build: {
        id: 'w3-build1',
        skill: 'long_division',
        kind: 'divide',
        prompt: 'Share the harvest: 12 baskets among 4 families',
        target: 3,
        a: 12,
        b: 4,
        quotient: 3,
        remainder: 0,
      },
    },
    {
      type: 'place',
      cottageNumber: 3,
    },
    {
      type: 'reward',
      line: 'Three baskets to each door, and not one family left short. Mara grins and a soft chime rings down the lane — a new lantern glows above the third cottage. Fair shares make a warm light.',
    },
  ],
}

const w3finale: Chapter = {
  id: 'w3-finale',
  weekId: 'week3',
  title: 'Finale — The Lane Lit at Dusk',
  season: 'high summer · the storm held off',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'By the time the first fat raindrops touch the road, every basket and every sack is under a dry roof. The lane is empty of harvest and full of lit windows — one warm lantern over each cottage where a fair share was carried in.',
        },
        {
          speaker: 'Mara',
          text: '“We did it — and we did it together. Look: every family has the same, and not one was left short. That is how my mother says the orchard should always be shared.”',
        },
        {
          speaker: 'Doral',
          text: '“A count kept straight, and a share kept fair. That is the whole of it.” He rests a floury hand on your shoulder. “You divided it true, traveler. The village will eat through the winter because of the careful work you did today.”',
          vocab: { fair: 'giving everyone the same, so no one gets too little' },
        },
        {
          speaker: 'Tova',
          text: 'Tova arrives up the lane with the Register tucked under her arm, lantern swinging. “I heard the storm was racing you, and you beat it — by sharing, not by hurrying.” She smiles. “Lanternhaven keeps its people because its people keep each other.”',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp settles on the mill rail, glowing soft and full. “Storm outside, warm inside. Cause and effect, the cozy way.”',
        },
        {
          text: 'You stand a moment in the rain-smell and the lantern-light. Grateful — plainly, quietly grateful — for the harvest, for the dry roofs, and for hands that counted true. Tomorrow the wheel will turn again. Tonight, no one in the lane is hungry, and no one is alone.',
        },
      ],
    },
  ],
}

export const WEEK3_CHAPTERS: Record<string, Chapter> = {
  'w3-ch1': w3ch1,
  'w3-finale': w3finale,
}

/** Load a Week-3 chapter by id; falls back to w3-ch1 so the walk never dead-ends. */
export function getWeek3Chapter(id: string): Chapter {
  return WEEK3_CHAPTERS[id] ?? WEEK3_CHAPTERS['w3-ch1']
}
