/**
 * AreaModel — Mara's Tile Floor: 2-digit × 2-digit via the AREA MODEL + PARTIAL
 * PRODUCTS (CONTRACTS.md §"Manipulatives", spec §7.2, build order Wk2).
 *
 * This is the concrete→abstract BRIDGE that comes BEFORE the standard algorithm.
 * The factors a × b (e.g. 23 × 14) are the two sides of a floor Alana is tiling
 * for Mara. A decade gridline splits each side into tens + ones, carving the
 * floor into FOUR partial-product sub-rooms:
 *
 *        |   10    |  4
 *    ----+---------+------
 *     20 | 20×10   | 20×4
 *    ----+---------+------
 *      3 |  3×10   |  3×4
 *
 * Alana fills in each sub-room's area (type or tap — `useDigitKeys`; each room is
 * an entry cell). The running sum folds up live (200 + 80 + 30 + 12), and once all
 * four rooms tile correctly she enters/sees the TOTAL — the floor fits.
 *
 * Two representations side-by-side: the tiled floor (LEFT) + a live partial-product
 * ledger that folds to the product (RIGHT), mirroring EquationPane's "Story Ledger".
 *
 * Wrong sub-room → that tile visibly doesn't fit (warm, debuggable redo) — never a
 * red-X. Target match → onComplete({value: a*b}) + a warm "the floor fits!" glow.
 *
 * Ceilings: 2×2 (and ≤ 99×99). A 1-digit factor (easy band, b = 3..9) decomposes
 * to tens = 0, so its column collapses to a single sub-room — still truthful.
 */

import { useMemo, useState } from 'react'
import type { ManipProps } from '@/manipulatives/types'
import { useDigitKeys } from '@/manipulatives/useDigitKeys'
import { commas } from '@/engine/numberWords'

/** Split a factor into its tens-value and ones-value, e.g. 23 → {tens:20, ones:3}. */
function decade(n: number): { tens: number; ones: number } {
  const v = Math.abs(Math.floor(n))
  return { tens: Math.floor(v / 10) * 10, ones: v % 10 }
}

/** One partial-product sub-room: its two side-pieces and the area she must find. */
interface Room {
  /** The vertical side-piece (a-part). */
  side: number
  /** The horizontal side-piece (b-part). */
  top: number
  /** The true tile-count for this room (side × top). */
  area: number
  /** This room is real (a side-piece is nonzero) — degenerate rooms are skipped. */
  live: boolean
}

export function AreaModel({ spec, onAttempt, onComplete }: ManipProps) {
  // Factors. Clamp to the 2×2 ceiling so the floor never overflows its grid.
  const a = Math.min(99, Math.abs(Math.floor(spec.a ?? 0)))
  const b = Math.min(99, Math.abs(Math.floor(spec.b ?? 0)))
  const target = a * b

  const aParts = decade(a) // top-to-bottom: tens row, ones row
  const bParts = decade(b) // left-to-right: tens column, ones column

  // The four sub-rooms in reading order (row-major): the floor's tiling.
  const rooms = useMemo<Room[]>(() => {
    const aSides = [aParts.tens, aParts.ones]
    const bSides = [bParts.tens, bParts.ones]
    const out: Room[] = []
    for (const side of aSides) {
      for (const top of bSides) {
        out.push({ side, top, area: side * top, live: side !== 0 && top !== 0 })
      }
    }
    return out
  }, [aParts.tens, aParts.ones, bParts.tens, bParts.ones])

  // The rooms she actually fills (degenerate 0-side rooms tile themselves).
  const liveRooms = useMemo(() => rooms.filter((r) => r.live), [rooms])

  // Her entered area per room index (null = not yet filled).
  const [filled, setFilled] = useState<(number | null)[]>(() => rooms.map(() => null))
  // Which sub-room is the active entry cell — first live room to start.
  const firstLive = rooms.findIndex((r) => r.live)
  const [activeRoom, setActiveRoom] = useState<number>(firstLive < 0 ? 0 : firstLive)

  const [solved, setSolved] = useState(false)
  const [attemptNo, setAttemptNo] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  // A room is "fitting" once its entered tile-count matches its true area.
  function roomFits(i: number): boolean {
    return filled[i] != null && filled[i] === rooms[i].area
  }
  // A room is "off" once she's entered something that doesn't match (warm, not red).
  function roomOff(i: number): boolean {
    return filled[i] != null && filled[i] !== rooms[i].area
  }

  const allRoomsFit = useMemo(
    () => liveRooms.length > 0 && rooms.every((r, i) => (r.live ? roomFits(i) : true)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filled, rooms, liveRooms.length],
  )

  // Running sum of the rooms she's gotten to fit (the partial products folding up).
  const runningSum = rooms.reduce((s, _r, i) => (roomFits(i) ? s + (filled[i] as number) : s), 0)

  // The live ledger value: once every room fits, the floor reads the full product.
  const ledgerValue = allRoomsFit ? target : runningSum

  // ── entry: type or tap a digit into the active sub-room ───────────────────
  // We accumulate digits so she can type a multi-digit area (e.g. "200").
  function pushDigit(d: number) {
    if (solved) return
    setFilled((prev) => {
      const next = [...prev]
      const cur = next[activeRoom]
      const grown = cur == null ? d : Number(`${cur}${d}`)
      // Keep entries sane for the 2×2 ceiling (max room area 90×90 = 8100).
      next[activeRoom] = grown > 99999 ? d : grown
      return next
    })
    setFeedback(null)
  }
  function backspaceRoom() {
    if (solved) return
    setFilled((prev) => {
      const next = [...prev]
      const cur = next[activeRoom]
      if (cur == null) return next
      const s = String(cur)
      next[activeRoom] = s.length <= 1 ? null : Number(s.slice(0, -1))
      return next
    })
    setFeedback(null)
  }
  // Move the active cell to the previous / next LIVE room (← / →).
  function step(dir: -1 | 1) {
    if (solved) return
    const order = rooms.map((_r, i) => i).filter((i) => rooms[i].live)
    if (order.length === 0) return
    const at = order.indexOf(activeRoom)
    const nextAt = Math.min(order.length - 1, Math.max(0, at + dir))
    setActiveRoom(order[nextAt])
  }

  function selectRoom(i: number) {
    if (solved || !rooms[i].live) return
    setActiveRoom(i)
    setFeedback(null)
  }

  function checkFloor() {
    const value = runningSum
    const correct = allRoomsFit && value === target
    setAttemptNo((no) => no + 1)

    // Log EVERY attempt — the response is the partial-product sum she's tiled.
    onAttempt({
      correct,
      response: liveRooms.length
        ? `${rooms.filter((r) => r.live).map((r) => `${r.side || ''}${r.side && r.top ? '×' : ''}${r.top || ''}`).join(' + ')} = ${commas(value)}`
        : String(value),
      usedManip: true,
    })

    if (correct) {
      setSolved(true)
      setFeedback({
        ok: true,
        text: `The floor fits! Every tile lies flat — ${commas(a)} × ${commas(b)} = ${commas(target)}. Mara runs a hand across it and a lantern warms the new room. 🪔`,
      })
      onComplete({ value: target })
    } else {
      // Find the rooms that don't yet fit and name the consequence — never a red-X.
      const offRooms = rooms.filter((r, i) => r.live && roomOff(i))
      const emptyRooms = rooms.filter((r, i) => r.live && filled[i] == null)
      let text: string
      if (emptyRooms.length > 0) {
        const r = emptyRooms[0]
        text = `One corner of the floor is still bare — the ${commas(r.side)} × ${commas(r.top)} room has no tiles yet. Tap that room and count its tiles (${commas(r.side)} rows of ${commas(r.top)}). Nothing breaks.`
      } else if (offRooms.length > 0) {
        const r = offRooms[0]
        const i = rooms.indexOf(r)
        const tooMany = (filled[i] as number) > r.area
        text = `The ${commas(r.side)} × ${commas(r.top)} tiles ${tooMany ? 'buckle and curl up the wall — there are too many' : "leave a bare gap — there aren't quite enough"}. How many tiles is ${commas(r.side)} rows of ${commas(r.top)}? Re-tile just that room and try again.`
      } else {
        text = `The floor is almost there — line up the partial products and add them once more. Nothing breaks; try again.`
      }
      setFeedback({ ok: false, text })
    }
  }

  // Physical keyboard: type a sub-room's area, Backspace to undo, Enter to lay the
  // floor, ←/→ to move between sub-rooms (← = toward the tens corner).
  useDigitKeys({
    enabled: !solved,
    onDigit: pushDigit,
    onBackspace: backspaceRoom,
    onEnter: checkFloor,
    onLeft: () => step(-1),
    onRight: () => step(1),
  })

  // Grid sizing: each cell's footprint scales with its side-piece so the picture
  // is honest (the 20×10 room really is bigger than the 3×4 room).
  const colTens = bParts.tens || 0
  const colOnes = bParts.ones || 0
  const rowTens = aParts.tens || 0
  const rowOnes = aParts.ones || 0
  // Cell sizing: keep a HINT of proportion (tens bigger than ones) but with solid
  // MINIMUMS so every room comfortably holds its label + the typed number. The old
  // purely-proportional sizing made the ones-cells too small and the text overlapped.
  const colCells: string[] = []
  if (colTens !== 0) colCells.push(`minmax(108px, ${Math.max(1, colTens / 10)}fr)`)
  if (colOnes !== 0) colCells.push('minmax(90px, 1.1fr)')
  const colTemplate = colCells.join(' ') || 'minmax(108px, 1fr)'

  const rowCells: string[] = []
  if (rowTens !== 0) rowCells.push(`${Math.max(88, Math.min(150, rowTens * 1.5))}px`)
  if (rowOnes !== 0) rowCells.push('72px')
  const rowTemplate = rowCells.join(' ')

  // The room she's currently filling (for the "now tiling X × Y" prompt).
  const activeRoomDef = rooms[activeRoom]?.live ? rooms[activeRoom] : undefined

  // Which rooms to actually render (skip the degenerate 0-side ones for 4×1 floors).
  const renderRooms = rooms.map((r, i) => ({ r, i })).filter(({ r }) => r.live)

  // Palette per room corner — a paper-collage of four tints.
  const roomTint = ['bg-glow/25', 'bg-leaf/15', 'bg-plum/15', 'bg-berry/15']

  return (
    <div className="animate-fade">
      <div className="mb-3 rounded-xl border-2 border-dashed border-kraftd bg-glowsoft/30 px-4 py-3 text-lg text-ink">
        🧱 {spec.prompt}
        <span className="ml-2 text-sm text-inksoft">
          Tile Mara’s floor: ({commas(rowTens)} + {commas(rowOnes)}) × ({commas(colTens)} + {commas(colOnes)})
        </span>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {/* LEFT — the floor she's tiling (the making panel). */}
        <div>
          <div className="mb-1 text-center font-hand text-sm uppercase tracking-wide text-inksoft">
            Tile the floor
          </div>

          {/* Column (b) labels along the top: tens + ones. */}
          <div className="mx-auto w-fit">
            <div className="ml-[64px] grid gap-1.5" style={{ gridTemplateColumns: colTemplate }}>
              {colTens !== 0 && (
                <div className="text-center font-hand text-xl text-ink">{commas(colTens)}</div>
              )}
              {colOnes !== 0 && (
                <div className="text-center font-hand text-xl text-ink">{commas(colOnes)}</div>
              )}
            </div>

            <div className="flex">
              {/* Row (a) labels along the left: tens + ones. */}
              <div
                className="mr-2 grid w-[56px] gap-1.5 pt-0"
                style={{ gridTemplateRows: rowTemplate }}
              >
                {rowTens !== 0 && (
                  <div className="flex items-center justify-end font-hand text-xl text-ink">
                    {commas(rowTens)}
                  </div>
                )}
                {rowOnes !== 0 && (
                  <div className="flex items-center justify-end font-hand text-xl text-ink">
                    {commas(rowOnes)}
                  </div>
                )}
              </div>

              {/* The four sub-rooms, laid out as a grid that mirrors the decade split. */}
              <div
                className="grid gap-1.5 rounded-lg border-[3px] border-kraftd bg-paper2 p-1.5"
                style={{ gridTemplateColumns: colTemplate, gridTemplateRows: rowTemplate }}
              >
                {rooms.map((r, i) => {
                  if (!r.live) return null
                  const isActive = activeRoom === i && !solved
                  const fits = roomFits(i)
                  const off = roomOff(i)
                  const entry = filled[i]
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => selectRoom(i)}
                      disabled={solved}
                      aria-label={`The ${commas(r.side)} by ${commas(r.top)} room`}
                      className={[
                        'glued relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-md border-2 px-2 py-1.5 text-center transition',
                        isActive && !solved ? 'bg-glow/45' : roomTint[i] ?? 'bg-glow/20',
                        solved || fits
                          ? 'border-good'
                          : off
                            ? 'border-dashed border-berry'
                            : isActive
                              ? 'border-berry ring-4 ring-berry/40'
                              : 'border-kraftd',
                        solved ? 'cursor-default' : 'cursor-pointer',
                        off ? 'translate-y-[-2px] rotate-[-1deg]' : '',
                      ].join(' ')}
                    >
                      <span className="whitespace-nowrap font-hand text-[11px] leading-none text-inksoft">
                        {commas(r.side)} × {commas(r.top)}
                      </span>
                      <span
                        className={[
                          'font-hand text-2xl leading-none',
                          entry == null ? (isActive ? 'text-berry' : 'text-kraftd') : fits ? 'text-good' : 'text-ink',
                        ].join(' ')}
                      >
                        {entry == null ? (isActive ? '▮' : '·') : commas(entry)}
                      </span>
                      {isActive && !solved && entry == null && (
                        <span className="whitespace-nowrap text-[10px] italic text-berry">type here</span>
                      )}
                      {fits && <span className="absolute right-1 top-1 text-xs">✓</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* What am I filling right now? Makes "click a room, then type" obvious. */}
          {!solved && activeRoomDef && (
            <p className="mt-3 text-center font-serif text-ink">
              Now tiling{' '}
              <b className="rounded bg-glow/50 px-1.5 py-0.5">
                {commas(activeRoomDef.side)} × {commas(activeRoomDef.top)}
              </b>{' '}
              — how many tiles? <span className="text-inksoft">(type a number, or tap below)</span>
            </p>
          )}

          {/* Digit pad. */}
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => pushDigit(d)}
                disabled={solved}
                className="glued h-[46px] w-[46px] rounded-xl border-2 border-kraftd bg-kraft/40 font-hand text-xl text-ink transition active:translate-y-[2px] disabled:opacity-50"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={backspaceRoom}
              disabled={solved}
              aria-label="Undo last digit"
              className="glued h-[46px] w-[46px] rounded-xl border-2 border-kraftd bg-paper2 font-hand text-xl text-inksoft transition active:translate-y-[2px] disabled:opacity-50"
            >
              ⌫
            </button>
          </div>

          <p className="mt-2 text-center text-sm text-inksoft">
            Tap a room (or use ← →) to choose it, then type how many tiles fit:{' '}
            <b className="text-ink">rows × columns</b>.
          </p>
        </div>

        {/* RIGHT — the live partial-product ledger that folds to the product. */}
        <div className="paper-texture glued rounded-2xl border-2 border-kraftd/40 bg-paper px-5 py-4 font-serif">
          <div className="mb-3 font-hand text-sm uppercase tracking-wide text-inksoft">
            📜 Story Ledger
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">The floor</div>
            <div className="font-hand text-3xl leading-tight text-ink">
              {commas(a)} <span className="text-inksoft">×</span> {commas(b)}
            </div>
          </div>

          <div className="mb-4">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">Partial products</div>
            <div className="space-y-1 text-lg text-ink">
              {renderRooms.map(({ r, i }) => {
                const entry = filled[i]
                const fits = roomFits(i)
                const off = roomOff(i)
                return (
                  <div key={i} className="flex items-center gap-2">
                    <span className="font-hand text-inksoft">
                      {commas(r.side)} × {commas(r.top)}
                    </span>
                    <span className="text-inksoft">=</span>
                    <span
                      className={[
                        'font-hand',
                        entry == null ? 'text-kraftd' : fits ? 'text-good' : 'text-berry',
                      ].join(' ')}
                    >
                      {entry == null ? '—' : commas(entry)}
                    </span>
                    {off && <span className="text-xs italic text-berry">doesn’t fit yet</span>}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="border-t-2 border-kraftd/40 pt-3">
            <div className="text-[11px] uppercase tracking-wide text-inksoft">
              {allRoomsFit ? 'Folds to the product' : 'Sum so far'}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-hand text-4xl leading-tight text-ink">{commas(ledgerValue)}</span>
              {!allRoomsFit && (
                <span className="text-sm italic text-inksoft">
                  ({renderRooms.filter(({ i }) => roomFits(i)).length}/{liveRooms.length} rooms tiled)
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 text-center">
        {!solved && (
          <button
            type="button"
            onClick={checkFloor}
            className="glued rounded-full bg-good px-6 py-3 font-hand text-lg text-paper transition active:translate-y-[3px]"
          >
            🧱 Lay the floor
          </button>
        )}

        {feedback && (
          <div className="mt-4">
            {feedback.ok && (
              <div className="lantern-glow animate-pop mb-3 inline-block rounded-md bg-[#7d5a3a] px-4 py-2 font-hand text-2xl text-glowsoft">
                {commas(a)} × {commas(b)} = {commas(target)}
              </div>
            )}
            <p
              className={[
                'mx-auto max-w-xl text-lg leading-relaxed',
                feedback.ok ? 'text-good' : 'text-ink',
              ].join(' ')}
            >
              {feedback.text}
            </p>
            {!feedback.ok && attemptNo > 1 && (
              <p className="mt-1 text-sm italic text-inksoft">
                Smart strategy — break the floor into rooms and tile one at a time. Mistakes help our
                brains grow. 🌱
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
