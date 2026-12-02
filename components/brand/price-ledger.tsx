import type { ReactNode } from 'react'
import { Money } from './money'

export type LedgerRow = { label: ReactNode; amount: number; note?: string }
type PriceLedgerProps = { rows: LedgerRow[]; totalLabel: string; total: number }

// Receipt layout: label, dotted leader, amount; total sits under a double rule.
export const PriceLedger = ({ rows, totalLabel, total }: PriceLedgerProps) => (
  <div>
    <ul className="flex flex-col gap-2 text-small">
      {rows.map((row, index) => (
        <li key={index} className="flex items-baseline gap-2">
          <span>{row.label}</span>
          <span className="min-w-4 flex-1 border-b border-dotted border-line" aria-hidden="true" />
          <span className="font-semibold">
            <Money amount={row.amount} />
          </span>
        </li>
      ))}
    </ul>
    <div className="mt-4 flex items-baseline justify-between border-t-[3px] border-double border-ink-900 pt-3">
      <span className="font-semibold">{totalLabel}</span>
      <span className="text-price">
        <Money amount={total} />
      </span>
    </div>
  </div>
)
