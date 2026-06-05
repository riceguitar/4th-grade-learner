/**
 * Week-6 chapters — the story data the ChapterScene step machine walks (spec §12).
 * Content is data, the engine is code: these chapters are pure data objects; no
 * rendering logic lives here. They follow the EXACT shapes of Week-3's chapters.ts
 * (Chapter / ChapterStep / ProblemSpec from '@/shared/types').
 *
 * Region: "The Candle Loft" — the first cool nights, when the village reaches for
 *   light. Up under the eaves works Wick the chandler, dipping and pouring by hand.
 * Value beat: PERSEVERANCE / careful repeated work — the same true motion, again
 *   and again, until the work is whole.
 * Reading focus: INFERENCE (reading between the lines) — the story shows, the
 *   reader concludes.
 *
 *   w6-ch1 "The First Cool Night" — arrival at the Candle Loft, a COMPREHEND beat
 *     about INFERENCE (Wick says nothing about being tired or proud, but the
 *     reader can tell he loves the slow work), then the first MAKE: a fraction
 *     MULTIPLY problem (each candle needs 2/5 cup of wax; for 3 candles, 6/5 cup),
 *     then PLACE the new cottage (number 9).
 *   w6-finale "The Loft Full of Light" — a short celebration: the candles poured,
 *     perseverance enacted, an honest gratitude beat.
 *
 * Cast: Alana (you), Wick the candlemaker (patient, steady — never rushes a pour),
 * a child named Bram learning the craft (eager, learning to slow down), plus Tova
 * (the Lantern-Keeper), Pip (the eager muddle), Wisp (the folded-paper companion).
 * Faith is enacted — patient hands, work finished true, gratitude spoken plainly —
 * never preached.
 */

import type { Chapter } from '@/shared/types'

const w6ch1: Chapter = {
  id: 'w6-ch1',
  weekId: 'week6',
  title: 'Chapter 1 — The First Cool Night',
  season: 'first cool nights · the candle loft',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'The first truly cool night of the year settles over Lanternhaven, and you climb a narrow stair to a loft beneath the eaves. Inside it is warm and golden. Rows of pale candles hang from racks like icicles turned soft, and a great kettle of wax steams on a low fire. This is the Candle Loft, where the village light is made by hand.',
          vocab: {
            loft: 'a high room tucked up under the roof of a building',
            chandler: 'a person whose craft is making candles',
          },
        },
        {
          text: 'A tall man stands at the kettle, dipping a row of wicks, lifting them, letting them cool, and dipping them again. Each time, the candles grow a little thicker. He does not hurry. He does the same slow motion over and over, and watches each one as if it were the only candle in the world.',
          vocab: {
            wick: 'the bit of string in the middle of a candle that holds the flame',
          },
        },
        {
          speaker: 'Wick, the chandler',
          text: '“Welcome up. I am Wick — yes, like the string in the middle. A fitting name for my trade.” He lifts the row, sets it to cool, and reaches for the next. “A candle is not made in one dip. It is made in many. The wax goes on a little at a time, and you must let each coat set before the next.”',
          vocab: {
            coat: 'one thin layer of something laid over another',
          },
        },
        {
          speaker: 'Bram',
          text: 'A boy about your age sits cross-legged with a half-dipped wick, frowning at it. “I keep wanting it done. I dip it twice and it is still so thin.” He blows out a breath. “Wick says the candle does not care how much I want it finished. It only cares that I pour true, again and again.”',
        },
        {
          speaker: 'Wick',
          text: 'Wick does not scold the boy. He only sets a hand on his shoulder and dips a wick beside him, slow and even, so Bram can match the pace. “There,” he says quietly. “Not faster. Truer. The same good motion, as many times as it takes.”',
          vocab: {
            persevere: 'to keep working carefully at something, even when it is slow',
          },
        },
        {
          speaker: 'Wisp',
          text: 'Wisp drifts up from your basket and hovers over the warm kettle, its paper edges glowing amber. “Pour a little, then a little, then a little more,” it hums. “That is how a small bit of wax, counted again and again, becomes a whole bright candle.”',
        },
      ],
    },
    {
      type: 'comprehend',
      prompt:
        'Wick never says he is proud of his work, or that he loves it. But the story shows it. Reading between the lines, what can you tell about how Wick feels about candlemaking?',
      deed: 'Wick works slowly and gently, and never rushes or scolds',
      options: [
        {
          label: 'He cares deeply about the craft and is patient — he would rather do it true than do it fast',
          value: 'patient',
        },
        {
          label: 'He is bored by the work and only wants to be finished as quickly as possible',
          value: 'bored',
        },
        {
          label: 'He is angry at Bram for being slow and wants him to leave the loft',
          value: 'angry',
        },
      ],
      correct: 'patient',
      reread: {
        bored:
          'Read the dipping scene again. Wick “does not hurry” and watches each candle “as if it were the only candle in the world.” A bored person rushes to be done — Wick chooses to go slow. What does choosing the slow, careful way tell you about how he feels?',
        angry:
          'Look back at the moment with Bram. Wick “does not scold the boy.” He sets a gentle hand on his shoulder and dips beside him so Bram can match his pace. Those are not angry actions. What kind of feeling do gentle, patient hands point to?',
      },
      success:
        'Yes — you read it between the lines. Wick never says “I love this,” but his slow hands, his patience, and his gentleness with Bram all show it. A reader can tell what a person feels by watching what they choose to do.',
    },
    {
      type: 'make',
      intro:
        'Wick sets three fresh wicks before you and ladles wax into a measuring cup. “Each candle drinks two-fifths of a cup of wax before it is full,” he says. “We are pouring three tonight. Count it all up — how much wax in all? Pour a little, then a little, then a little more, until you have the whole of it.”',
      build: {
        id: 'w6-build1',
        skill: 'fraction_multiply',
        kind: 'frac_mult',
        prompt: 'Each candle needs 2/5 of a cup of wax. For 3 candles, how much wax in all?',
        whole: 3,
        numer: 2,
        denom: 5,
        ansNum: 6,
        ansDen: 5,
        target: '6/5',
      },
    },
    {
      type: 'place',
      cottageNumber: 9,
    },
    {
      type: 'reward',
      line: 'Six-fifths of a cup — a cup full, and a little over. Wick nods, slow and pleased. “Counted true, a bit at a time.” A soft chime rings up through the loft, and a new lantern kindles above the ninth cottage. Patient work makes a warm light.',
    },
  ],
}

const w6finale: Chapter = {
  id: 'w6-finale',
  weekId: 'week6',
  title: 'Finale — The Loft Full of Light',
  season: 'first cool nights · the candles poured',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'By the deep of the night the racks are full. Candle after candle hangs cooling in the warm air, each one built coat over coat, a little at a time, until it is whole and white and ready to burn. The loft glows as if it were already lit.',
        },
        {
          speaker: 'Bram',
          text: '“I did not rush a single one,” Bram says, and you can hear that he can hardly believe it himself. “I wanted to. But I poured true instead — again and again — and look. They are even. They are beautiful.”',
          vocab: {
            even: 'the same all the way through, with no thin or lumpy parts',
          },
        },
        {
          speaker: 'Wick',
          text: '“That is the whole of the craft,” Wick says. “Not one grand pour, but a hundred small true ones. You measured the wax fair and counted it whole, traveler. Because of the careful work you did tonight, the village will have light through every cool night to come.”',
          vocab: {
            persevere: 'to keep working carefully at something, even when it is slow',
          },
        },
        {
          speaker: 'Tova',
          text: 'Tova climbs the loft stair with the Register under her arm, lantern swinging. “I came up to see who was keeping a light so late.” She smiles at the full racks. “Hands that do not give up — that is how Lanternhaven stays lit. A little at a time, faithfully, until the work is done.”',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp settles on the cooling rack, glowing soft and full among the candles. “A little, and a little, and a little more,” it hums, “becomes a whole loft full of light.”',
        },
        {
          text: 'You stand a moment in the warm amber glow, among rows of candles that did not exist this morning. Grateful — plainly, quietly grateful — for patient hands, for work finished true, and for light enough to share. Tomorrow these candles will go down into the village. Tonight, the loft is full, and so is your heart.',
        },
      ],
    },
  ],
}

export const WEEK6_CHAPTERS: Record<string, Chapter> = {
  'w6-ch1': w6ch1,
  'w6-finale': w6finale,
}

/** Load a Week-6 chapter by id; falls back to w6-ch1 so the walk never dead-ends. */
export function getWeek6Chapter(id: string): Chapter {
  return WEEK6_CHAPTERS[id] ?? WEEK6_CHAPTERS['w6-ch1']
}
