import { EmptyState } from '@/components/empty-state'
import type { Task } from '../types/task'
import { TaskCard } from './task-card'

export function TaskList({ tasks, query }: { tasks: Task[]; query: string }) {
  if (tasks.length === 0) {
    return <EmptyState>該当するタスクはありません</EmptyState>
  }
  return (
    <ul className="my-4 grid gap-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} query={query} />
      ))}
    </ul>
  )
}
