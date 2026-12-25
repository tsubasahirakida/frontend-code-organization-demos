'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

// ライブラリを使わず、Server Component を取り直す
export function AutoRefresh({ intervalMs }: { intervalMs: number }) {
  const router = useRouter()

  useEffect(() => {
    const id = setInterval(() => router.refresh(), intervalMs)
    return () => clearInterval(id)
  }, [router, intervalMs])

  return null
}
