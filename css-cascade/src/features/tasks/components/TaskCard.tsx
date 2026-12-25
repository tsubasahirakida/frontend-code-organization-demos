import Link from 'next/link'
import { Card } from '@/components/Card'
import type { Task } from '../types/task'
import { TaskBadges } from './TaskBadges'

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
