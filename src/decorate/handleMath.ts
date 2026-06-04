/**
 * Pure geometry for the on-piece edit handles. A selected dollhouse piece shows
 * a rotate handle (above) and a resize handle (corner); dragging either one maps
 * the pointer's screen position back into the piece's `rot` (degrees) and `scale`
 * (multiplier). Kept pure + framework-free so the math is unit-testable without a
 * DOM. (cx,cy) is the piece's centre on screen; (px,py) is the pointer.
 */

export const MIN_SCALE = 0.4
export const MAX_SCALE = 3

/**
 * Rotation from the pointer angle around the piece centre. The rotate handle
 * sits directly ABOVE the piece, so when the pointer is straight up we want 0°;
 * hence the +90 offset on atan2 (which measures from the +x axis). Result is a
 * whole-degree value normalised to [0,360).
 */
export function rotFromPointer(cx: number, cy: number, px: number, py: number): number {
  const angle = (Math.atan2(py - cy, px - cx) * 180) / Math.PI + 90
  return ((Math.round(angle) % 360) + 360) % 360
}

/**
 * Scale from how far the pointer is from the piece centre, relative to where the
 * corner handle started. Pull outward → bigger, push inward → smaller. Clamped to
 * [MIN_SCALE, MAX_SCALE] and snapped to the nearest 0.05 so it can't jitter.
 */
export function scaleFromPointer(
  cx: number,
  cy: number,
  px: number,
  py: number,
  startDist: number,
  baseScale: number,
): number {
  const d = Math.hypot(px - cx, py - cy)
  const raw = baseScale * (d / (startDist || 1))
  const snapped = Math.round(raw * 20) / 20
  return Math.max(MIN_SCALE, Math.min(MAX_SCALE, snapped))
}
