'use client'

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

const SHOW_MS = 4000

// 通知を出す関数だけを配る。関数は作り直さないので、読む側は通知が出ても再描画されない
const NotifyContext = createContext<((message: string) => void) | null>(null)

export function useNotify() {
  const notify = useContext(NotifyContext)
  if (!notify) {
    throw new Error('useNotify は NotificationProvider の中で使います')
  }
  return notify
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const notify = useCallback((next: string) => {
    clearTimeout(timer.current)
    setMessage(next)
    timer.current = setTimeout(() => setMessage(''), SHOW_MS)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <NotifyContext value={notify}>
      {children}
      {/* 読み上げソフトに伝わるように、枠はいつも置いておく */}
      <div role="status" className="fixed right-4 bottom-4">
        {message && (
          <p className="rounded-control border border-line bg-surface px-4 py-3 shadow-lg">
            {message}
          </p>
        )}
      </div>
    </NotifyContext>
  )
}
