/**
 * Player identity — a nickname + age, no passwords. The combo IS the player id
 * (a slug), which is how their save is found on the server next time.
 */

export interface Player {
  nickname: string
  age: number
  id: string
}

const KEY = 'lh.player'

function ls(): Storage | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null
  } catch {
    return null
  }
}

/** Stable id from nickname+age, e.g. "Alana", 9 → "alana-9". */
export function slugId(nickname: string, age: number): string {
  const slug =
    nickname
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 60) || 'player'
  return `${slug}-${age}`
}

export function getPlayer(): Player | null {
  const s = ls()
  if (!s) return null
  try {
    const raw = s.getItem(KEY)
    return raw ? (JSON.parse(raw) as Player) : null
  } catch {
    return null
  }
}

export function setPlayer(nickname: string, age: number): Player {
  const p: Player = { nickname: nickname.trim().slice(0, 40), age, id: slugId(nickname, age) }
  const s = ls()
  if (s) {
    try {
      s.setItem(KEY, JSON.stringify(p))
    } catch {
      /* ignore */
    }
  }
  return p
}

export function clearPlayer(): void {
  const s = ls()
  if (s) {
    try {
      s.removeItem(KEY)
    } catch {
      /* ignore */
    }
  }
}
