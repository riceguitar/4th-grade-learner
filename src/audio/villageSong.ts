import { useEffect } from 'react'
import { getSettings } from '@/storage/store'

/**
 * The Lanternhaven song — the Week-4 reward. A short, cozy, ORIGINAL melody
 * synthesized with the Web Audio API (no audio file, nothing to license). It
 * loops gently on the village screen, stays quiet (low gain), and respects the
 * mute toggle live (it checks `muted` before every note, so muting silences it
 * within a beat and unmuting brings it back).
 *
 * Browsers block audio until a user gesture, so playback only really begins after
 * her first tap/keypress on the page — `useVillageSong` wires that up.
 */

type Win = typeof window & { webkitAudioContext?: typeof AudioContext }

let ctx: AudioContext | null = null
let master: GainNode | null = null
let timer: ReturnType<typeof setTimeout> | null = null
let step = 0
let running = false

// A calm C-major-pentatonic lilt (Hz), one entry per beat (0 = a rest).
const BEAT = 0.46 // seconds
const MELODY = [
  392.0, 440.0, 523.25, 440.0, 392.0, 0, 329.63, 0,
  392.0, 329.63, 293.66, 329.63, 392.0, 0, 0, 0,
  440.0, 392.0, 329.63, 392.0, 523.25, 0, 440.0, 0,
  392.0, 293.66, 261.63, 293.66, 329.63, 0, 0, 0,
]

function playNote(freq: number, when: number) {
  if (!ctx || !master || freq <= 0) return
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.value = freq
  // soft pluck envelope
  g.gain.setValueAtTime(0, when)
  g.gain.linearRampToValueAtTime(0.5, when + 0.03)
  g.gain.exponentialRampToValueAtTime(0.001, when + BEAT * 0.9)
  osc.connect(g)
  g.connect(master)
  osc.start(when)
  osc.stop(when + BEAT)
}

function tick() {
  if (!running || !ctx || !master) return
  // Live mute check: silence the master without stopping the loop.
  master.gain.value = getSettings().muted ? 0 : 0.06
  const note = MELODY[step % MELODY.length]
  if (note > 0 && !getSettings().muted) playNote(note, ctx.currentTime + 0.02)
  step += 1
  timer = setTimeout(tick, BEAT * 1000)
}

/** Start the song (lazily creating the audio graph). Safe to call repeatedly. */
export function startVillageSong() {
  if (running) return
  if (typeof window === 'undefined') return
  const Ctor = (window as Win).AudioContext ?? (window as Win).webkitAudioContext
  if (!Ctor) return
  try {
    if (!ctx) {
      ctx = new Ctor()
      master = ctx.createGain()
      master.gain.value = 0.06
      master.connect(ctx.destination)
    }
    void ctx.resume()
    running = true
    tick()
  } catch {
    /* audio unavailable — stay silent, never throw */
  }
}

/** Stop the song and release the timer (the context is kept for a quick restart). */
export function stopVillageSong() {
  running = false
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
  if (master) master.gain.value = 0
}

/**
 * Play the village song while `enabled`. Honours autoplay rules by starting on
 * the first user gesture, and tears down on unmount / when disabled.
 */
export function useVillageSong(enabled: boolean): void {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return
    let started = false
    const begin = () => {
      if (started) return
      started = true
      startVillageSong()
    }
    // Try now (works if a gesture already primed audio); otherwise the next tap does it.
    begin()
    window.addEventListener('pointerdown', begin)
    window.addEventListener('keydown', begin)
    return () => {
      window.removeEventListener('pointerdown', begin)
      window.removeEventListener('keydown', begin)
      stopVillageSong()
    }
  }, [enabled])
}
