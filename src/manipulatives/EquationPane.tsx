/**
 * EquationPane — the live "Story Ledger" (CONTRACTS.md §"Manipulatives").
 *
 * The RIGHT panel of every Workbench: the standard 4th-grade notation building
 * itself live, in lockstep with the child's hands on the LEFT. She never types
 * an equation she didn't physically build first. Shows the synchronized
 * representations from the spec (§7.4): the numeral (standard form, commas),
 * the word form (toWords), and the expanded form — all updating together so she
 * *feels* that place = value.
 */

import { toWords, commas } from '@/engine/numberWords'
import { expandedForm } from '@/engine/placeValue'

/** A live, read-only ledger of a single number in three representations. */
export function EquationPane({ value }: { value: number }) {
  const isEmpty = !Number.isFinite(value)
  const n = isEmpty ? 0 : value
  const word = isEmpty ? '—' : toWords(n)
  const parts = expandedForm(n)

  return (
    <div className="paper-texture glued rounded-2xl border-2 border-kraftd/40 bg-paper px-5 py-4 font-serif">
      <div className="mb-3 font-hand text-sm uppercase tracking-wide text-inksoft">
        📜 Story Ledger
      </div>

      {/* Standard form — the numeral, with period commas. */}
      <div className="mb-4">
        <div className="text-[11px] uppercase tracking-wide text-inksoft">Standard form</div>
        <div className="font-hand text-4xl leading-tight text-ink">{commas(n)}</div>
      </div>

      {/* Word form — exactly the words she read on the deed. */}
      <div className="mb-4">
        <div className="text-[11px] uppercase tracking-wide text-inksoft">In words</div>
        <div className="text-lg italic text-inksoft">“{word}”</div>
      </div>

      {/* Expanded form — high → low, keeping the placeholder zeros visible. */}
      <div>
        <div className="text-[11px] uppercase tracking-wide text-inksoft">Expanded form</div>
        <div className="text-lg text-ink">
          {parts.map((p, i) => (
            <span key={i}>
              <span className={p === 0 ? 'text-berry' : ''}>{commas(p)}</span>
              {i < parts.length - 1 && <span className="text-inksoft"> + </span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
