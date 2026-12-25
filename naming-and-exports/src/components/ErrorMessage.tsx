import type { ReactNode } from 'react'

export function ErrorMessage({ children }: { children: ReactNode }) {
  return (
    <p className="error-message" role="alert" data-marker="MARK_ERROR_MESSAGE">
      {children}
    </p>
  )
}
