import type { ReactElement } from 'react'

/**
 * roomKit — the shared contract + style kit for the dollhouse interior decorator.
 * Every furniture/decor piece is a recolorable inline-SVG sticker drawn in one
 * cohesive "Bluey-ish" flat style (see STYLE below). The decorator, the tray, and
 * the art files all speak this contract.
 */

export type RoomCategory =
  | 'beds'
  | 'seating'
  | 'tables'
  | 'storage'
  | 'lamps'
  | 'rugs'
  | 'plants'
  | 'pets'
  | 'toys'
  | 'wallart'
  | 'windows'
  | 'kitchen'
  | 'bath'
  | 'food'
  | 'decor'

export type Surface = 'wall' | 'floor'

export interface RoomStickerProps {
  /** The recolorable main fill (hex). */
  color: string
  /** Render width/height in px (the decorator passes natural size × the item scale). */
  w: number
  h: number
}

export interface RoomStickerDef {
  /** Unique id, e.g. 'bed-cozy'. */
  kind: string
  label: string
  category: RoomCategory
  /** 'wall' snaps to the wall band; 'floor' sits on the floor. */
  surface: Surface
  recolorable: boolean
  defaultColor: string
  /** Natural width/height at scale 1. */
  w: number
  h: number
  /** ONE inline <svg> drawn in the flat Bluey style; the main body uses props.color. */
  render: (p: RoomStickerProps) => ReactElement
}

export interface SurfaceStyleDef {
  id: string
  label: string
  /** A CSS `background` shorthand value (gradient / pattern). */
  css: string
}

/**
 * STYLE (Bluey-inspired): flat vector, NO photoreal, NO heavy gradients. Bold,
 * rounded, friendly shapes with generous corner radii. Soft, warm, cheerful
 * colors. Optional thin darker outline (a darker shade of the fill) for gentle
 * definition. Charming small details (a pillow, a face, a leaf). The dominant
 * surface uses `props.color`; secondary accents are fixed. Drawn bottom-anchored
 * so floor pieces "sit" on the floor. Legible at small sizes.
 */

/** The recolor palette offered for room items (warm, cheerful, Bluey-ish). */
export const ROOM_PALETTE: string[] = [
  '#e8806b', '#d6604d', '#f0b429', '#f5d76e',
  '#86c06a', '#4fb0a5', '#5aa6c4', '#7a9bd6',
  '#b99fd6', '#e7a6c4', '#c98a5e', '#a9744f',
  '#fff3e0', '#fbe7cf', '#6b5740', '#ffffff',
]

/** Tray tabs, in the order the child sees them (text labels — no emoji). */
export const CATEGORIES: { key: RoomCategory; label: string }[] = [
  { key: 'beds', label: 'Beds' },
  { key: 'seating', label: 'Seats' },
  { key: 'tables', label: 'Tables' },
  { key: 'storage', label: 'Storage' },
  { key: 'lamps', label: 'Lamps' },
  { key: 'rugs', label: 'Rugs' },
  { key: 'plants', label: 'Plants' },
  { key: 'pets', label: 'Pets' },
  { key: 'toys', label: 'Toys' },
  { key: 'wallart', label: 'Wall Art' },
  { key: 'windows', label: 'Windows' },
  { key: 'kitchen', label: 'Kitchen' },
  { key: 'bath', label: 'Bath' },
  { key: 'food', label: 'Food' },
  { key: 'decor', label: 'Decor' },
]

/** The dollhouse's stacked rooms, top → bottom. */
export const DEFAULT_ROOMS: { id: string; name: string }[] = [
  { id: 'bedroom', name: 'Bedroom' },
  { id: 'living', name: 'Living Room' },
  { id: 'kitchen', name: 'Kitchen' },
  { id: 'bathroom', name: 'Bathroom' },
]
