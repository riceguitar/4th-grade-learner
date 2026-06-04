import { useState } from 'react'
import { setPlayer } from '@/sync/identity'
import { syncBootstrap } from '@/sync/sync'

/**
 * PlayerGate — the warm "Who's playing?" front door. A nickname + age (no
 * passwords) identifies the player so their village follows them across browsers
 * and devices. On submit we set the identity, pull any saved village from the
 * server, then hand control back to the app.
 */
export function PlayerGate({ onReady }: { onReady: () => void }) {
  const [nickname, setNickname] = useState('')
  const [age, setAge] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)

  const valid = nickname.trim().length >= 1 && age !== null

  async function start() {
    if (!valid || busy) return
    setBusy(true)
    setPlayer(nickname, age as number)
    await syncBootstrap() // pull this player's saved village, if any
    onReady()
  }

  return (
    <div
      className="flex h-screen w-full items-center justify-center overflow-y-auto p-6"
      style={{ background: 'radial-gradient(1200px 700px at 50% -10%, #2c3566, #14162c 80%), #1b1f3a' }}
    >
      <div className="paper-texture glued-lg w-full max-w-[520px] rounded-2xl border border-[#e7d8b6] px-8 py-10 text-center">
        <div className="mb-2 text-5xl">🏡✨</div>
        <h1 className="mb-1 font-hand text-5xl text-[#2d2417]">Lanternhaven</h1>
        <p className="mb-6 font-serif text-inksoft">
          Who's playing? This is how your village finds you next time — on any computer.
        </p>

        <label className="mb-1 block text-left font-serif text-ink">Your name (or a nickname)</label>
        <input
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && start()}
          maxLength={40}
          placeholder="Alana"
          autoFocus
          className="mb-5 w-full rounded-xl border-2 border-kraftd bg-white px-4 py-3 font-serif text-lg text-ink outline-none focus:border-berry"
        />

        <label className="mb-1 block text-left font-serif text-ink">How old are you?</label>
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {[7, 8, 9, 10, 11, 12].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAge(a)}
              className={[
                'h-12 w-12 rounded-xl border-2 font-hand text-xl transition',
                age === a ? 'border-berry bg-glow/50 text-ink' : 'border-kraftd bg-paper text-ink hover:bg-glow/20',
              ].join(' ')}
            >
              {a}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={start}
          disabled={!valid || busy}
          className="cursor-pointer rounded-3xl border-none bg-good px-8 py-3 font-serif text-lg text-white shadow-[0_4px_0_#2c6a44] transition-transform active:translate-y-0.5 disabled:cursor-default disabled:opacity-50"
        >
          {busy ? 'Finding your village…' : 'Start playing ✨'}
        </button>

        <p className="mt-4 font-serif text-xs text-inksoft">
          No password needed. Your nickname and age just help us remember your village.
        </p>
      </div>
    </div>
  )
}
