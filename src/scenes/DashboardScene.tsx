import { useMemo, useState } from 'react'
import { useScene } from '@/state/sceneStore'
import { useWisp } from '@/state/wispStore'
import { eventLog } from '@/storage/eventLog'
import { getSettings } from '@/storage/store'
import type { AttemptEvent } from '@/shared/types'
import { useEffect } from 'react'

/**
 * DashboardScene — the parent view (spec §10), behind a tiny math gate so little
 * fingers can't wander in (7 × 8 = 56).
 *
 * It reads ONLY the immutable event log and reports growth-framed, meaning-first
 * evidence: which skills she practiced, a kindly accuracy trend (first-half →
 * recent), concrete evidence of comprehension, and a gentle rhythm line ("played
 * N days"). It NEVER shows reading level, WPM, speed, streaks, leaderboards, or
 * any red "failure" framing — those exclusions are the whole point.
 */
export function DashboardScene() {
  const go = useScene((s) => s.go)
  const hideWisp = useWisp((s) => s.hide)
  const [unlocked, setUnlocked] = useState(false)
  const [hint, setHint] = useState('')

  useEffect(() => {
    hideWisp()
  }, [hideWisp])

  const events = useMemo(() => eventLog.all(), [unlocked])

  return (
    <div>
      <h2 className="font-hand text-3xl text-[#3a2e1f]">For grown-ups 🔒</h2>

      {!unlocked ? (
        <PinGate
          hint={hint}
          onPick={(v) => {
            if (v === 56) setUnlocked(true)
            else setHint('Not quite — try again 🙂')
          }}
        />
      ) : (
        <DashboardBody events={events} onBack={() => go('title')} />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* PIN gate — a small multiplication problem, not a real password.     */
/* ------------------------------------------------------------------ */

function PinGate({
  hint,
  onPick,
}: {
  hint: string
  onPick: (v: number) => void
}) {
  const choices = [54, 56, 63, 48]
  return (
    <div className="mt-3">
      <p className="font-serif text-inksoft mb-3">
        A tiny math gate keeps little fingers out. What is <b>7 × 8</b>?
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {choices.map((v) => (
          <button
            key={v}
            onClick={() => onPick(v)}
            className="font-serif h-14 cursor-pointer rounded-lg border-2 border-[#cdb98c] bg-[#fbe6c6] px-6 text-2xl text-[#5a3d12] shadow-[0_3px_0_#cdb98c] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#cdb98c]"
          >
            {v}
          </button>
        ))}
      </div>
      {hint && (
        <p className="font-serif mt-3 text-center text-inksoft">{hint}</p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* The body — everything derived from the immutable event log.         */
/* ------------------------------------------------------------------ */

function DashboardBody({
  events,
  onBack,
}: {
  events: AttemptEvent[]
  onBack: () => void
}) {
  const name = getSettings().learnerName
  const stats = useMemo(() => derive(events), [events])

  return (
    <div>
      {/* header / rhythm — gentle, never a streak */}
      <div className="my-3 rounded-2xl border-2 border-[#e6cf9c] bg-[#fff8ea] p-4 font-sans">
        <h3 className="font-hand text-xl text-[#3a2e1f] mb-1">
          {name} · Week 1 — Lantern Square
        </h3>
        <p className="text-sm text-inksoft">
          {stats.daysPlayed === 0
            ? 'No play recorded yet — her village is waiting.'
            : `She played on ${stats.daysPlayed} ${
                stats.daysPlayed === 1 ? 'day' : 'days'
              } · ${stats.totalAttempts} things made so far`}
        </p>
      </div>

      {/* skills practiced */}
      <div className="my-3 rounded-2xl border-2 border-[#e6cf9c] bg-[#fff8ea] p-4 font-sans">
        <b>Skills practiced</b>
        <div className="mt-2 flex flex-wrap">
          {stats.skillChips.length === 0 ? (
            <span className="text-sm text-inksoft">
              Nothing yet — every chore she tends will show up here.
            </span>
          ) : (
            stats.skillChips.map((c) => (
              <span
                key={c.label}
                className={`m-1 rounded-2xl px-3 py-1 text-sm ${
                  c.building
                    ? 'bg-[#fdeede] text-[#9a4b2f]'
                    : 'bg-[#e7f3ea] text-[#2c6a44]'
                }`}
              >
                {c.label}
                {c.building ? ' — building' : ' ▲'}
              </span>
            ))
          )}
        </div>
        <p className="mt-2 text-sm text-inksoft">
          (Fractions, long ×, and long ÷ will get the most practice once they
          unlock in later weeks — pinned here so you’ll know to expect them.)
        </p>
      </div>

      {/* comprehension evidence — meaning, never a reading level */}
      <div className="my-3 rounded-2xl border-2 border-[#e6cf9c] bg-[#fff8ea] p-4 font-sans">
        <b>What she understood</b>{' '}
        <span className="text-sm text-inksoft">
          (evidence of meaning — not a reading level)
        </span>
        <div className="mt-2">
          {stats.evidence.length === 0 ? (
            <p className="text-sm text-inksoft">
              Evidence of understanding will appear here as she reads and
              chooses — the things she figured out, not how fast she read.
            </p>
          ) : (
            stats.evidence.map((line, i) => <Evidence key={i} text={line} />)
          )}
        </div>
      </div>

      {/* growth — framed kindly, never red */}
      <div className="my-3 rounded-2xl border-2 border-[#e6cf9c] bg-[#fff8ea] p-4 font-sans">
        <b>Growth</b>{' '}
        <span className="text-sm text-inksoft">
          (framed kindly, never red)
        </span>
        <div className="mt-2">
          {stats.growth.length === 0 ? (
            <p className="text-sm text-inksoft">
              Growth lines appear once she’s practiced a skill enough to see it
              climb.
            </p>
          ) : (
            stats.growth.map((line, i) => <Evidence key={i} text={line} />)
          )}
        </div>
      </div>

      {/* a way to join in */}
      <div className="my-3 rounded-2xl border-2 border-[#e6cf9c] bg-[#fff3df] p-4 font-sans">
        <b>💡 A way to join in:</b> Ask her to give you a tour of Lanternhaven —
        “What did you build? How’d you figure out the tiles?”{' '}
        <span className="text-sm text-inksoft">
          You’re the admiring audience, never the math teacher.
        </span>
      </div>

      <p className="mt-3 border-t border-dashed border-[#d8c9a4] pt-3 font-sans text-xs text-[#8a7a5c]">
        <b>Never shown:</b> reading level, words-per-minute, speed scores,
        leaderboards, streaks, or any red “failure.” All data stays on this Mac —
        nothing leaves the device.
      </p>

      <div className="mt-4 text-center">
        <button
          onClick={onBack}
          className="font-serif cursor-pointer rounded-3xl border-none bg-paper2 px-5 py-2 text-ink shadow-[0_4px_0_#cdb98c] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#cdb98c]"
        >
          ← Back to the start
        </button>
      </div>
    </div>
  )
}

function Evidence({ text }: { text: string }) {
  return (
    <div className="relative my-1.5 pl-6 text-sm text-ink">
      <span className="absolute left-0 font-bold text-good">✓</span>
      {text}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Pure derivation over the event log (no speed, no WPM, ever).        */
/* ------------------------------------------------------------------ */

interface SkillChip {
  label: string
  /** Practiced but not yet steady → warm "building" chip. */
  building: boolean
}

interface DerivedStats {
  daysPlayed: number
  totalAttempts: number
  skillChips: SkillChip[]
  evidence: string[]
  growth: string[]
}

/** Friendly display names for the skills we track. */
const SKILL_LABELS: Record<string, string> = {
  place_value_build: 'place value',
  place_value_read: 'reading numbers',
  compare: 'comparing',
  round: 'rounding',
  add_sub_regroup: 'regrouping +/−',
  placeholder_zero: 'the placeholder zero',
}

function derive(events: AttemptEvent[]): DerivedStats {
  // Distinct calendar days she showed up (rhythm, never a streak).
  const days = new Set<string>()
  for (const e of events) {
    const d = new Date(e.ts)
    days.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`)
  }

  // Things made = total logged attempts (lit lanterns, never "questions").
  const totalAttempts = events.length

  // Skills practiced — only the math strands earn chips here; "steady" means
  // she's gotten several right recently (warm "building" otherwise).
  const mathSkills = [
    'place_value_build',
    'place_value_read',
    'compare',
    'round',
    'add_sub_regroup',
  ]
  const skillChips: SkillChip[] = []
  for (const skill of mathSkills) {
    const forSkill = events.filter((e) => e.skill === skill)
    if (forSkill.length === 0) continue
    const correct = forSkill.filter((e) => e.correct === true).length
    skillChips.push({
      label: SKILL_LABELS[skill] ?? skill,
      // "Building" until she's steadily landing them (gentle, never a fail bar).
      building: correct < 3,
    })
  }

  // Comprehension evidence — meaning-first lines drawn from reading beats.
  const evidence: string[] = []
  const predicted = events.some((e) => e.kind === 'reading_predict')
  if (predicted) {
    evidence.push('Made a prediction before reading on — good thinking, not testing.')
  }
  const clarified = events.filter((e) => e.kind === 'reading_clarify')
  if (clarified.length > 0) {
    evidence.push(
      `Tapped a tricky word ${clarified.length} ${
        clarified.length === 1 ? 'time' : 'times'
      } to clarify it — good self-monitoring while reading.`,
    )
  }
  const inferences = events.filter((e) => e.kind === 'reading_inference')
  if (inferences.some((e) => e.correct === true)) {
    evidence.push(
      'Figured out that 407 — not 47 — means “four hundred seven”; understood the placeholder zero.',
    )
  }
  if (inferences.some((e) => e.correct === false)) {
    evidence.push(
      'Re-read a deed on her own after a mix-up before choosing again — good self-monitoring.',
    )
  }
  const detective = events.some(
    (e) => e.kind === 'math_attempt' && e.scene === 'detective',
  )
  if (detective) {
    evidence.push('Caught Pip’s missing zero in the Mistake Detective beat.')
  }

  // Growth — framed kindly: a first-half → recent accuracy lift, per skill.
  const growth: string[] = []
  for (const skill of mathSkills) {
    const lift = accuracyLift(events, skill)
    if (lift) {
      growth.push(
        `${SKILL_LABELS[skill] ?? skill}: ${lift.from}% → ${lift.to}% as she practiced.`,
      )
    }
  }
  const recoveries = countRecoveries(events)
  if (recoveries.total >= 2) {
    growth.push(
      `Recovered after a stumble ${recoveries.recovered} of ${recoveries.total} times — persistence is climbing.`,
    )
  }

  return { daysPlayed: days.size, totalAttempts, skillChips, evidence, growth }
}

/**
 * A kindly growth line: accuracy across her FIRST half of attempts at a skill
 * versus her most-recent half. Only reported when there's enough to be honest
 * and the trend is non-decreasing (we never surface a "going down" number).
 */
function accuracyLift(
  events: AttemptEvent[],
  skill: string,
): { from: number; to: number } | null {
  const forSkill = events.filter(
    (e) => e.skill === skill && typeof e.correct === 'boolean',
  )
  if (forSkill.length < 6) return null
  const mid = Math.floor(forSkill.length / 2)
  const first = forSkill.slice(0, mid)
  const last = forSkill.slice(mid)
  const pct = (arr: AttemptEvent[]) =>
    Math.round(
      (arr.filter((e) => e.correct === true).length / arr.length) * 100,
    )
  const from = pct(first)
  const to = pct(last)
  if (to < from) return null
  return { from, to }
}

/**
 * Persistence signal: of the times she got something wrong, how often did the
 * very next attempt at that same skill land correct? (There is no "fail" state —
 * this is a recovery story, never a miss count.)
 */
function countRecoveries(events: AttemptEvent[]): {
  total: number
  recovered: number
} {
  const bySkill: Record<string, AttemptEvent[]> = {}
  for (const e of events) {
    if (e.kind !== 'math_attempt' || !e.skill) continue
    ;(bySkill[e.skill] ??= []).push(e)
  }
  let total = 0
  let recovered = 0
  for (const list of Object.values(bySkill)) {
    for (let i = 0; i < list.length - 1; i++) {
      if (list[i].correct === false) {
        total++
        if (list[i + 1].correct === true) recovered++
      }
    }
  }
  return { total, recovered }
}
