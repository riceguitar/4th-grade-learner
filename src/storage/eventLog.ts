import { AttemptEvent } from '@/shared/types'

const STORAGE_KEY = 'lh.events.v1'

/**
 * The append-only attempt-event log — the analytics spine (spec §10).
 *
 * Backed by localStorage in the browser; falls back to an in-memory array in
 * non-browser / test environments (or when `persist` is false). Mastery, the
 * spaced-repetition scheduler, and the parent dashboard are all *derived* from
 * this immutable log, so it is correct-by-construction and re-playable.
 */
export class EventLog {
  private persist: boolean
  private memory: AttemptEvent[] = []

  constructor(persist: boolean = true) {
    // Only persist when asked AND a usable localStorage actually exists.
    this.persist = persist && hasLocalStorage()
  }

  /** Validate (via zod) and append a single event. */
  append(e: AttemptEvent): void {
    const event = AttemptEvent.parse(e)
    if (this.persist) {
      const events = this.readAll()
      events.push(event)
      this.writeAll(events)
    } else {
      this.memory.push(event)
    }
  }

  /** Every event, in insertion (oldest-first) order. */
  all(): AttemptEvent[] {
    return this.persist ? this.readAll() : this.memory.slice()
  }

  /** The most-recent `n` events for a skill, most-recent first. */
  recent(skill: string, n: number): AttemptEvent[] {
    const forSkill = this.all().filter((e) => e.skill === skill)
    forSkill.reverse() // most-recent first
    return forSkill.slice(0, n)
  }

  /** Fraction correct (0..1) across all logged attempts for a skill; 0 if none. */
  accuracy(skill: string): number {
    const forSkill = this.all().filter(
      (e) => e.skill === skill && typeof e.correct === 'boolean',
    )
    if (forSkill.length === 0) return 0
    const correct = forSkill.filter((e) => e.correct === true).length
    return correct / forSkill.length
  }

  /** Wipe the log (both memory and any persisted copy). */
  clear(): void {
    this.memory = []
    if (this.persist) {
      try {
        window.localStorage.removeItem(STORAGE_KEY)
      } catch {
        /* ignore — nothing to clear */
      }
    }
  }

  private readAll(): AttemptEvent[] {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return []
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed)) return []
      // Re-validate each row; drop anything malformed rather than throwing.
      const out: AttemptEvent[] = []
      for (const row of parsed) {
        const result = AttemptEvent.safeParse(row)
        if (result.success) out.push(result.data)
      }
      return out
    } catch {
      return []
    }
  }

  private writeAll(events: AttemptEvent[]): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
    } catch {
      /* storage full or unavailable — degrade quietly, never block the child */
    }
  }
}

/** True only when a real, writable localStorage is reachable. */
function hasLocalStorage(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false
    const probe = '__lh_probe__'
    window.localStorage.setItem(probe, '1')
    window.localStorage.removeItem(probe)
    return true
  } catch {
    return false
  }
}

/** The app-wide singleton (persists to localStorage when available). */
export const eventLog: EventLog = new EventLog()

/**
 * Log an attempt against the singleton, stamping the current epoch
 * milliseconds from the browser clock as `ts` (caller may override).
 */
export function track(e: Omit<AttemptEvent, 'ts'> & { ts?: number }): void {
  eventLog.append({ ts: Date.now(), ...e })
}
