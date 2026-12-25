import Link from 'next/link'
import type { ReactNode } from 'react'
import { Card } from '@/components/atoms/Card'

type Props = {
  summary: ReactNode
  actions: ReactNode
}

export function DetailTemplate({ summary, actions }: Props) {
  return (
    <>
      <Link href="/" className="back-link">
        一覧に戻る
      </Link>
      <Card>{summary}</Card>

      <h2 className="section-title">状態を変える</h2>
      {actions}
    </>
  )
}
