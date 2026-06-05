/**
 * Week-7 chapters — the story data the ChapterScene step machine walks (spec §12).
 * Content is data, the engine is code: these chapters are pure data objects; no
 * rendering logic lives here. They follow the EXACT shapes of Week-3's chapters.ts
 * (Chapter / ChapterStep / ProblemSpec from '@/shared/types').
 *
 * Region: "The Coin Mint" — autumn, the counting house.
 * Math taught: DECIMALS — tenths & hundredths, notation, comparison.
 * Value beat: HONESTY with money & exact measure — a true count, weighed fair.
 * Reading focus: VOCABULARY in context.
 *
 *   w7-ch1 "The Counting House in Autumn" — arrival at the Coin Mint, a COMPREHEND
 *     beat about VOCABULARY in context (what "hundredths" means as Master Cobble
 *     uses it), then the first MAKE: a DECIMAL-BUILD problem (shade 0.37 — thirty-
 *     seven hundredths — of a silver piece on the coin-grid), then PLACE the new
 *     cottage (number 10).
 *   w7-finale "The Lanterns Over the Mint" — a short celebration: the measure kept
 *     true, honesty enacted, an honest gratitude beat.
 *
 * Cast: Alana (you), Master Cobble the mint-keeper (exact, trustworthy), and his
 * apprentice (learning the honest weight), plus Tova (the Lantern-Keeper), Pip
 * (the eager muddle), Wisp (the folded-paper companion).
 * Faith is enacted — an exact count, a fair weight, an honest word — never preached.
 */

import type { Chapter } from '@/shared/types'

const w7ch1: Chapter = {
  id: 'w7-ch1',
  weekId: 'week7',
  title: 'Chapter 1 — The Counting House in Autumn',
  season: 'autumn · the counting house',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'The lane turns to cobblestone and climbs to a tall stone house with a brass bell above the door. This is the Coin Mint — the counting house — where the village silver is weighed and the true count is kept. Leaves the color of copper drift past the windows. Inside, everything ticks and gleams.',
          vocab: {
            mint: 'a place where coins are made, weighed, and counted',
            'counting house': 'a room where money is measured and the records are kept',
          },
        },
        {
          text: 'Long tables hold tiny brass scales, each with two little pans. On the wall hang square grids of a hundred small boxes, ten across and ten down, for measuring out exact amounts of silver. A man in a grey apron looks up from a ledger and sets down his pen.',
          vocab: {
            scales: 'a tool with two pans that shows which side is heavier',
          },
        },
        {
          speaker: 'Master Cobble',
          text: '“Welcome, traveler. I am Master Cobble, keeper of the Mint. Here we do not guess at silver — we measure it true, down to the smallest part. A count that is even a little off is the same as a lie, and I will not keep one.”',
          vocab: {
            measure: 'to find the exact size or amount of something',
          },
        },
        {
          speaker: 'the apprentice',
          text: 'A boy not much older than you stands at the next table, sleeves rolled up, a smudge of silver-dust on his cheek. “I am the apprentice. Master Cobble is teaching me the weights. He says one whole silver piece can be split into a hundred tiny parts — he calls each part a hundredth.”',
          vocab: {
            hundredth: 'one piece when a whole is split into a hundred equal parts',
          },
        },
        {
          speaker: 'Master Cobble',
          text: '“Just so. Look at the grid: a hundred boxes for one whole coin. Ten boxes is a tenth — that is one row. Thirty-seven boxes is thirty-seven hundredths. We write it small and exact: a dot, a three, a seven. Point three seven. The dot tells you we have left the whole numbers and entered the little parts.”',
          vocab: {
            tenth: 'one piece when a whole is split into ten equal parts — one full row of the grid',
          },
        },
        {
          speaker: 'Wisp',
          text: 'Wisp flutters up from your basket, its paper edges glowing soft as a candle. “A dot, and then the little parts. Tenths in the first place, hundredths in the second. I like this house — everything here means exactly what it says.”',
        },
      ],
    },
    {
      type: 'comprehend',
      prompt:
        'Master Cobble keeps using the word “hundredth.” From the way he talks about the grid and the silver, what does ONE hundredth mean here?',
      deed: 'a hundred boxes on the grid stand for one whole coin',
      options: [
        { label: 'One piece when a whole coin is split into a hundred equal parts — one little box on the grid', value: 'part' },
        { label: 'A coin worth one hundred pieces of silver all by itself', value: 'big' },
        { label: 'The hundredth person to walk into the counting house today', value: 'count' },
      ],
      correct: 'part',
      reread: {
        big:
          'Read Master Cobble again — he is not making the coin bigger, he is splitting it smaller. He said one whole coin “can be split into a hundred tiny parts.” A hundredth is one of those *small* parts, not a hundred coins. How many boxes on the grid make ONE whole?',
        count:
          'He is not counting people — he is counting parts of a coin. Look at the grid: “a hundred boxes for one whole coin.” A hundredth is one of those hundred boxes. What is the whole being divided into a hundred pieces?',
      },
      success:
        'Exactly — a hundredth is one of a hundred equal parts of the whole. One box on the grid. That is how Master Cobble keeps the count so honest: he can measure silver right down to the smallest true part, and write it plainly as a dot and two little numbers.',
    },
    {
      type: 'make',
      intro:
        'Master Cobble slides a silver-grid in front of you — a hundred small boxes, ten across and ten down, standing for one whole silver piece. “A customer is owed thirty-seven hundredths of a coin,” he says. “Not a box more, not a box less. Shade it true, and we write it: point three seven.” The number of whole cottages this honest work will light is waiting at the lane below.',
      build: {
        id: 'w7-build1',
        skill: 'decimal_understand',
        kind: 'dec_build',
        prompt: 'Shade the coin-grid to show 0.37 of a silver piece (thirty-seven hundredths).',
        n: 0.37,
        target: '0.37',
      },
    },
    {
      type: 'place',
      cottageNumber: 10,
    },
    {
      type: 'reward',
      line: 'Thirty-seven boxes shaded — not a one too many. Master Cobble checks the scale, nods once, and the brass bell gives a soft, true chime. A new lantern glows above the tenth cottage. An honest measure makes a steady light.',
    },
  ],
}

const w7finale: Chapter = {
  id: 'w7-finale',
  weekId: 'week7',
  title: 'Finale — The Lanterns Over the Mint',
  season: 'autumn · the count kept true',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'By evening the ledger is full of small, exact numbers — tenths and hundredths, each one weighed and shaded true. The counting house glows amber, and out the tall windows the lane is dotted with lit cottage windows, one new lantern for every honest measure carried down.',
        },
        {
          speaker: 'the apprentice',
          text: '“I see it now,” the apprentice says, wiping the silver-dust from his cheek. “The dot, the tenths, the hundredths — and never a box more than is owed. I thought being exact would be slow and dull. It isn’t. It feels like telling the truth.”',
        },
        {
          speaker: 'Master Cobble',
          text: '“Because it is telling the truth.” Master Cobble closes the ledger gently. “A fair weight and a full measure — that is the whole of my trade. You shaded it true today, traveler, down to the smallest hundredth. No customer of mine will ever be shorted a single box.”',
          vocab: {
            'fair weight': 'a measure that gives a person exactly what they are owed, no less',
          },
        },
        {
          speaker: 'Tova',
          text: 'Tova comes up the cobblestones with the Register under her arm, her lantern swinging. “An honest count is a quiet thing,” she says, “but the whole village leans on it. People trust the Mint because the Mint tells the truth — to the hundredth.”',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp settles on the brass scale, glowing full and warm. “A dot, and the little parts after — all of them true. That is my favorite kind of number, the kind that keeps its word.”',
        },
        {
          text: 'You stand a moment in the amber light, the autumn leaves ticking against the glass. Grateful — plainly, quietly grateful — for the scales that weigh fair, for a count kept honest, and for a measure that shorts no one. Tomorrow the brass bell will ring again. Tonight, every coin in the lane is counted true.',
        },
      ],
    },
  ],
}

export const WEEK7_CHAPTERS: Record<string, Chapter> = {
  'w7-ch1': w7ch1,
  'w7-finale': w7finale,
}

/** Load a Week-7 chapter by id; falls back to w7-ch1 so the walk never dead-ends. */
export function getWeek7Chapter(id: string): Chapter {
  return WEEK7_CHAPTERS[id] ?? WEEK7_CHAPTERS['w7-ch1']
}
