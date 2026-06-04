import { create } from 'zustand'
import { getWorld, setWorld } from '@/storage/store'
import type { DecorItem, Placement, World } from '@/storage/store'

/**
 * The living state of Alana's hillside: the cottages she has built and placed,
 * the decorations she has scattered, and her chosen scene theme. This is the
 * SACRED, never-graded zone — the store only records what she made.
 *
 * Persistence is local-only (localStorage today, SQLite later). We hydrate from
 * `getWorld()` at module load and write back on every change, so her village is
 * exactly as she left it when she returns. Coordinates are PERCENT (0–100), so
 * the same world renders correctly on the big decorate canvas and the map hub.
 */
interface WorldState {
  placements: Placement[]
  items: DecorItem[]
  theme: string
  decor: Record<string, string>

  /** Add a freshly-built cottage to the world. */
  placeCottage: (p: Placement) => void
  /** Patch a placed cottage (move / recolor / resize). */
  updateCottage: (id: string, patch: Partial<Placement>) => void
  /** Remove a cottage. */
  removeCottage: (id: string) => void

  /** Drop a new decoration. */
  addItem: (item: DecorItem) => void
  /** Patch a decoration (move / recolor / resize / rotate). */
  updateItem: (id: string, patch: Partial<DecorItem>) => void
  /** Remove a decoration. */
  removeItem: (id: string) => void

  /** Choose the sky/grass theme. */
  setTheme: (theme: string) => void
  /** Legacy decoration map setter (kept for back-compat). */
  setDecor: (key: string, value: string) => void

  /** Clear the whole world back to empty. */
  reset: () => void
  /** Re-read the world from localStorage (after a server sync overwrites it). */
  hydrateFromStorage: () => void
}

const initial: World = getWorld()

export const useWorld = create<WorldState>((set, get) => {
  /** Snapshot the slice out to local persistence after any change. */
  function persist(over: Partial<World> = {}): void {
    const s = get()
    setWorld({
      placements: s.placements,
      items: s.items,
      theme: s.theme,
      decor: s.decor,
      ...over,
    })
  }

  return {
    placements: initial.placements,
    items: initial.items,
    theme: initial.theme,
    decor: initial.decor,

    placeCottage: (p) => {
      const placements = [...get().placements, p]
      set({ placements })
      persist({ placements })
    },
    updateCottage: (id, patch) => {
      const placements = get().placements.map((p) => (p.cottageId === id ? { ...p, ...patch } : p))
      set({ placements })
      persist({ placements })
    },
    removeCottage: (id) => {
      const placements = get().placements.filter((p) => p.cottageId !== id)
      set({ placements })
      persist({ placements })
    },

    addItem: (item) => {
      const items = [...get().items, item]
      set({ items })
      persist({ items })
    },
    updateItem: (id, patch) => {
      const items = get().items.map((it) => (it.id === id ? { ...it, ...patch } : it))
      set({ items })
      persist({ items })
    },
    removeItem: (id) => {
      const items = get().items.filter((it) => it.id !== id)
      set({ items })
      persist({ items })
    },

    setTheme: (theme) => {
      set({ theme })
      persist({ theme })
    },
    setDecor: (key, value) => {
      const decor = { ...get().decor, [key]: value }
      set({ decor })
      persist({ decor })
    },

    reset: () => {
      set({ placements: [], items: [], theme: 'dusk', decor: {} })
      persist({ placements: [], items: [], theme: 'dusk', decor: {} })
    },

    hydrateFromStorage: () => {
      const w = getWorld()
      set({ placements: w.placements, items: w.items, theme: w.theme, decor: w.decor })
    },
  }
})
