import { dedupeStickers, type OutdoorSticker } from '@/decorate/outdoorKit'
import { WOODLAND } from '@/decorate/outdoorArt/woodland'
import { PETS_OUT } from '@/decorate/outdoorArt/pets'
import { BUGS_OUT } from '@/decorate/outdoorArt/bugs'
import { FLOWERS_OUT } from '@/decorate/outdoorArt/flowers'
import { TREES_OUT } from '@/decorate/outdoorArt/trees'
import { GARDEN_OUT } from '@/decorate/outdoorArt/garden'
import { STRUCTURES_OUT } from '@/decorate/outdoorArt/structures'
import { PATHS_OUT } from '@/decorate/outdoorArt/paths'
import { SKY_OUT } from '@/decorate/outdoorArt/sky'
import { PROPS_OUT } from '@/decorate/outdoorArt/props'

/**
 * The expanded Hill art set — ~119 original SVG stickers drawn in the same
 * storybook style as the house interiors (no emoji). Each themed batch lives in
 * its own file under outdoorArt/; this aggregates them with a de-dupe safety net
 * so a stray repeated `kind` can never crash the tray.
 */
export const NEW_OUTDOOR_STICKERS: OutdoorSticker[] = dedupeStickers([
  ...WOODLAND,
  ...PETS_OUT,
  ...BUGS_OUT,
  ...FLOWERS_OUT,
  ...TREES_OUT,
  ...GARDEN_OUT,
  ...STRUCTURES_OUT,
  ...PATHS_OUT,
  ...SKY_OUT,
  ...PROPS_OUT,
])
