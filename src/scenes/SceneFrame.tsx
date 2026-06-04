import React, { useMemo } from 'react'
import { Wisp } from '@/companion/Wisp'
import { NavBar } from '@/scenes/NavBar'
import { MathKeypad } from '@/manipulatives/MathKeypad'

/**
 * SceneFrame — the persistent shell every scene lives inside.
 *
 * Edge-to-edge: a full-window night sky (deep blue radial + a soft starfield)
 * owns the whole browser window. The scene's content rides in a large floating
 * paper panel that fills the window within a visible starry margin, scrolling
 * internally so the sky frame never moves. Wisp floats in the corner as an
 * overlay so the companion never unmounts as scenes change.
 */
export function SceneFrame({ children }: { children: React.ReactNode }) {
  // A fixed, deterministic scatter of stars so the sky doesn't twinkle-jump on
  // every re-render (it would feel jittery, not cozy). More of them now that the
  // sky fills the whole window.
  const stars = useMemo(() => makeStars(90), [])

  return (
    <div
      className="relative flex h-screen w-full flex-col overflow-hidden p-3 sm:p-5 lg:p-8"
      style={{
        background:
          'radial-gradient(1500px 900px at 50% -12%, #2c3566, #14162c 82%), #1b1f3a',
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

      {/* the floating paper stage — fills the window within the starry margin */}
      <div className="paper-texture glued-lg relative z-10 flex min-h-0 w-full flex-1 animate-fade flex-col overflow-hidden rounded-3xl border border-[#e7d8b6]">
        <div className="shrink-0 px-5 pt-4 sm:px-8 sm:pt-5">
          <NavBar />
        </div>
        {/* the scene scrolls inside the panel; the sky frame stays put */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-7 sm:px-8 sm:pb-9">
          {children}
        </div>
      </div>

      {/* on-screen number pad — touch devices only, during digit entry */}
      <MathKeypad />

      {/* Wisp floats in the night-sky margin, lower-left, outside the stage so the
          sprite and its bubble never sit on top of the buttons or the work area. */}
      <div className="pointer-events-none absolute bottom-4 left-4 z-30">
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
      top: `${rnd() * 92}%`,
      size: `${sz}px`,
      opacity: rnd() * 0.6 + 0.4,
    })
  }
  return out
}
