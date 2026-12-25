import type { ReactNode } from 'react'
import type { Task } from '@/types/task'

type Props = {
  // 省くと色の付かないバッジになる(ラベルに使う)
  tone?: Task['status'] | Task['priority'] | 'overdue'
  children: ReactNode
}

export function Badge({ tone, children }: Props) {
  return <span className={tone ? `badge badge-${tone}` : 'badge'}>{children}</span>
}
