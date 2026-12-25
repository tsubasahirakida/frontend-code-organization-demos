import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'
import type { Task } from '@/features/tasks/types/task'

// 色の名前。共有のコンポーネントは features/ の型を import しない
// tone を省くと、色の付かないバッジになる(ラベルに使う)
const badge = cva('rounded-full px-2 py-0.5 text-xs/[normal]', {
  variants: {
    tone: {
      todo: 'bg-subtle text-foreground',
      doing: 'bg-primary-subtle text-primary',
      done: 'bg-success-subtle text-success',
      low: 'border border-line text-muted',
      medium: 'border border-warning text-warning',
      high: 'border border-danger text-danger',
      overdue: 'bg-danger text-on-danger',
    },
  },
})

type Props = VariantProps<typeof badge> & {
  children: ReactNode
  status?: Task['status']
}

export function Badge({ tone, children }: Props) {
  return <span className={badge({ tone })}>{children}</span>
}
