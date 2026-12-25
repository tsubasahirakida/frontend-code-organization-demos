import type { ReactNode } from 'react'

// 色の名前。shared は上の層(entities)の型を import できない
type Tone = 'todo' | 'doing' | 'done' | 'low' | 'medium' | 'high' | 'overdue'

type Props = {
  tone: Tone
  children: ReactNode
}

export function Badge({ tone, children }: Props) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}
