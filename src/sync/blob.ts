/**
 * A player's whole save = the four localStorage keys, bundled into one JSON blob.
 * The server stores/returns exactly this blob; the rest of the app keeps reading
 * localStorage as before, so persistence is a thin layer on top of what works.
 */

const KEYS = {
  settings: 'lh.settings.v1',
  progress: 'lh.progress.v1',
  world: 'lh.world.v1',
  events: 'lh.events.v1',
} as const

export interface SaveBlob {
  settings?: unknown
  progress?: unknown
  world?: unknown
  events?: unknown
}

function ls(): Storage | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null
  } catch {
    return null
  }
}
function getKey(k: string): unknown {
  const s = ls()
  if (!s) return undefined
  try {
    const raw = s.getItem(k)
    return raw ? JSON.parse(raw) : undefined
  } catch {
    return undefined
  }
}
function setKey(k: string, v: unknown): void {
  const s = ls()
  if (!s || v === undefined || v === null) return
  try {
    s.setItem(k, JSON.stringify(v))
  } catch {
    /* quota / unavailable — degrade quietly */
  }
}

// Keep the synced payload bounded — the attempt log can grow without limit.
const EVENT_CAP = 4000

/** Gather the current local save into one blob (events capped to a recent tail). */
export function readBlob(): SaveBlob {
  let events = getKey(KEYS.events)
  if (Array.isArray(events) && events.length > EVENT_CAP) events = events.slice(-EVENT_CAP)
  return {
    settings: getKey(KEYS.settings),
    progress: getKey(KEYS.progress),
    world: getKey(KEYS.world),
    events,
  }
}

/** Write a server blob back into localStorage (the app then reads it as usual). */
export function writeBlob(b: SaveBlob): void {
  setKey(KEYS.settings, b.settings)
  setKey(KEYS.progress, b.progress)
  setKey(KEYS.world, b.world)
  setKey(KEYS.events, b.events)
}

/** A cheap change-signature so autosave only pushes when something actually changed. */
export function blobSignature(): string {
  const s = ls()
  if (!s) return ''
  try {
    return Object.values(KEYS)
      .map((k) => (s.getItem(k) ?? '').length)
      .join('-')
  } catch {
    return ''
  }
}
