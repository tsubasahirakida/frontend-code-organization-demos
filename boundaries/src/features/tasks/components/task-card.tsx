import Link from 'next/link'
import { Card } from '@/components/card'
import type { Task } from '../types/task'
import { TaskBadges } from './task-badges'

export const ROW_CLASS = 'flex flex-wrap items-center gap-2'

// query は一覧の絞り込み。詳細へ持っていき、「一覧に戻る」で使う
export function TaskCard({ task, query = '' }: { task: Task; query?: string }) {
  return (
    <Card as="li">
      <Link href={`/tasks/${task.id}${query}`} className="mb-2 block font-bold wrap-anywhere text-foreground underline">
        {task.title}
      </Link>
      <TaskBadges task={task} />
    </Card>
  )
}
