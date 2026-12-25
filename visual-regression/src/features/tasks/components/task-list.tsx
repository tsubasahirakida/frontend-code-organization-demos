import { EmptyState } from '@/components/empty-state'
import type { Task } from '../types/task'
import { TaskCard } from './task-card'

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return <EmptyState>該当するタスクはありません</EmptyState>
  }
  return (
    <ul className="my-4 grid gap-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </ul>
  )
}
