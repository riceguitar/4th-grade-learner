/**
 * Airplane — the Week-2 reward. A friendly little plane that drifts across the
 * sky of the world scene on a slow loop (CSS `lh-fly`). Decorative only
 * (pointer-events: none) so it never blocks placing or dragging.
 */
export function Airplane() {
  return (
    <div className="lh-fly pointer-events-none absolute z-[5]" style={{ top: '13%' }} aria-hidden>
      <svg width="84" height="38" viewBox="0 0 84 38">
        {/* banner string + pennant */}
        <line x1="6" y1="20" x2="20" y2="20" stroke="#3a2e1f" strokeWidth="1.2" />
        <path d="M2 16 L8 20 L2 24 Z" fill="#f0b429" stroke="#3a2e1f" strokeWidth="1" />
        {/* fuselage */}
        <ellipse cx="48" cy="20" rx="26" ry="9" fill="#e8806b" stroke="#3a2e1f" strokeWidth="1.5" />
        {/* nose + propeller */}
        <circle cx="73" cy="20" r="3" fill="#caa06a" stroke="#3a2e1f" strokeWidth="1" />
        <rect x="72" y="9" width="3" height="22" rx="1.5" fill="#7d5a3a" />
        {/* tail fin */}
        <path d="M24 20 L14 9 L24 12 Z" fill="#d9603f" stroke="#3a2e1f" strokeWidth="1.2" />
        {/* wing */}
        <path d="M40 22 L34 32 L54 28 L52 22 Z" fill="#d9603f" stroke="#3a2e1f" strokeWidth="1.2" />
        {/* windows */}
        <circle cx="44" cy="18" r="3" fill="#cfe9ff" stroke="#3a2e1f" strokeWidth="1" />
        <circle cx="54" cy="18" r="3" fill="#cfe9ff" stroke="#3a2e1f" strokeWidth="1" />
      </svg>
    </div>
  )
}
