import Link from 'next/link'
import type { Task } from '@/types/task'
import { Card } from '@/components/atoms/Card'
import { TaskBadges } from '@/components/molecules/TaskBadges'

export function TaskCard({ task }: { task: Task }) {
  return (
    <Card as="li">
      <Link href={`/tasks/${task.id}`} className="card-title">
        {task.title}
      </Link>
      <TaskBadges task={task} />
    </Card>
  )
}
