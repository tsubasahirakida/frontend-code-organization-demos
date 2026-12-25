import type { ComponentProps } from 'react'
import { Badge } from '@/components/badge'
import { TaskBadges } from '@/features/tasks/components/task-badges'

// Task の型を知らない。名前と件数を受け取って並べるだけ
type Props = {
  items: { name: string; count: number }[]
  latest?: ComponentProps<typeof TaskBadges>['task']
}

export function SummaryBar({ items, latest }: Props) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <Badge key={item.name}>
          {item.name} {item.count}件
        </Badge>
      ))}
      {latest && <TaskBadges task={latest} />}
    </div>
  )
}
