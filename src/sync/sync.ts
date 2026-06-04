/**
 * The sync orchestration: pull a player's save from the server at boot, and push
 * local changes back up in the background. All best-effort and offline-safe — the
 * app never blocks on the network and always works from localStorage.
 */

import { getPlayer } from './identity'
import { readBlob, writeBlob, blobSignature } from './blob'
import { loadPlayer, savePlayer } from './api'
import { useWorld } from '@/state/worldStore'

let lastSig = ''

/**
 * On boot (and after a new identity is set): pull this player's server save into
 * localStorage and re-hydrate the caching world store. If the server has nothing
 * (new player) or is unreachable, whatever is already local is kept untouched.
 */
export async function syncBootstrap(): Promise<void> {
  const player = getPlayer()
  if (!player) return
  const blob = await loadPlayer(player)
  if (blob) {
    writeBlob(blob)
    try {
      useWorld.getState().hydrateFromStorage()
    } catch {
      /* store not ready in some environments — harmless */
    }
  }
  lastSig = blobSignature()
}

let timer: ReturnType<typeof setInterval> | null = null

/** Start best-effort autosave: push local → server every few seconds when it has
 *  changed, plus on tab-hide and page-unload. */
export function startAutoSync(): void {
  if (typeof window === 'undefined') return
  stopAutoSync()
  timer = setInterval(flushNow, 5000)
  window.addEventListener('beforeunload', flushNow)
  document.addEventListener('visibilitychange', onVisibility)
}

export function stopAutoSync(): void {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('beforeunload', flushNow)
    document.removeEventListener('visibilitychange', onVisibility)
  }
}

function onVisibility(): void {
  if (typeof document !== 'undefined' && document.visibilityState === 'hidden') flushNow()
}

/** Push the current local save to the server if it has changed since last push. */
export function flushNow(): void {
  const player = getPlayer()
  if (!player) return
  const sig = blobSignature()
  if (sig === lastSig) return
  lastSig = sig
  void savePlayer(player, readBlob())
}
