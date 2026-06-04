import React, { useMemo } from 'react'
import { Wisp } from '@/companion/Wisp'
import { NavBar } from '@/scenes/NavBar'
import { useScene } from '@/state/sceneStore'

// Spatial / creative scenes get a wide stage that uses the whole screen; reading
// and math scenes stay a comfortable readable width.
const WIDE_SCENES = new Set(['interior', 'decorate', 'map'])

/**
 * SceneFrame — the persistent shell every scene lives inside.
 *
 * A full-screen night sky (deep blue radial, like the prototype's body bg) with
 * a soft starfield, and a centered paper "stage" card that wraps the scene's
 * own content. Wisp floats as an overlay so the companion never unmounts as
 * scenes change. This mirrors the validated prototype look: a warm lantern-lit
 * paper collage glowing against the dusk.
 */
export function SceneFrame({ children }: { children: React.ReactNode }) {
  // A fixed, deterministic scatter of stars so the sky doesn't twinkle-jump on
  // every re-render (it would feel jittery, not cozy).
  const stars = useMemo(() => makeStars(46), [])
  const wide = WIDE_SCENES.has(useScene((s) => s.name))

  return (
    <div
      className="relative min-h-screen w-full flex items-center justify-center p-6"
      style={{
        background:
          'radial-gradient(1200px 700px at 50% -10%, #2c3566, #14162c 80%), #1b1f3a',
      }}
    >
      {/* ambient starfield, behind everything */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              opacity: s.opacity,
              background: '#ffe7a3',
              boxShadow: '0 0 6px #ffe7a3',
            }}
          />
        ))}
      </div>

      {/* the centered paper stage — wide for spatial scenes, readable otherwise */}
      <div className={`relative z-10 w-full animate-fade ${wide ? 'max-w-[min(96vw,1600px)]' : 'max-w-[920px]'}`}>
        <div className="paper-texture glued-lg relative rounded-2xl border border-[#e7d8b6] px-8 pb-8 pt-5 min-h-[600px]">
          <NavBar />
          {children}
        </div>
      </div>

      {/* Wisp floats in the night-sky margin, in the lower-left CORNER of the
          window — deliberately outside the paper stage so the sprite and its
          bubble never sit on top of the buttons or the work area. */}
      <div className="pointer-events-none absolute bottom-5 left-5 z-30">
        <Wisp />
      </div>
    </div>
  )
}

interface Star {
  left: string
  top: string
  size: string
  opacity: number
}

/** Deterministic-ish scatter (seeded by index) for a calm, fixed sky. */
function makeStars(count: number): Star[] {
  const out: Star[] = []
  let seed = 1337
  const rnd = () => {
    // tiny LCG so the field is stable across renders without a dep
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
  for (let i = 0; i < count; i++) {
    const sz = rnd() * 2.6 + 1
    out.push({
      left: `${rnd() * 100}%`,
      top: `${rnd() * 64}%`,
      size: `${sz}px`,
      opacity: rnd() * 0.6 + 0.4,
    })
  }
  return out
}
