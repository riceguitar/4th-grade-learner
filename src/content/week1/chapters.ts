/**
 * Week-1 chapters — the story data the ChapterScene step machine walks (spec §12,
 * .research/week1-vertical-slice-spec.md §2). Content is data, the engine is code:
 * these three chapters are pure data objects; no rendering logic lives here.
 *
 *   ch1 "The Hill at Dusk"      — pure welcome + a PREDICT beat. No math gate.
 *   ch2 "The Muddled Register"  — vocab front-load + the 407 COMPREHEND beat that
 *                                 gates the first MAKE (build 407 on the plaque) +
 *                                 PLACE on the hill.
 *   ch3 "The First Travelers"   — the short lead-in that hands off to the finale.
 *
 * Cast: Alana (you), Tova (the Lantern-Keeper), Pip (the muddle), Wisp (the
 * folded-paper companion), the Maker (off-stage). Faith is enacted — welcome,
 * honest counting, every home findable — never preached.
 */

import type { Chapter } from '@/shared/types'
import { buildSpecFor } from '@/content/week1/cottages'

const ch1: Chapter = {
  id: 'ch1',
  weekId: 'week1',
  title: 'Chapter 1 — The Hill at Dusk',
  season: 'late spring · you arrive',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'You crest the hill at dusk. The sky is thick with stars — more than you have ever seen. Below, a whole village of lanterns is flickering awake.',
          vocab: { dusk: 'the soft time just after the sun goes down' },
        },
        {
          text: 'They say the Maker lit these stars first, before anything else, so that travelers would always find their way home.',
        },
        {
          speaker: 'Tova, the Lantern-Keeper',
          text: 'Oh — a traveler! Welcome, welcome. We have been hoping someone would come. A whole season of travelers is on the road, and Lanternhaven has gotten into a bit of a muddle.',
          vocab: { muddle: 'a mix-up, a mess' },
        },
        {
          speaker: 'Wisp',
          text: "A little folded-paper lantern hops out of a basket and blinks up at you. “Hi! I am Wisp. I live on the number line — you will see!”",
        },
      ],
    },
    {
      type: 'predict',
      prompt:
        'Tova needs help getting Lanternhaven ready before the travelers come. What do you think she will ask you to do first?',
      choices: [
        'Count how many cottages are ready',
        'Light all the lanterns on the hill',
        'Cook a big welcome feast',
      ],
    },
    {
      type: 'story',
      panels: [
        {
          speaker: 'Tova',
          text: 'She lifts a big, blank, beautiful book from the shelf. “This is the Register — where we keep count of everything the village has. Will you be our Keeper of the Register?”',
          vocab: { register: 'a big book where you write down how many of everything there is' },
        },
      ],
    },
    {
      type: 'reward',
      line: 'You say yes. A soft chime — and the first lantern by the Register House glows. Your very first light.',
    },
  ],
}

const ch2: Chapter = {
  id: 'ch2',
  weekId: 'week1',
  title: 'Chapter 2 — The Muddled Register',
  season: 'late spring · the first need',
  steps: [
    {
      type: 'story',
      panels: [
        {
          speaker: 'Tova',
          text: 'She turns the pages, naming the words you will need. “A digit is a single number, zero through nine. Each digit lives in a place — the ones, the tens, the hundreds, the thousands.”',
          vocab: {
            digit: 'a single number symbol — 0, 1, 2, all the way to 9',
            place: 'where a digit sits: ones, tens, hundreds, thousands…',
            thousands: 'a place worth a thousand — ten hundreds make one thousand',
            ones: 'the smallest place, on the right',
          },
        },
        {
          text: 'The Register\'s first page is the Cottage Roll: every cottage needs its number painted on its door, so travelers can find the right home.',
        },
        {
          speaker: 'Tova',
          text: '“Pip already tried to help, bless him… but he has gotten some muddled. He painted four hundred seven as 47 — the little 0 fell right out of its home, so the 4 slid down to the tens!”',
        },
        {
          speaker: 'Tova',
          text: 'She holds up the first deed and reads it aloud: “This is Old Fern\'s cottage — the four-hundred-and-seventh home built in Lanternhaven.”',
          vocab: { deed: 'the little paper that says which home this is' },
        },
      ],
    },
    {
      type: 'comprehend',
      prompt: 'Which painted number really means four hundred seven?',
      deed: 'the four-hundred-and-seventh home',
      options: [
        { label: '47', value: '47' },
        { label: '407', value: '407' },
        { label: '470', value: '470' },
        { label: '4007', value: '4007' },
      ],
      correct: '407',
      reread: {
        '47': "Pip knocks on door 47 — a sleepy traveler peeks out, confused. That number says forty-seven: the 0 fell out of its home, so the 4 dropped down to the tens.",
        '470': "Pip knocks on door 470 — the wrong cottage. That number says four hundred seventy: the 0 wandered to the end, but the 7 belongs in the ones.",
        '4007': "Pip knocks on door 4007 — but there is no such home. That number says four thousand seven: there is one too many 0s, so the 4 jumped all the way up to the thousands.",
      },
      success:
        "That is it. The little 0 holds the tens’ place open, so the 4 stays in the hundreds and the 7 in the ones. Now travelers will find Old Fern’s door.",
    },
    {
      type: 'make',
      intro:
        'Read Old Fern’s deed, then place each digit in its right home. The number you build becomes the number painted on the door.',
      build: buildSpecFor(407, 'four hundred seven'),
    },
    {
      type: 'place',
      cottageNumber: 407,
    },
  ],
}

const ch3: Chapter = {
  id: 'ch3',
  weekId: 'week1',
  title: 'Chapter 3 — The First Travelers Arrive',
  season: 'late spring · the welcome',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'Word runs up the hill: the first travelers are on the road, just past the creek. Every cottage is numbered. Every lantern is counted. The Harvest Hall is stocked.',
        },
        {
          speaker: 'Tova',
          text: '“Lanternhaven is ready,” Tova says softly, “because you set every number in its right place. Come — let us light the square and welcome them home.”',
        },
        {
          text: 'Down the old road they come, tired and hopeful in the dusk — and there is Lanternhaven, every door glowing, no one left knocking at the wrong home. They find their way, because you read each deed carefully and put every digit in its place.',
        },
        {
          speaker: 'Tova',
          text: '“You made strangers feel they belonged here. That is the whole reason Lanternhaven exists. Thank you, Keeper of the Register.” A traveler lights a small lantern at your door, and the hill glows a little warmer.',
        },
      ],
    },
  ],
}

export const WEEK1_CHAPTERS: Record<string, Chapter> = { ch1, ch2, ch3 }

/** Load a chapter by id; falls back to ch1 so the walk never dead-ends. */
export function getChapter(id: string): Chapter {
  return WEEK1_CHAPTERS[id] ?? WEEK1_CHAPTERS.ch1
}
