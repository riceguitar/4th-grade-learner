/**
 * Week-9 chapters — the story data the ChapterScene step machine walks (spec §12).
 * Content is data, the engine is code: these chapters are pure data objects; no
 * rendering logic lives here. They follow the EXACT shapes of Week-3's chapters.ts
 * (Chapter / ChapterStep / ProblemSpec from '@/shared/types').
 *
 * Region: "The Stained-Glass Workshop" — late autumn, the great window.
 * Value beat: BEAUTY & ORDER — creation made lovely, every piece set true.
 * Reading focus: COMPARE & CONTRAST (the careful eye that sees how two things
 *   are alike and how they differ).
 *
 *   w9-ch1 "The Workshop of Coloured Light" — arrival at Liora's stained-glass
 *     workshop, a COMPREHEND beat about COMPARE & CONTRAST (two glass shards that
 *     look alike but meet at different angles), then the first MAKE: an ANGLE
 *     problem (read a 60° shard on the protractor), then PLACE the new cottage
 *     (number 90).
 *   w9-finale "The Great Window Lit at Last" — a short celebration: the window
 *     finished, beauty and order enacted, an honest gratitude beat.
 *
 * Cast: Alana (you), Liora the glasswright (sees beauty in order), her apprentice
 * (learning to measure true), plus Tova (the Lantern-Keeper), Pip (the eager
 * muddle), Wisp (the folded-paper lantern-sprite, gentle guide).
 * Faith is enacted — work made lovely and set true, gratitude spoken plainly —
 * never preached.
 */

import type { Chapter } from '@/shared/types'

const w9ch1: Chapter = {
  id: 'w9-ch1',
  weekId: 'week9',
  title: 'Chapter 1 — The Workshop of Coloured Light',
  season: 'late autumn · the great window',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'The last lane of the season ends at a tall stone workshop, its windows already glowing though it is barely afternoon. Inside, light comes through a hundred small panes — ruby, sea-green, amber, deep cornflower blue — and lays coloured squares across the floor like a quilt made of sun.',
          vocab: {
            workshop: 'a room or building where careful work is made by hand',
            pane: 'a single flat piece of glass set into a window',
          },
        },
        {
          text: 'In the middle of it all stands a great wooden frame, taller than a door, holding a window only half finished. Hundreds of glass shards wait in trays along the wall, each one a sliver of colour catching the late-autumn light.',
          vocab: { shard: 'a thin, sharp-edged piece of glass' },
        },
        {
          speaker: 'Liora, the glasswright',
          text: '“Welcome, traveler. I am Liora. I cut the glass and lead the light.” She holds a shard to the window and turns it slowly. “A window is not only colour. It is order. Every piece must meet its neighbour at exactly the right angle, or the whole picture leans and the light goes wrong.”',
          vocab: { angle: 'how far one line turns away from another where they meet' },
        },
        {
          speaker: 'the apprentice',
          text: 'A boy at the workbench looks up from two shards he is comparing, one in each hand. “I am learning to measure. Liora says a window comes together the way a story does — piece by piece, each one set true. But these two look so alike I cannot tell which fits.”',
        },
        {
          speaker: 'Liora',
          text: '“Then do what your eyes are for — compare them.” She sets the two shards side by side in the light. “See how they are alike: both green, both the same length along the edge. Now see how they differ: this one comes to a sharp, narrow point, and this one opens wide. It is the *angle* that tells them apart.”',
          vocab: { compare: 'to look closely at two things to see how they are alike and how they differ' },
        },
        {
          speaker: 'Wisp',
          text: 'Wisp drifts down from a coloured beam, its folded-paper edges glowing faintly green, then amber, as it passes through the light. “Alike, and not alike,” it whispers. “Same colour, different angle. That is how you know which piece belongs where.”',
        },
      ],
    },
    {
      type: 'comprehend',
      prompt:
        'The apprentice holds up two green shards that look almost the same. How does Liora teach him to tell them apart?',
      deed: 'by comparing the two shards to see how they are alike and how they differ',
      options: [
        { label: 'They are alike in colour and length, but they differ in angle — one comes to a narrow point, the other opens wide', value: 'angle' },
        { label: 'They are exactly the same in every way, so it does not matter which one he chooses', value: 'same' },
        { label: 'One is glass and the other is paper, so they are completely different', value: 'paper' },
      ],
      correct: 'angle',
      reread:
        {
          same:
            'Look again at what Liora shows him. She does not say they are the same — she says, “See how they are alike… now see how they differ.” The colour and length match, but something else does not. What is the one thing that tells the two shards apart?',
          paper:
            'Read the scene once more — both pieces in the apprentice’s hands are glass shards; the paper one is Wisp, drifting above. Liora is comparing two green shards. They share a colour and a length, but one comes to a point and one opens wide. What do we call that difference where the edges meet?',
        },
      success:
        'Yes — that is comparing and contrasting. Two shards can be alike in colour and length and still differ where it matters: the angle. A careful eye notices both — what is the same, and what is not — and that is how every piece finds its true place in the window.',
    },
    {
      type: 'make',
      intro:
        'Liora hands you a single green shard and lays a protractor — a half-circle marked with degrees — flat beneath it. “Before a piece goes into the window, we read its angle, so we know exactly where it belongs. Line up the bottom edge, find where the second edge points, and read the number. Tell me the angle of this shard.”',
      build: {
        id: 'w9-build1',
        skill: 'angle_measure',
        kind: 'angle',
        prompt: 'Read the angle of this glass shard on the protractor.',
        n: 60,
        target: 60,
      },
    },
    {
      type: 'place',
      cottageNumber: 90,
    },
    {
      type: 'reward',
      line: 'Sixty degrees, read true. Liora sets the shard into the frame and it clicks home, exactly square with its neighbours. A soft chime rings, and far down the lane a new lantern kindles above the ninetieth cottage — the light, at last, going right.',
    },
  ],
}

const w9finale: Chapter = {
  id: 'w9-finale',
  weekId: 'week9',
  title: 'Finale — The Great Window Lit at Last',
  season: 'late autumn · the window finished',
  steps: [
    {
      type: 'story',
      panels: [
        {
          text: 'The last shard goes in at dusk. Liora steps back, and for a moment no one speaks. The great window is whole — every piece set true, every angle measured, every colour in its place. Then the low autumn sun finds it.',
        },
        {
          speaker: 'Liora',
          text: '“There,” she breathes, as light pours through and spills across the whole workshop in ribbons of ruby and blue and gold. “Not one piece forced, not one angle guessed. You measured each one true, traveler, and see what order makes — it makes something lovely.”',
          vocab: { order: 'when each thing is set rightly in its proper place' },
        },
        {
          speaker: 'the apprentice',
          text: 'The apprentice turns slowly in the coloured light, grinning. “I can tell the shards apart now — every one. Alike where they are alike, different where they differ. You taught me to really look.”',
        },
        {
          speaker: 'Tova',
          text: 'Tova arrives with the Register and the door of the workshop throws a rainbow across her page. “Geometry and angles — read true, sorted true, set true.” She smiles up at the window. “Beauty is not an accident, you know. It is care, done all the way to the last small corner.”',
        },
        {
          speaker: 'Wisp',
          text: 'Wisp floats up into the highest pane and glows there, a small folded light among the colours. “Same colour, different angle,” it hums happily. “And all of it, together, makes the picture.”',
        },
        {
          text: 'You stand in the falling light, the whole window singing colour onto the stones. Grateful — plainly, quietly grateful — for the glass and the sun, for the careful work of hands, and for the small wonder that when each piece is set in its true place, the whole thing turns lovely. Outside, late autumn deepens. Inside, the great window is lit at last.',
        },
      ],
    },
  ],
}

export const WEEK9_CHAPTERS: Record<string, Chapter> = {
  'w9-ch1': w9ch1,
  'w9-finale': w9finale,
}

/** Load a Week-9 chapter by id; falls back to w9-ch1 so the walk never dead-ends. */
export function getWeek9Chapter(id: string): Chapter {
  return WEEK9_CHAPTERS[id] ?? WEEK9_CHAPTERS['w9-ch1']
}
