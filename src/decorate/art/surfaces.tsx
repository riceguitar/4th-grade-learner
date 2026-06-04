import type { SurfaceStyleDef } from '@/decorate/roomKit'

/**
 * surfaces — wallpaper + floor CSS backgrounds for the dollhouse rooms.
 *
 * Every style is a pure CSS `background` shorthand STRING (gradients only — no
 * images, no external assets). They're warm, cheerful, and kept LIGHT so that
 * the recolorable furniture stickers always read clearly on top.
 *
 * Patterns are built from layered gradients:
 *  - repeating-linear-gradient → stripes, planks, gingham, herringbone
 *  - radial-gradient (tiled via background-size) → polka dots, florals, tiles
 *  - repeating-conic-gradient → checkerboard, diamonds, rainbow pinwheels
 *
 * Convention: the FIRST entry of each array is the safe default the room loads
 * with ('wall-cream' and 'floor-wood'), matching roomArt's default helpers.
 */

/* ----------------------------------------------------------------------------
 * WALLPAPERS — ~16 light, cheerful wall surfaces.
 * -------------------------------------------------------------------------- */
export const WALLPAPERS: SurfaceStyleDef[] = [
  /* safe default: warm plain cream with a whisper of vertical warmth */
  {
    id: 'wall-cream',
    label: 'Cream',
    css: 'linear-gradient(180deg, #fff7ec 0%, #fdeed9 100%)',
  },
  /* soft plain mint */
  {
    id: 'wall-mint',
    label: 'Mint',
    css: 'linear-gradient(180deg, #e8f7ee 0%, #d6efe0 100%)',
  },
  /* soft plain sky */
  {
    id: 'wall-sky',
    label: 'Sky',
    css: 'linear-gradient(180deg, #e9f4fc 0%, #d4e9f7 100%)',
  },
  /* soft plain blush */
  {
    id: 'wall-blush',
    label: 'Blush',
    css: 'linear-gradient(180deg, #fdeef0 0%, #f9dbe2 100%)',
  },
  /* soft plain lilac */
  {
    id: 'wall-lilac',
    label: 'Lilac',
    css: 'linear-gradient(180deg, #f1ecfb 0%, #e4d8f5 100%)',
  },
  /* soft plain butter */
  {
    id: 'wall-butter',
    label: 'Butter',
    css: 'linear-gradient(180deg, #fff7d6 0%, #fdeeb0 100%)',
  },
  /* vertical stripes — pink */
  {
    id: 'wall-stripes-pink',
    label: 'Pink Stripes',
    css: 'repeating-linear-gradient(90deg, #fde3ea 0 22px, #fbd0dc 22px 44px)',
  },
  /* vertical stripes — mint */
  {
    id: 'wall-stripes-mint',
    label: 'Mint Stripes',
    css: 'repeating-linear-gradient(90deg, #e6f6ec 0 22px, #cfeede 22px 44px)',
  },
  /* polka dots — coral dots on cream */
  {
    id: 'wall-dots',
    label: 'Polka Dots',
    css: 'radial-gradient(circle at 50% 50%, #f6b8a6 0 5px, transparent 6px) 0 0 / 40px 40px, radial-gradient(circle at 50% 50%, #f6b8a6 0 5px, transparent 6px) 20px 20px / 40px 40px, #fff5ee',
  },
  /* tiny florals — little flower clusters on butter */
  {
    id: 'wall-floral',
    label: 'Tiny Florals',
    css: 'radial-gradient(circle at 50% 50%, #f3a9c4 0 4px, transparent 5px) 0 0 / 46px 46px, radial-gradient(circle at 50% 50%, #f6d75e 0 3px, transparent 4px) 0 0 / 46px 46px, radial-gradient(circle at 50% 50%, #9ed7a6 0 3px, transparent 4px) 23px 23px / 46px 46px, #fffaf0',
  },
  /* stars — soft yellow dots reading as twinkles on sky */
  {
    id: 'wall-stars',
    label: 'Stars',
    css: 'radial-gradient(circle at 50% 50%, #f8d873 0 4px, transparent 5px) 0 0 / 48px 48px, radial-gradient(circle at 50% 50%, #fbe9a8 0 2px, transparent 3px) 24px 24px / 48px 48px, #e9f3fb',
  },
  /* clouds — fluffy white puffs on a gentle sky */
  {
    id: 'wall-clouds',
    label: 'Clouds',
    css: 'radial-gradient(ellipse 18px 11px at 50% 55%, #ffffff 0 60%, transparent 62%) 0 0 / 64px 56px, radial-gradient(ellipse 12px 8px at 30% 50%, #ffffff 0 60%, transparent 62%) 0 0 / 64px 56px, radial-gradient(ellipse 12px 8px at 70% 50%, #ffffff 0 60%, transparent 62%) 0 0 / 64px 56px, linear-gradient(180deg, #e4f1fb, #d6e9f7)',
  },
  /* hearts — soft pink heart-ish dots on blush */
  {
    id: 'wall-hearts',
    label: 'Hearts',
    css: 'radial-gradient(circle at 50% 50%, #f4a6bf 0 5px, transparent 6px) 0 0 / 44px 44px, radial-gradient(circle at 50% 50%, #f4a6bf 0 5px, transparent 6px) 22px 22px / 44px 44px, #fdeef2',
  },
  /* gingham / plaid — buttery picnic check */
  {
    id: 'wall-gingham',
    label: 'Gingham',
    css: 'repeating-linear-gradient(0deg, rgba(246,200,90,0.45) 0 16px, transparent 16px 32px), repeating-linear-gradient(90deg, rgba(246,200,90,0.45) 0 16px, transparent 16px 32px), #fffbe9',
  },
  /* scallops — overlapping arches in soft lilac */
  {
    id: 'wall-scallops',
    label: 'Scallops',
    css: 'radial-gradient(circle at 50% 0, transparent 14px, #e7dbf6 15px 16px, transparent 17px) 0 0 / 36px 36px, radial-gradient(circle at 50% 0, transparent 14px, #e7dbf6 15px 16px, transparent 17px) 18px 18px / 36px 36px, #f4eefc',
  },
  /* rainbow pastel — gentle wash of cheerful pastel bands */
  {
    id: 'wall-rainbow',
    label: 'Pastel Rainbow',
    css: 'linear-gradient(180deg, #fde3ea 0 16.6%, #ffe4c4 16.6% 33.3%, #fff3c4 33.3% 50%, #def6da 50% 66.6%, #d6ecfb 66.6% 83.3%, #e7ddf7 83.3% 100%)',
  },
]

/* ----------------------------------------------------------------------------
 * FLOORS — ~12 warm flooring surfaces.
 * -------------------------------------------------------------------------- */
export const FLOORS: SurfaceStyleDef[] = [
  /* safe default: warm horizontal wood planks */
  {
    id: 'floor-wood',
    label: 'Wood',
    css: 'repeating-linear-gradient(0deg, rgba(120,80,45,0.16) 0 1px, transparent 1px 28px), repeating-linear-gradient(90deg, rgba(90,58,30,0.18) 0 2px, transparent 2px 120px), linear-gradient(0deg, #cd9b66, #d9aa76)',
  },
  /* wide rustic planks */
  {
    id: 'floor-wood-wide',
    label: 'Wide Wood',
    css: 'repeating-linear-gradient(0deg, rgba(110,72,40,0.18) 0 2px, transparent 2px 44px), repeating-linear-gradient(90deg, rgba(90,58,30,0.16) 0 2px, transparent 2px 160px), linear-gradient(0deg, #c4914f, #d2a266)',
  },
  /* light blond wood */
  {
    id: 'floor-wood-light',
    label: 'Light Wood',
    css: 'repeating-linear-gradient(0deg, rgba(150,110,70,0.14) 0 1px, transparent 1px 30px), repeating-linear-gradient(90deg, rgba(150,110,70,0.16) 0 2px, transparent 2px 130px), linear-gradient(0deg, #e7c79a, #efd4ad)',
  },
  /* cozy warm carpet — soft coral */
  {
    id: 'floor-carpet-coral',
    label: 'Coral Carpet',
    css: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0 1px, transparent 2px) 0 0 / 6px 6px, linear-gradient(0deg, #ec9f8c, #f0ad9c)',
  },
  /* cozy warm carpet — sage green */
  {
    id: 'floor-carpet-sage',
    label: 'Sage Carpet',
    css: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0 1px, transparent 2px) 0 0 / 6px 6px, linear-gradient(0deg, #a7c490, #b4cd9f)',
  },
  /* cozy warm carpet — soft blue */
  {
    id: 'floor-carpet-blue',
    label: 'Blue Carpet',
    css: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0 1px, transparent 2px) 0 0 / 6px 6px, linear-gradient(0deg, #9cc0d8, #aacde3)',
  },
  /* checkerboard tile — warm cream + terracotta */
  {
    id: 'floor-checker',
    label: 'Checker Tile',
    css: 'repeating-conic-gradient(#f3e0c4 0 25%, #e0a878 0 50%) 0 0 / 56px 56px',
  },
  /* diamond / harlequin tile — pastel pink + cream */
  {
    id: 'floor-diamond',
    label: 'Diamond Tile',
    css: 'repeating-conic-gradient(from 45deg, #fbe6ea 0 25%, #f4c3cf 0 50%) 0 0 / 52px 52px',
  },
  /* stone — soft speckled grey-warm slabs */
  {
    id: 'floor-stone',
    label: 'Stone',
    css: 'repeating-linear-gradient(0deg, rgba(120,108,96,0.18) 0 2px, transparent 2px 50px), repeating-linear-gradient(90deg, rgba(120,108,96,0.18) 0 2px, transparent 2px 64px), radial-gradient(circle at 30% 30%, rgba(150,140,128,0.25) 0 2px, transparent 3px) 0 0 / 18px 18px, linear-gradient(0deg, #d8cebf, #e2d9cc)',
  },
  /* herringbone-ish parquet — warm honey wood */
  {
    id: 'floor-herringbone',
    label: 'Herringbone',
    css: 'repeating-linear-gradient(45deg, #d2a064 0 14px, #c69052 14px 28px), repeating-linear-gradient(-45deg, rgba(90,58,30,0.16) 0 14px, transparent 14px 28px)',
  },
  /* rug-pattern floor — cozy bordered woven look */
  {
    id: 'floor-rug',
    label: 'Woven Rug',
    css: 'repeating-linear-gradient(45deg, rgba(214,96,77,0.22) 0 8px, transparent 8px 16px), repeating-linear-gradient(-45deg, rgba(240,180,41,0.20) 0 8px, transparent 8px 16px), linear-gradient(0deg, #f3dcc0, #f7e6cf)',
  },
  /* pastel tile — soft mint + cream squares */
  {
    id: 'floor-tile-pastel',
    label: 'Pastel Tile',
    css: 'repeating-conic-gradient(#eef8f0 0 25%, #cfeede 0 50%) 0 0 / 48px 48px',
  },
]
