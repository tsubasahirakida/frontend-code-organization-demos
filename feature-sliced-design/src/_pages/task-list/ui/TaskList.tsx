import { TaskNewPage } from '@/_pages/task-new'
import type { Task } from '@/entities/task'
import { EmptyState } from '@/shared/ui'
import { TaskCard } from './TaskCard'

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return <EmptyState>該当するタスクはありません</EmptyState>
  }
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </ul>
  )
}
