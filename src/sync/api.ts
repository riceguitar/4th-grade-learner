/**
 * The persistence API client. Talks to the tiny PHP backend (server/api.php).
 * Everything here is best-effort and offline-safe: any failure resolves to
 * null/false so the app keeps working from localStorage.
 */

import type { Player } from './identity'
import type { SaveBlob } from './blob'

const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) || '/api.php'

/** Load a player's saved blob from the server, or null if not found / offline. */
export async function loadPlayer(p: Player): Promise<SaveBlob | null> {
  try {
    if (typeof fetch === 'undefined') return null
    const res = await fetch(`${API_BASE}?id=${encodeURIComponent(p.id)}`)
    if (!res.ok) return null
    const json = (await res.json()) as { found?: boolean; data?: SaveBlob }
    return json && json.found && json.data ? json.data : null
  } catch {
    return null
  }
}

/** Upsert a player's blob to the server. Returns whether it succeeded. */
export async function savePlayer(p: Player, blob: SaveBlob): Promise<boolean> {
  try {
    if (typeof fetch === 'undefined') return false
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: p.id, nickname: p.nickname, age: p.age, data: blob }),
    })
    return res.ok
  } catch {
    return false
  }
}
