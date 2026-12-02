import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export default function Accordion({ items, idPrefix = 'faq' }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="space-y-4">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <h3>
              <button
                type="button"
                id={`${idPrefix}-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-lg font-semibold text-gray-900 transition hover:text-brand-600"
              >
                <span>{it.q}</span>
                {isOpen ? <Minus className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" /> : <Plus className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />}
              </button>
            </h3>
            <div
              id={`${idPrefix}-panel-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-btn-${i}`}
              hidden={!isOpen}
              className="px-6 pb-5 leading-relaxed text-gray-600"
            >
              {it.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}
