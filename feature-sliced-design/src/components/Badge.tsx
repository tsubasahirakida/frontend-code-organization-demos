import type { ReactNode } from 'react'
import type { Task } from '@/types/task'

type Props = {
  tone: Task['status'] | Task['priority'] | 'overdue'
  children: ReactNode
}

export function Badge({ tone, children }: Props) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}
