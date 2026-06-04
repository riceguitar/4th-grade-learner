import { useState } from 'react'
import { useScene } from '@/state/sceneStore'
import { getSettings, setSettings } from '@/storage/store'

/**
 * NavBar — a small persistent nav at the top of the paper stage, so Alana can
 * always get home to her village, peek at the grown-up view, or mute the sound.
 * Hidden on the title card and the finale (those are full-screen moments).
 * Intentionally tiny and calm — no score, no progress bar, just gentle wayfinding.
 */
export function NavBar() {
  const name = useScene((s) => s.name)
  const go = useScene((s) => s.go)
  const back = useScene((s) => s.back)
  const canGoBack = useScene((s) => s.history.length > 0)
  const [muted, setMuted] = useState<boolean>(() => getSettings().muted)

  if (name === 'title' || name === 'finale') return null

  function toggleMute() {
    const next = !muted
    setMuted(next)
    setSettings({ muted: next })
    // Hush anything currently being narrated, immediately.
    if (next && typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
  }

  return (
    <div className="mb-2 flex items-center justify-between gap-2">
      {/* left: step back one scene (out of a chapter/practice) when there's
          somewhere to step back to */}
      <div className="flex items-center gap-2">
        {canGoBack && <NavBtn icon="←" label="Back" onClick={back} />}
      </div>
      {/* right: the persistent wayfinding — home, sound, grown-ups */}
      <div className="flex items-center gap-2">
        {name !== 'map' && <NavBtn icon="🏡" label="Village" onClick={() => go('map')} />}
        <NavBtn icon={muted ? '🔇' : '🔊'} label={muted ? 'Muted' : 'Sound'} onClick={toggleMute} />
        {name !== 'dashboard' && <NavBtn icon="👋" label="Grown-ups" onClick={() => go('dashboard')} />}
      </div>
    </div>
  )
}

function NavBtn({ icon, label, onClick }: { icon: string; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="glued flex items-center gap-1 rounded-full border-2 border-kraftd/50 bg-paper2/80 px-3 py-1 font-serif text-sm text-ink transition hover:bg-glow/30 active:translate-y-[1px]"
    >
      <span aria-hidden>{icon}</span>
      <span>{label}</span>
    </button>
  )
}
