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

/** One placed cottage in the never-graded decorate zone. */
export interface Placement {
  cottageId: string
  x: number
  y: number
  doorColor: string
  number: number
}

export interface World {
  placements: Placement[]
  decor: Record<string, string>
}

export interface Progress {
  currentWeek: number
  week1Complete: boolean
  lastScene?: string
}

export const DEFAULT_SETTINGS: Settings = {
  narrationOn: true,
  ttsRate: 0.95,
  reduceMotion: false,
  muted: false,
  learnerName: 'Alana',
}

const DEFAULT_WORLD: World = { placements: [], decor: {} }
const DEFAULT_PROGRESS: Progress = { currentWeek: 1, week1Complete: false }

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
    decor: stored.decor ?? DEFAULT_WORLD.decor,
  }
}

export function setWorld(w: World): void {
  writeJSON(WORLD_KEY, w)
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
