import Link from 'next/link'
import { Card } from '@/components/card'
import type { Task } from '../types/task'
import { TaskBadges } from './task-badges'

export function TaskCard({ task }: { task: Task }) {
  return (
    <Card as="li">
      <Link href={`/tasks/${task.id}`} className="mb-2 block font-bold wrap-anywhere text-foreground underline">
        {task.title}
      </Link>
      <TaskBadges task={task} />
    </Card>
  )
}
