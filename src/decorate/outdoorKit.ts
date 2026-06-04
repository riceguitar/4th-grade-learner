import type { ReactElement } from 'react'

/**
 * The contract for one placeable Hill sticker. Original SVG art only — no emoji.
 * `render(color, size)` returns a square SVG that is BOTTOM-ANCHORED (the object's
 * base near the bottom edge, centred horizontally) because the world places each
 * piece by its bottom-centre, so it "sits" on the ground where it's dropped.
 *
 * This is the same shape as the legacy StickerDef plus a `category` so the now-
 * generous tray can be grouped. The house-interior art established the look we
 * match here: flat, friendly, rounded storybook shapes (Bluey-ish).
 */
export interface OutdoorSticker {
  kind: string
  label: string
  category: OutdoorCategory
  /** If true, the piece's MAIN fill uses the passed color (others may be fixed). */
  recolorable: boolean
  defaultColor?: string
  /** Base width in px at scale 1. */
  base: number
  render: (color: string, size: number) => ReactElement
}

export type OutdoorCategory =
  | 'animals'
  | 'pets'
  | 'bugs'
  | 'flowers'
  | 'trees'
  | 'garden'
  | 'build'
  | 'path'
  | 'sky'
  | 'props'

/** Tray groupings, in display order. Text labels only — never emoji. */
export const OUTDOOR_CATEGORIES: { key: OutdoorCategory; label: string }[] = [
  { key: 'animals', label: 'Animals' },
  { key: 'pets', label: 'Pets' },
  { key: 'bugs', label: 'Little critters' },
  { key: 'flowers', label: 'Flowers' },
  { key: 'trees', label: 'Trees & plants' },
  { key: 'garden', label: 'Garden' },
  { key: 'build', label: 'Buildings' },
  { key: 'path', label: 'Paths & water' },
  { key: 'sky', label: 'Sky' },
  { key: 'props', label: 'Fun stuff' },
]

/** A warm, generous palette shared by the recolor swatches (mirrors the hill's). */
export const OUTDOOR_PALETTE: string[] = [
  '#d64550', '#e8806b', '#f2a6a0', '#c23b6b',
  '#e0892f', '#f0b429', '#f5d76e', '#fff3c4',
  '#4d8c4a', '#6fbf5a', '#a7d98a', '#2f7d5b',
  '#3a7ca5', '#5aa6c4', '#9bd3e0', '#2c4a86',
  '#7e5a86', '#9b6fb0', '#c98fb0', '#e7b3d2',
  '#7d5a3a', '#c4a06d', '#fbf3e2', '#ffffff',
  '#4a3b2a', '#3a3a3a',
]

/** De-dupe a sticker list by `kind`, keeping the first occurrence. */
export function dedupeStickers(list: OutdoorSticker[]): OutdoorSticker[] {
  const seen = new Set<string>()
  const out: OutdoorSticker[] = []
  for (const s of list) {
    if (seen.has(s.kind)) continue
    seen.add(s.kind)
    out.push(s)
  }
  return out
}
