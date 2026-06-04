import { create } from 'zustand'
import { getWorld, setWorld } from '@/storage/store'
import type { DecorItem, Interior, Placement, Room, RoomItem, World } from '@/storage/store'
import { DEFAULT_ROOMS } from '@/decorate/roomKit'

/**
 * The living state of Alana's world: the cottages she has built and placed, the
 * decorations she has scattered, her scene theme, AND the dollhouse interiors of
 * each house (keyed by cottageId). The SACRED, never-graded zone — the store only
 * records what she made. Coordinates are PERCENT (0–100). Persistence is local +
 * the background server sync; interiors ride inside the same world blob.
 */
interface WorldState {
  placements: Placement[]
  items: DecorItem[]
  theme: string
  decor: Record<string, string>
  interiors: Record<string, Interior>

  placeCottage: (p: Placement) => void
  updateCottage: (id: string, patch: Partial<Placement>) => void
  removeCottage: (id: string) => void

  addItem: (item: DecorItem) => void
  updateItem: (id: string, patch: Partial<DecorItem>) => void
  removeItem: (id: string) => void

  setTheme: (theme: string) => void
  setDecor: (key: string, value: string) => void

  // ── dollhouse interiors ──
  /** Create an empty interior (DEFAULT_ROOMS) for a cottage if it has none yet. */
  ensureInterior: (cottageId: string) => void
  setRoomSurface: (cottageId: string, roomId: string, patch: { wallpaperId?: string; floorId?: string }) => void
  addRoomItem: (cottageId: string, roomId: string, item: RoomItem) => void
  updateRoomItem: (cottageId: string, roomId: string, itemId: string, patch: Partial<RoomItem>) => void
  removeRoomItem: (cottageId: string, roomId: string, itemId: string) => void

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
      interiors: s.interiors,
      ...over,
    })
  }

  /** Apply a pure transform to one room of one house, then persist. */
  function mutateRoom(cottageId: string, roomId: string, fn: (room: Room) => Room): void {
    const interior = get().interiors[cottageId]
    if (!interior) return
    const interiors = {
      ...get().interiors,
      [cottageId]: { rooms: interior.rooms.map((rm) => (rm.id === roomId ? fn(rm) : rm)) },
    }
    set({ interiors })
    persist({ interiors })
  }

  return {
    placements: initial.placements,
    items: initial.items,
    theme: initial.theme,
    decor: initial.decor,
    interiors: initial.interiors ?? {},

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
      const interiors = { ...get().interiors }
      delete interiors[id]
      set({ placements, interiors })
      persist({ placements, interiors })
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

    ensureInterior: (cottageId) => {
      if (get().interiors[cottageId]) return
      const interior: Interior = {
        rooms: DEFAULT_ROOMS.map((r) => ({ id: r.id, name: r.name, wallpaperId: '', floorId: '', items: [] })),
      }
      const interiors = { ...get().interiors, [cottageId]: interior }
      set({ interiors })
      persist({ interiors })
    },
    setRoomSurface: (cottageId, roomId, patch) => mutateRoom(cottageId, roomId, (room) => ({ ...room, ...patch })),
    addRoomItem: (cottageId, roomId, item) =>
      mutateRoom(cottageId, roomId, (room) => ({ ...room, items: [...room.items, item] })),
    updateRoomItem: (cottageId, roomId, itemId, patch) =>
      mutateRoom(cottageId, roomId, (room) => ({
        ...room,
        items: room.items.map((it) => (it.id === itemId ? { ...it, ...patch } : it)),
      })),
    removeRoomItem: (cottageId, roomId, itemId) =>
      mutateRoom(cottageId, roomId, (room) => ({ ...room, items: room.items.filter((it) => it.id !== itemId) })),

    reset: () => {
      set({ placements: [], items: [], theme: 'dusk', decor: {}, interiors: {} })
      persist({ placements: [], items: [], theme: 'dusk', decor: {}, interiors: {} })
    },

    hydrateFromStorage: () => {
      const w = getWorld()
      set({ placements: w.placements, items: w.items, theme: w.theme, decor: w.decor, interiors: w.interiors ?? {} })
    },
  }
})
