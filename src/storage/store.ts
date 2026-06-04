/**
 * Small mutable state (spec §10): settings, progress, and the ungraded
 * decoration world. Mirrors the electron-store tier — here over localStorage,
 * safe in non-browser / test environments (reads return defaults, writes no-op).
 */

export interface Settings {
  narrationOn: boolean
  ttsRate: number
  reduceMotion: boolean
  muted: boolean
  learnerName: string
}

/** One placed cottage in the never-graded decorate zone. Coords are PERCENT
 * (0–100) of the canvas, so the world renders correctly at any size. */
export interface Placement {
  cottageId: string
  x: number
  y: number
  number: number
  doorColor: string
  roofColor?: string
  wallColor?: string
  scale?: number
}

/** A free decoration the child placed (tree, flower, animal, lantern, …). */
export interface DecorItem {
  id: string
  kind: string
  x: number
  y: number
  color?: string
  scale?: number
  rot?: number
}

/** A placed furniture/decor sticker inside a dollhouse room. Coords are PERCENT
 * of the room (x across, y down). */
export interface RoomItem {
  id: string
  kind: string
  surface: 'wall' | 'floor'
  x: number
  y: number
  z: number
  scale?: number
  rot?: number
  color?: string
  flip?: boolean
}

/** One room of a dollhouse: wallpaper, floor, and the items placed in it. */
export interface Room {
  id: string
  name: string
  wallpaperId: string
  floorId: string
  items: RoomItem[]
}

/** A house's interior = a stack of decorated rooms. */
export interface Interior {
  rooms: Room[]
}

export interface World {
  placements: Placement[]
  items: DecorItem[]
  /** Scene theme: 'day' | 'dusk' | 'night'. */
  theme: string
  /** Legacy free-decoration map (kept for back-compat). */
  decor: Record<string, string>
  /** Per-cottage dollhouse interiors, keyed by cottageId (additive — old saves load fine). */
  interiors?: Record<string, Interior>
}

export interface Progress {
  currentWeek: number
  week1Complete: boolean
  /** Story chapters she has finished (global ids, e.g. 'ch1', 'w2-ch1'). */
  seenChapters?: string[]
  /** True once Alana has left the title card at least once (drives "Continue"). */
  started?: boolean
  /** The last scene she was on (for info / future fine-grained resume). */
  lastScene?: string
}

export const DEFAULT_SETTINGS: Settings = {
  narrationOn: true,
  ttsRate: 0.95,
  reduceMotion: false,
  muted: false,
  learnerName: 'Alana',
}

const DEFAULT_WORLD: World = { placements: [], items: [], theme: 'dusk', decor: {}, interiors: {} }
const DEFAULT_PROGRESS: Progress = { currentWeek: 1, week1Complete: false, started: false, seenChapters: [] }

const SETTINGS_KEY = 'lh.settings.v1'
const PROGRESS_KEY = 'lh.progress.v1'
const WORLD_KEY = 'lh.world.v1'

// ---- Settings ----

export function getSettings(): Settings {
  return { ...DEFAULT_SETTINGS, ...readJSON<Partial<Settings>>(SETTINGS_KEY) }
}

export function setSettings(p: Partial<Settings>): void {
  writeJSON(SETTINGS_KEY, { ...getSettings(), ...p })
}

// ---- Progress ----

export function getProgress(): Progress {
  return { ...DEFAULT_PROGRESS, ...readJSON<Partial<Progress>>(PROGRESS_KEY) }
}

export function setProgress(p: Partial<Progress>): void {
  writeJSON(PROGRESS_KEY, { ...getProgress(), ...p })
}

// ---- World (the sacred, never-graded decorate zone) ----

export function getWorld(): World {
  const stored = readJSON<Partial<World>>(WORLD_KEY)
  return {
    placements: stored.placements ?? DEFAULT_WORLD.placements,
    items: stored.items ?? DEFAULT_WORLD.items,
    theme: stored.theme ?? DEFAULT_WORLD.theme,
    decor: stored.decor ?? DEFAULT_WORLD.decor,
    interiors: stored.interiors ?? {},
  }
}

export function setWorld(w: World): void {
  writeJSON(WORLD_KEY, w)
}

// ---- Start fresh ----

/**
 * Wipe progress, the decorate world, and the attempt-event log (but KEEP
 * settings like mute/narration). Pair with a reload so in-memory stores reset.
 */
export function resetAll(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    for (const k of [PROGRESS_KEY, WORLD_KEY, 'lh.events.v1']) {
      window.localStorage.removeItem(k)
    }
  } catch {
    /* best-effort */
  }
}

// ---- localStorage helpers (degrade quietly off-browser) ----

function readJSON<T>(key: string): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {} as T
    const raw = window.localStorage.getItem(key)
    if (!raw) return {} as T
    const parsed = JSON.parse(raw)
    return (parsed && typeof parsed === 'object' ? parsed : {}) as T
  } catch {
    return {} as T
  }
}

function writeJSON(key: string, value: unknown): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable — keep going; persistence is best-effort */
  }
}
