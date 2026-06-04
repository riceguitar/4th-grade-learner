import React from 'react'

/**
 * HillScene — the reusable starlit-hill art panel (ported from the prototype's
 * `hillSceneHTML`). A night-sky gradient with a moon, two rolling hills, a couple
 * of glowing kraft-paper cottages, and the village lantern-tower at its heart.
 *
 * This is pure atmosphere (no interaction); the interactive village lives in
 * VillageMapScene and the free decorate zone in DecorateScene. Children passed
 * in are layered on top (e.g. the map's placed cottages).
 */
export function HillScene({
  children,
  className = '',
  style,
}: {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      className={`relative my-2 h-[230px] overflow-hidden rounded-xl ${className}`}
      style={{
        background:
          'linear-gradient(#222a52 0%, #3c4a86 58%, #6b6fa6 100%)',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,.25)',
        ...style,
      }}
    >
      {/* moon */}
      <div
        className="absolute top-[18px] right-10 h-[50px] w-[50px] rounded-full bg-glow"
        style={{ boxShadow: '0 0 30px 10px rgba(255,214,110,.45)' }}
      />
      {/* hills */}
      <div
        className="absolute rounded-[50%] bg-leaf"
        style={{ bottom: -60, left: -40, width: 300, height: 150, boxShadow: '1.5px 2px 0 rgba(0,0,0,.18)' }}
      />
      <div
        className="absolute rounded-[50%] bg-leafd"
        style={{ bottom: -70, right: -50, width: 340, height: 160, boxShadow: '1.5px 2px 0 rgba(0,0,0,.18)' }}
      />

      {/* a warmly lit cottage */}
      <Cottage style={{ bottom: 64, left: 120 }} roofColor="#b9543f" lit />
      {/* a quieter, unlit cottage */}
      <Cottage style={{ bottom: 58, right: 150 }} roofColor="#7a9bb5" />

      {/* the lantern-tower at the village heart */}
      <div
        className="absolute bg-kraftd"
        style={{ bottom: 70, left: '50%', transform: 'translateX(-50%)', width: 22, height: 60, boxShadow: '1.5px 2px 0 rgba(0,0,0,.2)' }}
      />
      <div
        className="absolute rounded bg-glow"
        style={{ bottom: 128, left: '50%', transform: 'translateX(-50%)', width: 30, height: 22, boxShadow: '0 0 20px 7px rgba(255,214,110,.6)' }}
      />

      {children}
    </div>
  )
}

/**
 * A single kraft-paper cottage with a roof, door, and (when lit) a glowing
 * window. Used both as scenery here and as a placed home on the map / hill.
 */
export function Cottage({
  style,
  roofColor = '#b9543f',
  doorColor = '#7d5a3a',
  lit = false,
  label,
}: {
  style?: React.CSSProperties
  roofColor?: string
  doorColor?: string
  lit?: boolean
  label?: string | number
}) {
  return (
    <div
      className="absolute h-[38px] w-[46px] rounded-[3px] bg-kraft"
      style={{ boxShadow: '1.5px 2px 0 rgba(0,0,0,.22)', ...style }}
    >
      {/* roof */}
      <div
        className="absolute"
        style={{
          top: -18,
          left: -4,
          width: 0,
          height: 0,
          borderLeft: '27px solid transparent',
          borderRight: '27px solid transparent',
          borderBottom: `20px solid ${roofColor}`,
        }}
      />
      {/* door (with optional painted number) */}
      <div
        className="absolute flex items-start justify-center rounded-t-[2px] text-[7px] text-[#ffe]"
        style={{ bottom: 0, left: 16, width: 14, height: 20, paddingTop: 1, background: doorColor }}
      >
        {label}
      </div>
      {/* lit window */}
      {lit && (
        <div
          className="absolute bg-glow"
          style={{ top: 8, right: 6, width: 10, height: 9, boxShadow: '0 0 12px 4px rgba(255,214,110,.7)' }}
        />
      )}
    </div>
  )
}
