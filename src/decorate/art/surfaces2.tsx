import type { SurfaceStyleDef } from '@/decorate/roomKit'

/**
 * surfaces2 — a SECOND set of wallpaper + floor CSS backgrounds for the
 * dollhouse rooms. Companion to surfaces.tsx; every id is suffixed '-b' so it
 * never collides with the first set.
 *
 * Same hard rules as set one:
 *  - each style is a pure CSS `background` shorthand STRING (gradients/patterns
 *    only — NO images, NO emoji, NO external assets);
 *  - kept LIGHT and pastel so the recolorable furniture always reads on top.
 *
 * This set leans extra cute & cozy for a 10-year-old's dollhouse: pastel ombré
 * washes, twinkly star fields, scalloped shells, sweet ginghams, fluffy clouds,
 * heart confetti, herringbone wood, candy tile, plush carpet, soft marble,
 * speckled terrazzo, and a playground hopscotch floor. The motifs overlap the
 * first set by theme only — every pattern is freshly built (different scale,
 * color, geometry) so the two sets feel like distinct collections.
 */

/* ----------------------------------------------------------------------------
 * WALLPAPERS2 — ~14 NEW light, sweet wall surfaces (ids '-b').
 * -------------------------------------------------------------------------- */
export const WALLPAPERS2: SurfaceStyleDef[] = [
  /* pastel ombré — peach melting up into soft pink */
  {
    id: 'wall-ombre-peach-b',
    label: 'Peach Ombré',
    css: 'linear-gradient(180deg, #fff0e0 0%, #ffe0d4 45%, #fcd3df 100%)',
  },
  /* pastel ombré — mint melting up into sky */
  {
    id: 'wall-ombre-mint-b',
    label: 'Mint Ombré',
    css: 'linear-gradient(180deg, #e6f7ef 0%, #ddf0ef 50%, #dceaf8 100%)',
  },
  /* pastel ombré — lilac melting up into blush */
  {
    id: 'wall-ombre-lilac-b',
    label: 'Lilac Ombré',
    css: 'linear-gradient(180deg, #efe7fb 0%, #f3e2f3 50%, #fbe3ec 100%)',
  },
  /* tiny stars — dense four-point twinkles on lilac */
  {
    id: 'wall-tiny-stars-b',
    label: 'Tiny Stars',
    css: 'radial-gradient(circle at 50% 50%, #f6c95e 0 2px, transparent 3px) 0 0 / 30px 30px, radial-gradient(circle at 50% 50%, #ffe39c 0 1.5px, transparent 2.5px) 15px 15px / 30px 30px, radial-gradient(circle at 50% 50%, #ffffff 0 1px, transparent 2px) 7px 22px / 30px 30px, #efe8fa',
  },
  /* starry night — pale gold sparkle on a dusky pastel indigo */
  {
    id: 'wall-starry-night-b',
    label: 'Starry Night',
    css: 'radial-gradient(circle at 50% 50%, #ffe9a8 0 2.5px, transparent 3.5px) 0 0 / 52px 52px, radial-gradient(circle at 50% 50%, #fff6d6 0 1.5px, transparent 2.5px) 26px 26px / 52px 52px, radial-gradient(circle at 50% 50%, #ffffff 0 1px, transparent 2px) 13px 39px / 52px 52px, linear-gradient(180deg, #dfe0f4, #cfd1ee)',
  },
  /* scalloped shells — rows of soft coral fish-scale arcs */
  {
    id: 'wall-scallop-shell-b',
    label: 'Scalloped Shells',
    css: 'radial-gradient(circle at 50% 100%, #fbd6cf 0 13px, transparent 14px) 0 0 / 40px 22px, radial-gradient(circle at 50% 100%, #fbd6cf 0 13px, transparent 14px) 20px 11px / 40px 22px, #fff1ec',
  },
  /* scalloped lace — overlapping mint half-circles, lace-trim feel */
  {
    id: 'wall-scallop-lace-b',
    label: 'Lace Scallop',
    css: 'radial-gradient(circle at 50% 0, #d6efe0 0 11px, transparent 12px) 0 0 / 34px 18px, radial-gradient(circle at 50% 0, #d6efe0 0 11px, transparent 12px) 17px 9px / 34px 18px, #f0faf4',
  },
  /* diagonal gingham — buttery picnic check tilted 45° */
  {
    id: 'wall-gingham-butter-b',
    label: 'Butter Gingham',
    css: 'repeating-linear-gradient(45deg, rgba(247,210,110,0.5) 0 14px, transparent 14px 28px), repeating-linear-gradient(-45deg, rgba(247,210,110,0.5) 0 14px, transparent 14px 28px), #fffbe6',
  },
  /* gingham — soft sky-blue cottage check */
  {
    id: 'wall-gingham-sky-b',
    label: 'Sky Gingham',
    css: 'repeating-linear-gradient(0deg, rgba(150,196,232,0.45) 0 18px, transparent 18px 36px), repeating-linear-gradient(90deg, rgba(150,196,232,0.45) 0 18px, transparent 18px 36px), #eef6fd',
  },
  /* cloud sky — big and small fluffy puffs drifting on bright sky */
  {
    id: 'wall-cloud-sky-b',
    label: 'Cloud Sky',
    css: 'radial-gradient(ellipse 22px 13px at 30% 40%, #ffffff 0 62%, transparent 64%) 0 0 / 96px 72px, radial-gradient(ellipse 15px 9px at 48% 46%, #ffffff 0 62%, transparent 64%) 0 0 / 96px 72px, radial-gradient(ellipse 13px 8px at 78% 70%, #ffffff 0 62%, transparent 64%) 0 0 / 96px 72px, linear-gradient(180deg, #d6ecfb, #c4e2f6)',
  },
  /* heart confetti — two-tone pink heart dots scattered on cream */
  {
    id: 'wall-hearts-confetti-b',
    label: 'Heart Confetti',
    css: 'radial-gradient(circle at 50% 50%, #f48fb1 0 4px, transparent 5px) 0 0 / 54px 54px, radial-gradient(circle at 50% 50%, #f9b8cd 0 3px, transparent 4px) 27px 18px / 54px 54px, radial-gradient(circle at 50% 50%, #f6a0c0 0 2.5px, transparent 3.5px) 14px 40px / 54px 54px, #fff6f2',
  },
  /* sweet bunting — pastel triangle flags strung near the top */
  {
    id: 'wall-bunting-b',
    label: 'Party Bunting',
    css: 'repeating-linear-gradient(135deg, rgba(244,143,177,0.5) 0 12px, transparent 12px 24px) 0 0 / 48px 24px no-repeat, repeating-linear-gradient(45deg, rgba(150,196,232,0.5) 0 12px, transparent 12px 24px) 24px 0 / 48px 24px no-repeat, linear-gradient(180deg, #fffaf0, #fdeed9)',
  },
  /* pastel rainbow arc — soft concentric bands like a drawn rainbow */
  {
    id: 'wall-rainbow-b',
    label: 'Rainbow Arc',
    css: 'repeating-radial-gradient(circle at 50% 130%, #fcd3df 0 24px, #ffe0c4 24px 48px, #fff3c4 48px 72px, #d8f1de 72px 96px, #d2e8fb 96px 120px, #e6ddf7 120px 144px), #fff7ec',
  },
  /* candy stripes — diagonal pastel pink-and-cream barber stripe */
  {
    id: 'wall-candy-stripe-b',
    label: 'Candy Stripes',
    css: 'repeating-linear-gradient(45deg, #fbd9e3 0 18px, #fff3f6 18px 36px)',
  },
  /* honeycomb — gentle honey hexes for a snug, beehive-cozy wall */
  {
    id: 'wall-honeycomb-b',
    label: 'Honeycomb',
    css: 'radial-gradient(circle at 50% 50%, rgba(247,210,110,0.4) 0 9px, transparent 10px) 0 0 / 30px 52px, radial-gradient(circle at 50% 50%, rgba(247,210,110,0.4) 0 9px, transparent 10px) 15px 26px / 30px 52px, #fffaeb',
  },
]

/* ----------------------------------------------------------------------------
 * FLOORS2 — ~10 NEW warm, snug flooring surfaces (ids '-b').
 * -------------------------------------------------------------------------- */
export const FLOORS2: SurfaceStyleDef[] = [
  /* herringbone wood — fine honey zig-zag parquet, finer weave than set one */
  {
    id: 'floor-herringbone-b',
    label: 'Honey Herringbone',
    css: 'repeating-linear-gradient(45deg, #dcab6e 0 10px, #d09c5c 10px 20px), repeating-linear-gradient(-45deg, rgba(90,58,30,0.14) 0 10px, transparent 10px 20px)',
  },
  /* chevron wood — bold V-stripe planks in warm caramel */
  {
    id: 'floor-chevron-b',
    label: 'Chevron Wood',
    css: 'repeating-linear-gradient(60deg, #d4a066 0 16px, #c9925a 16px 32px), repeating-linear-gradient(-60deg, rgba(90,58,30,0.12) 0 16px, transparent 16px 32px), linear-gradient(0deg, #cd9b66, #d9aa76)',
  },
  /* plush fluffy carpet — soft pink shag with a cozy fleck */
  {
    id: 'floor-fluffy-pink-b',
    label: 'Fluffy Pink',
    css: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0 1.5px, transparent 2.5px) 0 0 / 8px 8px, radial-gradient(circle at 70% 70%, rgba(214,96,118,0.18) 0 1.5px, transparent 2.5px) 4px 4px / 8px 8px, linear-gradient(0deg, #f4c3cf, #f9d2db)',
  },
  /* plush fluffy carpet — buttery cream shag */
  {
    id: 'floor-fluffy-cream-b',
    label: 'Fluffy Cream',
    css: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.5) 0 1.5px, transparent 2.5px) 0 0 / 8px 8px, radial-gradient(circle at 70% 70%, rgba(200,170,120,0.16) 0 1.5px, transparent 2.5px) 4px 4px / 8px 8px, linear-gradient(0deg, #f3e4c8, #f8edd6)',
  },
  /* soft marble — gentle warm veining on a creamy slab */
  {
    id: 'floor-marble-b',
    label: 'Soft Marble',
    css: 'repeating-linear-gradient(38deg, transparent 0 26px, rgba(200,180,160,0.22) 26px 28px, transparent 28px 40px), repeating-linear-gradient(-52deg, transparent 0 44px, rgba(180,160,140,0.16) 44px 45px, transparent 45px 70px), linear-gradient(120deg, #f7f1e8, #efe6d8)',
  },
  /* pink marble — blush slab with rosy veins */
  {
    id: 'floor-marble-pink-b',
    label: 'Pink Marble',
    css: 'repeating-linear-gradient(42deg, transparent 0 30px, rgba(224,150,168,0.22) 30px 32px, transparent 32px 48px), repeating-linear-gradient(-48deg, transparent 0 50px, rgba(214,120,140,0.14) 50px 51px, transparent 51px 78px), linear-gradient(120deg, #fbeef1, #f6e0e6)',
  },
  /* terrazzo — confetti chips of pastel color flecked through cream */
  {
    id: 'floor-terrazzo-b',
    label: 'Terrazzo',
    css: 'radial-gradient(circle at 50% 50%, #f4a6bf 0 3px, transparent 4px) 0 0 / 38px 38px, radial-gradient(circle at 50% 50%, #9ed7a6 0 2.5px, transparent 3.5px) 19px 12px / 38px 38px, radial-gradient(circle at 50% 50%, #8fbfe0 0 2.5px, transparent 3.5px) 9px 27px / 38px 38px, radial-gradient(circle at 50% 50%, #f6d75e 0 2px, transparent 3px) 28px 30px / 38px 38px, linear-gradient(0deg, #f6efe2, #faf3e8)',
  },
  /* candy tile — sweet pastel pink + cream checkerboard, smaller squares */
  {
    id: 'floor-tile-candy-b',
    label: 'Candy Tile',
    css: 'repeating-conic-gradient(#fbe6ea 0 25%, #f7d0db 0 50%) 0 0 / 40px 40px',
  },
  /* mint tile — fresh mint + cream offset brick tiles */
  {
    id: 'floor-tile-mint-b',
    label: 'Mint Tile',
    css: 'repeating-conic-gradient(#eef8f0 0 25%, #c8e8d6 0 50%) 0 0 / 44px 44px',
  },
  /* hopscotch — chalky pastel playground squares with white grid */
  {
    id: 'floor-hopscotch-b',
    label: 'Hopscotch',
    css: 'repeating-linear-gradient(0deg, #ffffff 0 3px, transparent 3px 60px), repeating-linear-gradient(90deg, #ffffff 0 3px, transparent 3px 60px), repeating-conic-gradient(#fcd3df 0 25%, #d2e8fb 0 50%) 0 0 / 120px 120px',
  },
  /* cobblestone path — rounded warm stones, snug cottage-garden floor */
  {
    id: 'floor-cobble-b',
    label: 'Cobblestone',
    css: 'radial-gradient(circle at 50% 50%, #ddccb4 0 11px, rgba(150,130,100,0.3) 12px 13px, transparent 14px) 0 0 / 36px 36px, radial-gradient(circle at 50% 50%, #d6c4aa 0 11px, rgba(150,130,100,0.3) 12px 13px, transparent 14px) 18px 18px / 36px 36px, linear-gradient(0deg, #cdbfa6, #d8cab2)',
  },
]
