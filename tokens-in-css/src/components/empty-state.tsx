import type { ReactNode } from 'react'

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p className="my-4 rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-500">
      {children}
    </p>
  )
}
