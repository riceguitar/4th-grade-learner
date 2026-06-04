import { useWisp, type WispMood } from '@/state/wispStore'

/**
 * Wisp — the one animated companion: a little folded-kraft-paper lantern-sprite
 * who lives on the number line and models good-reader / good-maker habits, then
 * fades (spec §0/§4/§6).
 *
 * Tone contract (hard): warm and curious, **never** corrective or disappointed.
 * Every mood here is gentle — a wrong answer routes to `encourage`, never to any
 * "wrong" face. Wisp cheers strategy and persistence, never ability.
 *
 * This is the MVP sprite (CSS/DOM) standing in for the eventual Rive animation.
 * It ports the prototype's `.lantern` + `.bubble` markup and the `bob` animation.
 *
 * Reads `useWisp`; the sprite itself stays on screen, only the bubble toggles.
 */
export function Wisp() {
  const { message, mood, visible, hide } = useWisp()

  // A warm glow tint per mood — celebrate burns a touch brighter; encourage and
  // the rest stay soft and steady. None of these are "bad" states.
  const glow = MOOD_GLOW[mood]

  return (
    <div
      className="pointer-events-none absolute bottom-[18px] left-[22px] z-10 flex items-end gap-2.5"
      aria-live="polite"
    >
      {/* The folded-paper lantern sprite */}
      <div
        className="animate-bob relative h-[52px] w-[40px] shrink-0"
        role="img"
        aria-label="Wisp, your lantern companion"
      >
        {/* cap */}
        <div className="absolute left-[11px] top-0 h-2 w-[18px] rounded-[3px] bg-[#9a6a1f]" />
        {/* glowing paper body */}
        <div
          className="absolute bottom-1.5 left-1 h-[38px] w-8 rounded-[8px_8px_10px_10px] border-2 border-[#e3a93f] bg-glow"
          style={{ boxShadow: glow }}
        />
        {/* little face — eyes + a soft smile, always */}
        <div className="absolute left-[13px] top-5 h-1 w-1 rounded-full bg-[#5a3d12]" />
        <div className="absolute left-[23px] top-5 h-1 w-1 rounded-full bg-[#5a3d12]" />
        <div className="absolute left-4 top-7 h-1 w-2 rounded-b-[6px] border-b-2 border-[#5a3d12]" />
      </div>

      {/* Speech bubble — only when Wisp has something warm to say. Fixed width
          (so it reads as sentences, never a one-word column), tap to tuck away,
          and it auto-dismisses via the store so it never lingers. */}
      {visible && message && (
        <button
          type="button"
          onClick={hide}
          aria-label="Tuck away Wisp's note"
          className="animate-fade pointer-events-auto w-[240px] cursor-pointer select-none rounded-[14px] border-2 border-[#e6cf9c] bg-white px-3.5 py-2.5 text-left font-sans text-[14.5px] leading-snug text-inksoft glued [overflow-wrap:normal]"
        >
          <span className="block">{message}</span>
          <span className="mt-1 block text-[11px] italic text-[#b9a988]">tap to tuck away</span>
        </button>
      )}
    </div>
  )
}

/** Per-mood glow — all warm, none alarming. */
const MOOD_GLOW: Record<WispMood, string> = {
  idle: '0 0 22px 7px rgba(255,214,110,.55)',
  curious: '0 0 22px 7px rgba(255,214,110,.6)',
  celebrate: '0 0 30px 11px rgba(255,214,110,.8)',
  encourage: '0 0 24px 8px rgba(255,214,110,.62)',
  think: '0 0 20px 6px rgba(255,214,110,.5)',
}
