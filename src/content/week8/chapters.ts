/**
 * Week-8 chapters — the story data the ChapterScene step machine walks (spec §12).
 * Content is data, the engine is code: these chapters are pure data objects; no
 * rendering logic lives here. They follow the EXACT shapes of Week-3's chapters.ts
 * (Chapter / ChapterStep / ProblemSpec from '@/shared/types').
 *
 * Region: "The Builder's Yard" — autumn, raising the new hall.
 * Value beat: STEWARDSHIP / good, careful work — measure twice, build once, waste
 *   nothing, so the work lasts and serves everyone who comes after.
 * Reading focus: CAUSE & EFFECT in a plan (a measurement decides what gets built).
 *
 *   w8-ch1 "The Yard in Autumn Light" — arrival at the Builder's Yard, a
 *     COMPREHEND beat about CAUSE & EFFECT (Master Holt measures first because a
 *     wrong cut wastes good wood), then the first MAKE: an AREA problem (a garden
 *     plot 5 paces by 4 paces = 20 square paces), then PLACE the new cottage
 *     (number 16).
 *   w8-finale "The Hall Roofed Before the Frost" — a short celebration: the hall
 *     measured true and raised, stewardship enacted, an honest gratitude beat.
 *
 * Cast: Alana (you), Master Holt the builder (diligent, plans ahead), Mira the
 * carpenter's daughter (careful hands, sharp eye), plus Tova (the Lantern-Keeper),
 * Pip (the eager muddle), Wisp (the folded-paper companion). Faith is enacted —
 * careful work, nothing wasted, gratitude spoken plainly — never preached.
 */

import type { Chapter } from '@/shared/types'

const w8ch1: Chapter = {
  id: 'w8-ch1',
  weekId: 'week8',
  title: 'Chapter 1 — The Yard in Autumn Light',
  season: 'autumn · raising the new hall',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'The lane bends past the last cottage and opens into a wide, busy yard. Stacks of fresh-cut beams lie in golden rows, sawdust drifts like snow, and the autumn light comes low and warm over a half-built frame of timber. This is the Builder’s Yard, and a new hall is rising here before the frost.',
          vocab: {
            timber: 'wood that has been cut and shaped, ready to build with',
            yard: 'an open work-space outdoors where builders cut and join their wood',
          },
        },
        {
          text: 'Leaves the colour of embers spin down across the beams. Everywhere there is the clean smell of sawn pine and the steady knock of a mallet finding its mark.',
          vocab: { autumn: 'the cool season when leaves turn and the harvest is gathered in' },
        },
        {
          speaker: 'Master Holt, the builder',
          text: 'A broad man with a measuring rod across his shoulder looks up from a long sheet of marks. “Welcome, traveler. I am Holt — I raise the halls and barns of Lanternhaven. Before I cut a single beam, I measure, and I plan, and I measure once more. Wood is a gift; I will not waste it.”',
          vocab: { plan: 'to think a thing all the way through before you begin it' },
        },
        {
          speaker: 'Mira',
          text: 'A girl about your age kneels by a beam, a stub of chalk behind her ear and a square in her hand. “I’m Mira — my father is a carpenter. I mark the cuts.” She taps the wood. “Master Holt says a careful mark saves a whole beam. A careless one ruins it.”',
          vocab: { carpenter: 'a craftsperson who builds and joins things out of wood' },
        },
        {
          speaker: 'Master Holt',
          text: '“Just so. Measure twice, cut once. If my numbers are true, the frame stands square and the roof sheds the rain. If they are off by even a hand’s width, the joints gape and the work is lost.” He sets the rod down gently, the way one sets down something valued.',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp unfolds from your basket, its paper edges catching the low gold light. “Measure first, build after. The careful number is the *cause* — a hall that stands is the *effect*.” It does a slow, pleased loop above the beams.',
        },
      ],
    },
    {
      type: 'comprehend',
      prompt:
        'Master Holt measures and plans before he cuts even one beam. Why does he take all that care BEFORE he begins?',
      deed: 'he measures twice so that no good wood is wasted',
      options: [
        { label: 'Because a wrong measurement would waste good wood and ruin the frame, so careful numbers make the hall stand true', value: 'careful' },
        { label: 'Because measuring is a game the builders play to pass the autumn afternoon', value: 'game' },
        { label: 'Because the beams can only be cut when the leaves have all fallen', value: 'leaves' },
      ],
      correct: 'careful',
      reread: {
        game:
          'Read Holt’s words again — this is not a game. He said, “Wood is a gift; I will not waste it,” and “Measure twice, cut once.” The careful number has a *reason*. What happens to the beam if his measurement is off by a hand’s width?',
        leaves:
          'Look back at *why* Holt measures first. He never speaks of the leaves — he speaks of the wood: “If my numbers are true, the frame stands square.” The autumn is only the season. What is the real cause that makes him measure before he cuts?',
      },
      success:
        'Exactly — that is the cause and the effect. A true measurement (cause) means the frame stands square and no beam is wasted (effect). Measuring carefully first is how Holt honours the gift of the wood and builds a hall that lasts.',
    },
    {
      type: 'make',
      intro:
        'Before the hall walls go up, Mira wants a kitchen garden marked out beside it — a tidy plot of turned soil for greens and herbs through the winter. She paces it off: 5 paces wide, 4 paces long. Find how many square paces of soil that makes, so Holt knows just how much to dig and not a spadeful more. The number you find is the one you will paint on the new cottage door.',
      build: {
        id: 'w8-build1',
        skill: 'area_perimeter',
        kind: 'area_perimeter',
        prompt:
          'The new garden plot is 5 paces wide and 4 paces long. How many square paces of soil is that? (area)',
        a: 5,
        b: 4,
        metric: 'area',
        unit: 'paces',
        target: 20,
      },
    },
    {
      type: 'place',
      cottageNumber: 16,
    },
    {
      type: 'reward',
      line: 'Twenty square paces, marked out true — every spadeful of soil with a purpose and not one wasted. Mira drives in the corner stakes and a soft chime rings across the yard; a new lantern glows above the sixteenth cottage. Careful work makes a warm light.',
    },
  ],
}

const w8finale: Chapter = {
  id: 'w8-finale',
  weekId: 'week8',
  title: 'Finale — The Hall Roofed Before the Frost',
  season: 'autumn · the new hall stands',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'By the time the first frost silvers the grass, the new hall stands roofed and square against the autumn sky. Every beam was measured, every plot was paced, every cut was true — and the garden Mira marked out lies turned and ready beside the door.',
        },
        {
          speaker: 'Mira',
          text: '“Look at it,” Mira says, brushing chalk from her hands. “The frame is square, the joints are tight, and we’ve wood left over for the winter store — because we measured first and wasted nothing.” She grins. “My father will hardly believe how little we threw away.”',
        },
        {
          speaker: 'Master Holt',
          text: '“A thing measured true is a thing built to last.” Holt rests the old rod across his shoulder one last time. “You found your areas honestly, traveler, and read the measuring rod straight. This hall will keep folk warm and dry for longer than you and I will see. That is good work — careful work — and it is its own reward.”',
          vocab: { steward: 'someone who takes good care of what they have been given' },
        },
        {
          speaker: 'Tova',
          text: 'Tova comes up the lane with the Register under her arm, her lantern swinging in the frosty dusk. “A hall raised before the cold, and no good wood spoiled.” She smiles. “In Lanternhaven we say the careful builder blesses people she will never meet — the ones who shelter here long after.”',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp drifts up to the new ridge-beam and settles there, glowing soft and full. “Measured true, built to last. The careful number, all the way to the roof.”',
        },
        {
          text: 'You stand in the frost-smell and the lantern-light and look at the hall you helped raise. Grateful — plainly, quietly grateful — for the wood, for the warm light, and for hands that measured true. Tomorrow the village will gather here out of the cold. Tonight, the hall stands square, and nothing good was wasted.',
        },
      ],
    },
  ],
}

export const WEEK8_CHAPTERS: Record<string, Chapter> = {
  'w8-ch1': w8ch1,
  'w8-finale': w8finale,
}

/** Load a Week-8 chapter by id; falls back to w8-ch1 so the walk never dead-ends. */
export function getWeek8Chapter(id: string): Chapter {
  return WEEK8_CHAPTERS[id] ?? WEEK8_CHAPTERS['w8-ch1']
}
