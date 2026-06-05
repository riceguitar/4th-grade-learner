import { useEffect, useState } from 'react'

/**
 * Gorilla — the Week-3 reward. A silly gorilla who ambles to random spots along
 * the ground every few seconds (he "runs" there via a CSS transition on `left`),
 * facing the way he's headed and bobbing as he waits. Decorative only
 * (pointer-events: none). Client-only motion, so it's safe to server-render.
 */
export function Gorilla() {
  const [x, setX] = useState(24)
  const [facing, setFacing] = useState(1)

  useEffect(() => {
    let alive = true
    let timer: ReturnType<typeof setTimeout>
    const wander = () => {
      if (!alive) return
      const next = 8 + Math.random() * 80
      setX((prev) => {
        setFacing(next >= prev ? 1 : -1)
        return next
      })
      timer = setTimeout(wander, 2600 + Math.random() * 2400)
    }
    timer = setTimeout(wander, 1400)
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [])

  return (
    <div
      className="pointer-events-none absolute z-[8]"
      style={{ bottom: '5%', left: `${x}%`, transform: `translateX(-50%) scaleX(${facing})`, transition: 'left 1.5s ease-in-out' }}
      aria-hidden
    >
      <svg className="lh-bob" width="46" height="46" viewBox="0 0 46 46">
        {/* arms */}
        <ellipse cx="9" cy="30" rx="6" ry="9" fill="#5a5560" stroke="#2e2b33" strokeWidth="1.5" />
        <ellipse cx="37" cy="30" rx="6" ry="9" fill="#5a5560" stroke="#2e2b33" strokeWidth="1.5" />
        {/* body */}
        <ellipse cx="23" cy="32" rx="13" ry="12" fill="#6b6570" stroke="#2e2b33" strokeWidth="1.5" />
        {/* belly */}
        <ellipse cx="23" cy="34" rx="7" ry="8" fill="#9a93a3" />
        {/* head */}
        <circle cx="23" cy="16" r="11" fill="#6b6570" stroke="#2e2b33" strokeWidth="1.5" />
        {/* ears */}
        <circle cx="12" cy="14" r="3.5" fill="#5a5560" stroke="#2e2b33" strokeWidth="1.2" />
        <circle cx="34" cy="14" r="3.5" fill="#5a5560" stroke="#2e2b33" strokeWidth="1.2" />
        {/* face */}
        <ellipse cx="23" cy="19" rx="7" ry="6" fill="#b8b0c0" />
        <circle cx="20" cy="15" r="1.6" fill="#2e2b33" />
        <circle cx="26" cy="15" r="1.6" fill="#2e2b33" />
        <ellipse cx="23" cy="20" rx="2.4" ry="1.6" fill="#5a5560" />
        <circle cx="22" cy="20" r="0.7" fill="#2e2b33" />
        <circle cx="24" cy="20" r="0.7" fill="#2e2b33" />
        <path d="M20 23 Q23 25 26 23" fill="none" stroke="#2e2b33" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  )
}
