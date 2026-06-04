/**
 * roomArt — aggregates every art file the team drew (wave 1 + wave 2) into one
 * registry the decorator consumes. Each category file exports a RoomStickerDef[];
 * surfaces*.tsx export the wallpaper/floor CSS styles. Duplicate ids are de-duped
 * (first wins) as a safety net.
 */
import type { RoomStickerDef, SurfaceStyleDef } from '@/decorate/roomKit'
import { BEDS } from '@/decorate/art/beds'
import { BEDS2 } from '@/decorate/art/beds2'
import { SEATING } from '@/decorate/art/seating'
import { SEATING2 } from '@/decorate/art/seating2'
import { TABLES } from '@/decorate/art/tables'
import { TABLES2 } from '@/decorate/art/tables2'
import { STORAGE } from '@/decorate/art/storage'
import { STORAGE2 } from '@/decorate/art/storage2'
import { LAMPS } from '@/decorate/art/lamps'
import { LAMPS2 } from '@/decorate/art/lamps2'
import { RUGS } from '@/decorate/art/rugs'
import { RUGS2 } from '@/decorate/art/rugs2'
import { PLANTS } from '@/decorate/art/plants'
import { PLANTS2 } from '@/decorate/art/plants2'
import { PETS } from '@/decorate/art/pets'
import { PETS2 } from '@/decorate/art/pets2'
import { TOYS } from '@/decorate/art/toys'
import { TOYS2 } from '@/decorate/art/toys2'
import { WALLART } from '@/decorate/art/wallart'
import { WALLART2 } from '@/decorate/art/wallart2'
import { WINDOWS } from '@/decorate/art/windows'
import { WINDOWS2 } from '@/decorate/art/windows2'
import { KITCHEN } from '@/decorate/art/kitchen'
import { KITCHEN2 } from '@/decorate/art/kitchen2'
import { BATH } from '@/decorate/art/bath'
import { BATH2 } from '@/decorate/art/bath2'
import { DECOR } from '@/decorate/art/decor'
import { DECOR2 } from '@/decorate/art/decor2'
import { FOOD } from '@/decorate/art/food'
import { FOOD2 } from '@/decorate/art/food2'
import { WALLPAPERS as WP1, FLOORS as FL1 } from '@/decorate/art/surfaces'
import { WALLPAPERS2, FLOORS2 } from '@/decorate/art/surfaces2'

const RAW_STICKERS: RoomStickerDef[] = [
  ...BEDS, ...BEDS2, ...SEATING, ...SEATING2, ...TABLES, ...TABLES2, ...STORAGE, ...STORAGE2,
  ...LAMPS, ...LAMPS2, ...RUGS, ...RUGS2, ...PLANTS, ...PLANTS2, ...PETS, ...PETS2,
  ...TOYS, ...TOYS2, ...WALLART, ...WALLART2, ...WINDOWS, ...WINDOWS2, ...KITCHEN, ...KITCHEN2,
  ...BATH, ...BATH2, ...DECOR, ...DECOR2, ...FOOD, ...FOOD2,
]

function dedupeById<T extends { id?: string; kind?: string }>(arr: T[], key: 'id' | 'kind'): T[] {
  const seen = new Set<string>()
  return arr.filter((x) => {
    const k = String(x[key])
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

export const ROOM_STICKERS: RoomStickerDef[] = dedupeById(RAW_STICKERS, 'kind')

export const STICKER_BY_KIND: Record<string, RoomStickerDef> = Object.fromEntries(
  ROOM_STICKERS.map((s) => [s.kind, s]),
)

export const WALLPAPERS: SurfaceStyleDef[] = dedupeById([...WP1, ...WALLPAPERS2], 'id')
export const FLOORS: SurfaceStyleDef[] = dedupeById([...FL1, ...FLOORS2], 'id')

/** Resolve a wallpaper/floor id to its CSS background (falls back to the first). */
export function wallpaperCss(id: string): string {
  return (WALLPAPERS.find((w) => w.id === id) ?? WALLPAPERS[0])?.css ?? '#fbeef2'
}
export function floorCss(id: string): string {
  return (FLOORS.find((f) => f.id === id) ?? FLOORS[0])?.css ?? '#caa06a'
}
export function defaultWallpaperId(): string {
  return WALLPAPERS[0]?.id ?? 'wall-cream'
}
export function defaultFloorId(): string {
  return FLOORS[0]?.id ?? 'floor-wood'
}

export type { RoomStickerDef, SurfaceStyleDef }
