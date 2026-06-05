/**
 * Week-10 chapters — the story data the ChapterScene step machine walks (spec §12).
 * Content is data, the engine is code: these chapters are pure data objects; no
 * rendering logic lives here. They follow the EXACT shapes of Week-3's chapters.ts
 * (Chapter / ChapterStep / ProblemSpec from '@/shared/types').
 *
 * Region: "The Festival of Lanterns" — first frost, the whole village gathers.
 * Value beat: GRATITUDE & community — the village lit together, no one alone.
 * Reading focus: RETELL / summarize the whole adventure, from end to end.
 *
 *   w10-ch1 "The Festival of Lanterns" — the grand finale. The cast from every
 *     region returns for the first-frost festival. A COMPREHEND beat that asks
 *     Alana to RETELL the whole journey, then the last MAKE: a fraction add
 *     (4/6 + 1/6 of the garland lit = 5/6 glowing), then PLACE the hundredth
 *     cottage, then a warm reward.
 *   w10-finale "The Whole Village Lit" — a celebration: the math accomplished,
 *     gratitude spoken plainly, the village glowing together at the frost.
 *
 * Cast: the whole journey returns — Tova (the Lantern-Keeper), Pip (the eager
 * muddle), Wisp (the folded-paper lantern-sprite who has guided every step), and
 * friends gathered in from every region. Faith is enacted — gratitude spoken,
 * the village lit together so no one stands in the dark — never preached.
 */

import type { Chapter } from '@/shared/types'

const w10ch1: Chapter = {
  id: 'w10-ch1',
  weekId: 'week10',
  title: 'Chapter 1 — The Festival of Lanterns',
  season: 'first frost · the whole village gathers',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'The first frost came in the night, and the morning is all silver and breath-cloud. But no one in Lanternhaven minds the cold today, because today is the Festival of Lanterns — the one night a year when every window, every gate, and every garland in the village is lit at once.',
          vocab: {
            frost: 'a thin white coat of tiny ice that forms on cold mornings',
            festival: 'a special day when a whole village gathers to celebrate together',
          },
        },
        {
          text: 'You walk down the lane and the whole journey is here at once. Doral the miller, Mara from the orchard, the river-folk, the map-makers, the dollhouse decorators — friends from every region you have ever crossed, all come in to the square with lanterns under their arms.',
        },
        {
          speaker: 'Pip',
          text: 'Pip comes barreling through the frost, half-tangled in a string of paper lanterns. “You came! You CAME! Oh, it is the best night, it is the warmest cold night of the whole year, and I have only dropped my lanterns twice so far!”',
        },
        {
          speaker: 'Tova',
          text: 'Tova waits by the great square with the Register under her arm, lantern swinging. “Look how far you have come, traveler. Fractions, decimals, the shapes of rooms and fields — a whole year of careful work. Tonight we light it all.”',
          vocab: {
            garland: 'a long rope of flowers, leaves, or little lanterns hung up as a decoration',
          },
        },
        {
          speaker: 'Wisp',
          text: 'Wisp flutters up, brighter than you have ever seen it, its folded-paper edges glowing gold. “I have been with you since the very first lantern. Before we light the square, will you tell me the whole story? The whole adventure, start to now?”',
          vocab: {
            retell: 'to tell a story over again in your own words, in the right order',
          },
        },
        {
          text: 'All around the square, faces turn to you — warm, waiting, grateful. The village has come together, and they want to hear how the journey went. The frost glitters. The lanterns wait, unlit, for the story to be told.',
        },
      ],
    },
    {
      type: 'comprehend',
      prompt:
        'Wisp asks you to RETELL the whole adventure. Which retelling sums up the journey best — what you actually did, region after region, all the way to tonight?',
      deed: 'retell the whole journey from the first lantern to the festival',
      options: [
        {
          label:
            'You traveled region to region, learning fractions, decimals, and the shapes of rooms and fields — and at each place you helped, so tonight the whole village gathers to light the Festival together.',
          value: 'whole',
        },
        {
          label:
            'You stayed in one cottage the entire time and never met anyone, and the festival is only for Pip and Tova.',
          value: 'alone',
        },
        {
          label:
            'You raced every villager to win the most lanterns, and tonight you light the square all by yourself to prove you were fastest.',
          value: 'race',
        },
      ],
      correct: 'whole',
      reread: {
        alone:
          'Read the journey back in your mind — you did not stay in one cottage. You crossed region after region: Doral’s orchard lane, the river, the rooms and fields, and you met friends everywhere. Look around the square tonight. Who has come? Try the retelling that holds the WHOLE journey.',
        race:
          'Remember the heart of every place you visited — it was never a race. In the orchard you shared so no family was left short; at every stop the help added up for everyone. Tonight the village lights the square TOGETHER, not one person winning. Which retelling tells it that way?',
      },
      success:
        'That is the whole story, told true. Region after region — the orchard, the river, the rooms and the fields — you learned, and you helped, and the help added up. That is why the whole village is here tonight: not one person at a time, but everyone, together.',
    },
    {
      type: 'make',
      intro:
        'Wisp leads you to the festival garland strung across the square — a long rope of paper lanterns waiting for the dark. Some are already lit, and more are flickering on. Add them up, so we know how much of the garland glows before we light the rest together.',
      build: {
        id: 'w10-build1',
        skill: 'fraction_add_sub',
        kind: 'frac_addsub',
        prompt:
          'For the festival garland: 4/6 of the lanterns are lit and 1/6 more flicker on. What fraction glows now?',
        numer: 4,
        denom: 6,
        numer2: 1,
        denom2: 6,
        op: '+',
        ansNum: 5,
        ansDen: 6,
        target: '5/6',
      },
    },
    {
      type: 'place',
      cottageNumber: 100,
    },
    {
      type: 'reward',
      line: 'Five-sixths of the garland blazes to life, and a great soft chime rolls across the square. The hundredth lantern rises over the hundredth cottage door — the last one, the one that finishes the village. The whole of Lanternhaven glows at once, and the frost turns to gold.',
    },
  ],
}

const w10finale: Chapter = {
  id: 'w10-finale',
  weekId: 'week10',
  title: 'Finale — The Whole Village Lit',
  season: 'first frost · the village glowing together',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'For one held breath the square is dark. Then, all at once, every lantern catches — the garland, the windows, the gate-posts, the hundred cottage doors — and Lanternhaven stands lit from end to end against the frost. It is the most light you have ever seen gathered in one place.',
        },
        {
          speaker: 'Tova',
          text: '“A whole year,” Tova says quietly, watching the glow. “Fractions shared out fair, decimals counted true, the shapes of rooms and fields measured right. Every lantern up there is a thing you learned, traveler. Look how much light that turned out to be.”',
          vocab: {
            gratitude: 'the warm feeling of being thankful, and saying so',
          },
        },
        {
          speaker: 'Mara',
          text: 'Mara finds you in the crowd, apples still in her apron from the orchard. “You came to my lane in high summer and made sure no family was left short. I never forgot it. None of us did. That is why we are all here.”',
        },
        {
          speaker: 'Pip',
          text: 'Pip, miraculously holding all his lanterns at last, beams up at the square. “Everybody is here. EVERYBODY. The whole village, lit together, and nobody — not even me — is standing in the dark.”',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp settles on your shoulder, glowing full and steady and gold. “I was the first little light you ever lit, way back at the start. And now look.” It is quiet a moment. “Thank you for letting me come along the whole way.”',
        },
        {
          text: 'You stand in the frost and the festival-light, and the feeling is simple and plain: grateful. Grateful for the long journey, for the math that turned into light, for the friends from every region, and for a village that gathered so no one would be alone tonight. Lanternhaven is lit, every window of it, and you helped light it. The first frost glitters, and the whole village glows.',
        },
      ],
    },
  ],
}

export const WEEK10_CHAPTERS: Record<string, Chapter> = {
  'w10-ch1': w10ch1,
  'w10-finale': w10finale,
}

/** Load a Week-10 chapter by id; falls back to w10-ch1 so the walk never dead-ends. */
export function getWeek10Chapter(id: string): Chapter {
  return WEEK10_CHAPTERS[id] ?? WEEK10_CHAPTERS['w10-ch1']
}
