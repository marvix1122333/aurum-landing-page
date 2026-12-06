import { useState } from 'react'
import type { ReactNode } from 'react'

export type AccordionItem = {
  id: string
  title: string
  content: ReactNode
}

/**
 * Quiet hairline disclosures. One panel is open at a time; the rows animate
 * with grid-template-rows so no height is measured in JavaScript, and the
 * collapsed panel is inert for keyboard and screen-reader users.
 */
export function HairlineAccordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null)

  return (
    <div className="border-t border-border">
      {items.map((item) => {
        const expanded = open === item.id

        return (
          <div key={item.id} className="border-b border-border">
            <h3>
              <button
                type="button"
                id={`accordion-${item.id}-label`}
                onClick={() => setOpen(expanded ? null : item.id)}
                aria-expanded={expanded}
                aria-controls={`accordion-${item.id}`}
                className="flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left font-body text-[0.6875rem] tracking-[0.22em] text-ink uppercase transition-colors duration-300 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>{item.title}</span>
                <span aria-hidden="true" className="relative block h-3 w-3 shrink-0">
                  <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-gold" />
                  <span
                    className={`absolute top-0 left-1/2 h-3 w-px -translate-x-1/2 bg-gold transition-transform duration-300 motion-reduce:transition-none ${
                      expanded ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'
                    }`}
                  />
                </span>
              </button>
            </h3>

            <div
              id={`accordion-${item.id}`}
              role="region"
              aria-labelledby={`accordion-${item.id}-label`}
              inert={!expanded}
              className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div className="pr-2 pb-[clamp(1.25rem,2vw,1.75rem)] font-body text-[0.875rem] leading-relaxed text-ink-muted">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
