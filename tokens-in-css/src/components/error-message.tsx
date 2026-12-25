import type { ReactNode } from 'react'

export function ErrorMessage({ children }: { children: ReactNode }) {
  return (
    <p className="text-red-600" role="alert">
      {children}
    </p>
  )
}
