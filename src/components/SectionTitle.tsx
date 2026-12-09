import type { ReactNode } from 'react'

interface SectionTitleProps {
  children: ReactNode
}

/**
 * Editorial section header. Roboto Slab, upper case, with a rule in the CV colour: the CV section heading.
 */
export function SectionTitle({ children }: SectionTitleProps) {
  return (
    <div className="mb-6 flex items-baseline gap-3">
      <h2 className="font-display text-sm font-bold uppercase tracking-[0.04em] text-ink">
        {children}
      </h2>
      <span aria-hidden className="h-px flex-1 bg-rule" />
    </div>
  )
}
