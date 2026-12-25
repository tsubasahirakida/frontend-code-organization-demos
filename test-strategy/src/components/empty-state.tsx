import type { ReactNode } from 'react'

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p className="my-4 rounded-card border border-dashed border-line p-8 text-center text-muted">
      {children}
    </p>
  )
}
