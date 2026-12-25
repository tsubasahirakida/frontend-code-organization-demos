'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

// ライブラリを使わず、Server Component を取り直す
export function AutoRefresh({ intervalMs }: { intervalMs: number }) {
  const router = useRouter()

  useEffect(() => {
    // タイマーは裏のタブでも動くので、画面が見えているときだけ取り直す
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') router.refresh()
    }, intervalMs)
    return () => clearInterval(id)
  }, [router, intervalMs])

  return null
}
