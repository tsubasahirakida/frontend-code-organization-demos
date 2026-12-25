import type { ReactNode } from 'react'

// このファイルが読み込まれた(評価された)ことを確かめる
console.log('[eval] ErrorMessage.tsx')

export function ErrorMessage({ children }: { children: ReactNode }) {
  return (
    <p className="error-message" role="alert" data-marker="MARK_ERROR_MESSAGE">
      {children}
    </p>
  )
}
