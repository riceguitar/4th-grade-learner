import { useDigitInput } from '@/manipulatives/digitInput'
import { useCoarsePointer } from '@/manipulatives/useCoarsePointer'

/**
 * MathKeypad — the on-screen number pad that makes the math usable on a phone or
 * tablet. It appears only on touch devices, and only while a digit manipulative
 * is asking for input (it reads the active handlers published by useDigitKeys).
 * Taps run through the exact same callbacks as the physical keyboard, so the
 * manipulatives need no changes. Anchored to the bottom of the window for thumb
 * reach, above the safe-area inset.
 */
export function MathKeypad() {
  const h = useDigitInput((s) => s.handlers)
  const coarse = useCoarsePointer()

  if (!coarse || !h || !h.enabled) return null

  const hasArrows = Boolean(h.onLeft || h.onRight)

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-2"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 8px)' }}
    >
      <div className="pointer-events-auto w-full max-w-[420px] rounded-t-3xl border-2 border-b-0 border-[#e0cda0] bg-[#fbf3e2]/95 p-2 shadow-[0_-8px_24px_rgba(0,0,0,.28)] backdrop-blur">
        {hasArrows && (
          <div className="mb-1.5 flex gap-1.5">
            <Key label="←" onPress={h.onLeft} grow ghost />
            <Key label="→" onPress={h.onRight} grow ghost />
          </div>
        )}
        <div className="grid grid-cols-3 gap-1.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
            <Key key={d} label={String(d)} onPress={() => h.onDigit(d)} />
          ))}
          <Key label="⌫" onPress={h.onBackspace} ghost />
          <Key label="0" onPress={() => h.onDigit(0)} />
          <Key label="✓" onPress={h.onEnter} accent />
        </div>
      </div>
    </div>
  )
}

function Key({
  label,
  onPress,
  ghost = false,
  accent = false,
  grow = false,
}: {
  label: string
  onPress?: () => void
  ghost?: boolean
  accent?: boolean
  grow?: boolean
}) {
  const disabled = !onPress
  const tone = accent
    ? 'bg-good text-white border-good'
    : ghost
      ? 'bg-paper2 text-inksoft border-kraftd/60'
      : 'bg-white text-ink border-kraftd'
  return (
    <button
      type="button"
      disabled={disabled}
      // pointerdown (not click) so a digit lands the instant her finger touches,
      // and never steals focus from the work area.
      onPointerDown={(e) => {
        e.preventDefault()
        onPress?.()
      }}
      className={[
        grow ? 'flex-1' : '',
        'select-none rounded-2xl border-2 font-hand text-2xl shadow-[0_2px_0_rgba(0,0,0,.12)] transition active:translate-y-[1px] disabled:opacity-30',
        'h-14 min-h-[3.25rem]',
        tone,
      ].join(' ')}
      style={{ touchAction: 'manipulation' }}
    >
      {label}
    </button>
  )
}
