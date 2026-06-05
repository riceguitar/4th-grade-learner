import { useMemo, useState } from 'react'
import type { ProblemSpec, ProblemKind } from '@/shared/types'
import { useScene } from '@/state/sceneStore'
import { useWisp } from '@/state/wispStore'
import { ActivityHost } from '@/scenes/ActivityHost'
import { genRead, genCompare, genRound, genAddSub, genBuild, genMultiply, genDivide, genFactors } from '@/engine/generators'
import {
  genFracEquiv, genFracAddSub, genFracMult, genFracCompare, genDecBuild, genDecCompare,
  genAreaPerimeter, genConvert, genAngle, genClassify,
} from '@/engine/generators2'

/** How many cozy chore-reps one practice sitting offers (never shown as x/y). */
const REP_COUNT = 6

/** Any problem kind can drive a practice chore (the chapter-only 'build' just
 * falls through to its generator). */
type PracticeMode = ProblemKind

/**
 * Build one ProblemSpec for a mode + seed. Each mode is a cozy village chore
 * that spawns many same-skill problems back to back (§3 "the rep generators").
 * `detective` reuses the plaque builder: Pip miscounted, so a built number
 * arrives muddled and Alana rebuilds it true.
 */
function specFor(mode: PracticeMode, seed: number): ProblemSpec {
  switch (mode) {
    case 'read':
      return genRead(seed)
    case 'compare':
      return genCompare(seed)
    case 'round':
      return genRound(seed)
    case 'addsub':
      return genAddSub(seed)
    case 'detective': {
      // Pip's muddle: same plaque-builder skill, framed as fixing his miscount.
      const base = genBuild(seed)
      return {
        ...base,
        kind: 'detective',
        prompt: `Pip painted this one in a hurry: "${base.prompt}". Build it true on the plaque.`,
      }
    }
    case 'multiply':
      return genMultiply(seed)
    case 'divide':
      return genDivide(seed)
    case 'factors':
      return genFactors(seed)
    // Weeks 4–6 — fractions
    case 'frac_equiv':
      return genFracEquiv(seed)
    case 'frac_addsub':
      return genFracAddSub(seed)
    case 'frac_mult':
      return genFracMult(seed)
    case 'frac_compare':
      return genFracCompare(seed)
    // Week 7 — decimals
    case 'dec_build':
      return genDecBuild(seed)
    case 'dec_compare':
      return genDecCompare(seed)
    // Week 8 — area / perimeter / conversion
    case 'area_perimeter':
      return genAreaPerimeter(seed)
    case 'convert':
      return genConvert(seed)
    // Week 9 — angles + classification
    case 'angle':
      return genAngle(seed)
    case 'classify':
      return genClassify(seed)
    default:
      return genRead(seed)
  }
}

/**
 * PracticeScene — the cozy rep engine (§3). It pulls a short sequence of
 * generated problems for one chore and runs them one at a time through
 * `ActivityHost`. Progress shows as lanterns lit on the hill — never "7 of 40",
 * never a timer, never a score. When the strand of lanterns is full, the hill
 * is a little brighter and we drift back to the map.
 */
export function PracticeScene() {
  const { params, sessionId, go } = useScene()
  const say = useWisp((s) => s.say)

  const mode: PracticeMode = params?.mode ?? 'read'
  const title: string = params?.title ?? 'Village Chores'

  // Generate the whole sequence once per sitting, keyed by mode + sessionId so
  // re-renders never reshuffle mid-chore. Seeds increment so each rep differs.
  const specs = useMemo<ProblemSpec[]>(() => {
    const base = hashSeed(`${sessionId}:${mode}`)
    return Array.from({ length: REP_COUNT }, (_, i) => specFor(mode, base + i))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, sessionId])

  // How many lanterns are already lit (= reps completed).
  const [lit, setLit] = useState(0)

  function onRepComplete() {
    const nextLit = lit + 1
    if (nextLit >= specs.length) {
      say('The whole strand is glowing now. Look what you tended. 💛', 'celebrate')
      // A breath on the bright hill, then back to the map.
      go('map')
      return
    }
    say('Another lantern flares to life on the hill. 🏮', 'celebrate')
    setLit(nextLit)
  }

  const current = specs[lit]

  return (
    <div className="animate-fade">
      <div className="mb-3">
        <h2 className="font-hand text-3xl text-ink">{title}</h2>
        <p className="font-serif text-sm text-inksoft italic">
          A cozy chore on the hill — no timer, no score, just light.
        </p>
      </div>

      <LanternStrand lit={lit} total={specs.length} />

      {current && (
        // Remount on each rep (key) so every problem's manipulative starts fresh.
        <div key={current.id} className="mt-4">
          <ActivityHost
            spec={current}
            sessionId={sessionId}
            weekId="week1"
            onComplete={onRepComplete}
          />
        </div>
      )}
    </div>
  )
}

/** A row of lanterns: lit ones glow, the rest wait warmly in the dark. */
function LanternStrand({ lit, total }: { lit: number; total: number }) {
  return (
    <div className="my-2">
      <div className="text-2xl tracking-[0.2em] leading-none select-none" aria-hidden>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i < lit ? '' : 'opacity-30'}>
            {i < lit ? '🏮' : '·'}
          </span>
        ))}
      </div>
      <p className="font-serif text-sm text-inksoft mt-1">
        {lit === 0
          ? 'The hill is waiting in the dusk.'
          : lit < total
            ? `${lit} lantern${lit === 1 ? '' : 's'} lit — the hill is warming up.`
            : 'Every lantern is lit. 🌙'}
      </p>
    </div>
  )
}

/**
 * A tiny, stable string → positive-int hash, so the same sitting always
 * produces the same chore sequence (deterministic, replayable). No deps.
 */
function hashSeed(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  // Keep it comfortably positive and away from zero.
  return (h >>> 0) % 1000000 || 1
}
