import Link from 'next/link'
import type { ReactNode } from 'react'

type Props = {
  title: string
  children: ReactNode
}

export function FormTemplate({ title, children }: Props) {
  return (
    <>
      <Link href="/" className="back-link">
        一覧に戻る
      </Link>
      <h1 className="page-title">{title}</h1>
      {children}
    </>
  )
}
