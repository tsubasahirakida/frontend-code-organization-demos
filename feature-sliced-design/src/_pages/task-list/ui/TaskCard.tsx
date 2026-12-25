import { TaskList } from './TaskList'
import Link from 'next/link'
import { TaskBadges, type Task } from '@/entities/task'
import { Card } from '@/shared/ui'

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
