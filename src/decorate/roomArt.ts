/**
 * roomArt — aggregates every art file the team drew into one registry the
 * decorator consumes. Each category file exports a RoomStickerDef[]; surfaces.tsx
 * exports the wallpaper/floor CSS styles.
 */
import type { RoomStickerDef, SurfaceStyleDef } from '@/decorate/roomKit'
import { BEDS } from '@/decorate/art/beds'
import { SEATING } from '@/decorate/art/seating'
import { TABLES } from '@/decorate/art/tables'
import { STORAGE } from '@/decorate/art/storage'
import { LAMPS } from '@/decorate/art/lamps'
import { RUGS } from '@/decorate/art/rugs'
import { PLANTS } from '@/decorate/art/plants'
import { PETS } from '@/decorate/art/pets'
import { PETS2 } from '@/decorate/art/pets2'
import { TOYS } from '@/decorate/art/toys'
import { WALLART } from '@/decorate/art/wallart'
import { WINDOWS } from '@/decorate/art/windows'
import { KITCHEN } from '@/decorate/art/kitchen'
import { BATH } from '@/decorate/art/bath'
import { DECOR } from '@/decorate/art/decor'
import { FOOD } from '@/decorate/art/food'
import { WALLPAPERS, FLOORS } from '@/decorate/art/surfaces'

export const ROOM_STICKERS: RoomStickerDef[] = [
  ...BEDS, ...SEATING, ...TABLES, ...STORAGE, ...LAMPS, ...RUGS, ...PLANTS,
  ...PETS, ...PETS2, ...TOYS, ...WALLART, ...WINDOWS, ...KITCHEN, ...BATH, ...DECOR, ...FOOD,
]

export const STICKER_BY_KIND: Record<string, RoomStickerDef> = Object.fromEntries(
  ROOM_STICKERS.map((s) => [s.kind, s]),
)

export { WALLPAPERS, FLOORS }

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
