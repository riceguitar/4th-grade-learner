import { create } from 'zustand'
import { useWisp } from '@/state/wispStore'
import { setProgress } from '@/storage/store'

/**
 * The flat list of named scenes the app can show. The orchestrator's `App.tsx`
 * switches on `useScene().name` and renders the matching scene inside
 * `<SceneFrame>`. There is no react-router — this tiny store IS the router.
 */
export type SceneName =
  | 'title'
  | 'map'
  | 'chapter'
  | 'practice'
  | 'decorate'
  | 'interior'
  | 'reward'
  | 'finale'
  | 'dashboard'

/**
 * `sessionId` is captured ONCE at module load from the browser clock. Every
 * logged attempt event in a single page-load session shares this id, so the
 * dashboard can group "a sitting" together. It is intentionally a plain
 * timestamp string — no network, no uuid dependency.
 */
const SESSION_ID = String(Date.now())

interface SceneState {
  name: SceneName
  /**
   * Free-form navigation payload for the current scene. Shapes (by scene):
   *   chapter   { chapterId }
   *   practice  { mode:'read'|'compare'|'round'|'addsub'|'detective', title, skill }
   *   decorate  { cottageNumber }
   *   reward    { line, next?:SceneName, nextParams? }
   */
  params: any
  /** Constant for the life of this page load; shared by every attempt event. */
  sessionId: string
  /** A small back-stack so `back()` returns to the previous scene. */
  history: { name: SceneName; params: any }[]
  /** Which week's region the map is showing. 0 = follow the current (furthest) week. */
  viewedWeek: number
  /** Navigate forward to a scene, pushing the current one onto the history. */
  go: (name: SceneName, params?: any) => void
  /** Pop back to the previous scene; no-op (stays put) if there is none. */
  back: () => void
  /** Show a particular week's region on the map (0 = follow current). */
  setViewedWeek: (n: number) => void
}

export const useScene = create<SceneState>((set, get) => ({
  // The journey always begins at the title card.
  name: 'title',
  params: {},
  sessionId: SESSION_ID,
  history: [],
  viewedWeek: 0,

  setViewedWeek: (n) => set({ viewedWeek: n }),

  go: (name, params = {}) => {
    // Clear any lingering companion bubble so a line from the last scene can't
    // follow Alana into the next one.
    useWisp.getState().hide()
    // Persist a resume breadcrumb: once she's left the title, she has "started",
    // so the title offers Continue. Her village/mastery/log already persist.
    if (name !== 'title') setProgress({ started: true, lastScene: name })
    set((s) => ({
      name,
      params,
      history: [...s.history, { name: s.name, params: s.params }],
    }))
  },

  back: () => {
    const { history } = get()
    if (history.length === 0) return
    useWisp.getState().hide()
    const prev = history[history.length - 1]
    set({
      name: prev.name,
      params: prev.params,
      history: history.slice(0, -1),
    })
  },
}))
