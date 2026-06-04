import { create } from 'zustand'
import { getWorld, setWorld } from '@/storage/store'
import type { Placement, World } from '@/storage/store'

/**
 * The living state of Alana's hillside: which cottages she has placed and how
 * she has decorated her world. This is the SACRED, never-graded zone — the
 * store only records what she made, it never judges it.
 *
 * Persistence is local-only (localStorage today, SQLite later). We hydrate from
 * `getWorld()` at module load and write back via `setWorld()` on every change,
 * so her village is exactly as she left it when she returns.
 */
interface WorldState {
  /** Cottages she has dropped onto the hill, each with its painted door. */
  placements: Placement[]
  /** Free decoration map (key → chosen value), e.g. a hill's door-color. */
  decor: Record<string, string>
  /** Add a freshly-built cottage to the world (and persist). */
  placeCottage: (p: Placement) => void
  /** Record a decoration choice under `key` (and persist). */
  setDecor: (key: string, value: string) => void
  /** Clear the whole world back to empty (and persist). */
  reset: () => void
}

// Pull whatever she has already built off disk so the hill is never blank on
// a return visit.
const initial: World = getWorld()

/** Mirror the current store slice out to local persistence. */
function persist(placements: Placement[], decor: Record<string, string>): void {
  setWorld({ placements, decor })
}

export const useWorld = create<WorldState>((set, get) => ({
  placements: initial.placements,
  decor: initial.decor,

  placeCottage: (p) => {
    const placements = [...get().placements, p]
    persist(placements, get().decor)
    set({ placements })
  },

  setDecor: (key, value) => {
    const decor = { ...get().decor, [key]: value }
    persist(get().placements, decor)
    set({ decor })
  },

  reset: () => {
    const placements: Placement[] = []
    const decor: Record<string, string> = {}
    persist(placements, decor)
    set({ placements, decor })
  },
}))
