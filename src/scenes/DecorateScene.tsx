import { useEffect, useRef, useState } from 'react'
import { useScene } from '@/state/sceneStore'
import { useWorld } from '@/state/worldStore'
import { useWisp } from '@/state/wispStore'
import { track } from '@/storage/eventLog'
import { HillScene, Cottage } from './HillScene'

/**
 * DecorateScene — the SACRED free zone (spec §2/§7): zero math, never graded.
 *
 * Alana clicks anywhere on her hill to set down the cottage she just built, and
 * picks a door color. Whatever she makes is celebrated, never judged. Placing it
 * records a (non-graded) `placement` event and writes the cottage into her world
 * via useWorld.placeCottage, then Continue carries her to a small cozy reward.
 */

const DOOR_COLORS: { hex: string; name: string }[] = [
  { hex: '#b9543f', name: 'berry red' },
  { hex: '#7a9bb5', name: 'sky blue' },
  { hex: '#5f9e5a', name: 'leaf green' },
  { hex: '#7e5a86', name: 'plum' },
  { hex: '#e0a93f', name: 'marigold' },
]

export function DecorateScene() {
  const go = useScene((s) => s.go)
  const params = useScene((s) => s.params)
  const sessionId = useScene((s) => s.sessionId)
  const placeCottage = useWorld((s) => s.placeCottage)
  const say = useWisp((s) => s.say)

  const cottageNumber: number = params?.cottageNumber ?? 407

  const hillRef = useRef<HTMLDivElement>(null)
  // A local preview spot before she commits it to her world.
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null)
  const [doorColor, setDoorColor] = useState(DOOR_COLORS[0].hex)
  const [placed, setPlaced] = useState(false)

  useEffect(() => {
    say(
      "This part is all yours — no math, no right answer. Make it beautiful. 🎨",
      'celebrate',
    )
  }, [say])

  function handleHillClick(e: React.MouseEvent<HTMLDivElement>) {
    const host = hillRef.current
    if (!host) return
    const r = host.getBoundingClientRect()
    setSpot({ x: e.clientX - r.left, y: e.clientY - r.top })
  }

  function handleContinue() {
    if (spot && !placed) {
      // Commit her cottage to the world (persisted, never graded).
      const x = clampX(spot.x - 23)
      const y = clampY(spot.y - 30)
      placeCottage({
        cottageId: `c-${Date.now()}`,
        x,
        y,
        doorColor,
        number: cottageNumber,
      })
      track({
        sessionId,
        scene: 'decorate',
        weekId: 'week1',
        kind: 'placement',
        attemptNo: 1,
        hintUsed: false,
        usedManip: false,
        response: `${cottageNumber}@${Math.round(x)},${Math.round(y)}:${doorColor}`,
      })
      setPlaced(true)
    }
    go('reward', {
      line: 'You set your cottage on the hill and gave it a door all your own. Lanternhaven is a little more yours.',
      next: 'map',
    })
  }

  return (
    <div>
      <h2 className="font-hand text-3xl text-[#3a2e1f]">
        Your Hill — decorate freely
      </h2>
      <p className="font-serif text-inksoft mb-2">
        The free zone: <b>zero math, never graded.</b> Click the hill to place
        your cottage, then pick a door color.
      </p>

      <HillScene
        className="cursor-crosshair"
        style={{ cursor: 'crosshair' }}
      >
        {/* invisible click-catcher sized to the hill */}
        <div
          ref={hillRef}
          className="absolute inset-0"
          onClick={handleHillClick}
        />
        {spot && (
          <Cottage
            lit
            doorColor={doorColor}
            label={cottageNumber}
            style={{
              left: clampX(spot.x - 23),
              top: clampY(spot.y - 30),
            }}
          />
        )}
      </HillScene>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="font-serif text-inksoft">Door color:</span>
        {DOOR_COLORS.map((c) => (
          <button
            key={c.hex}
            title={c.name}
            onClick={() => setDoorColor(c.hex)}
            className="h-8 w-8 cursor-pointer rounded-full border-2 border-white"
            style={{
              background: c.hex,
              boxShadow:
                doorColor === c.hex
                  ? `0 0 0 3px ${c.hex}`
                  : `0 0 0 2px ${c.hex}`,
            }}
          />
        ))}
      </div>

      {!spot && (
        <p className="font-serif mt-3 text-sm text-inksoft">
          Tap anywhere on the hill to set your cottage down.
        </p>
      )}

      <div className="mt-5 text-center">
        <button
          onClick={handleContinue}
          className="font-serif cursor-pointer rounded-3xl border-none bg-good px-7 py-3 text-lg text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#2c6a44]"
        >
          {spot ? 'Continue →' : 'Continue (place later) →'}
        </button>
      </div>
    </div>
  )
}

/** Keep the placed cottage inside the hill panel bounds. */
function clampX(x: number): number {
  return Math.max(20, Math.min(x, 820))
}
function clampY(y: number): number {
  return Math.max(30, Math.min(y, 150))
}
