import Link from 'next/link'
import { Card } from '@/components/card'
import type { Task } from '../types/task'
import { TaskBadges } from './task-badges'
import './task-card.css'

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
