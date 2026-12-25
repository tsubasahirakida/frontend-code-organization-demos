import type { Task } from '@/entities/task'
import type { ReactNode } from 'react'

// 色の名前。shared は上の層(entities)の型を import できない
type Tone = 'todo' | 'doing' | 'done' | 'low' | 'medium' | 'high' | 'overdue'

type Props = {
  // 省くと色の付かないバッジになる(ラベルに使う)
  tone?: Tone
  children: ReactNode
}

export function Badge({ tone, children }: Props) {
  return <span className={tone ? `badge badge-${tone}` : 'badge'}>{children}</span>
}
