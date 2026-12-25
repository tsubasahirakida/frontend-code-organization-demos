import { Badge } from '@/components/badge'
import type { Task } from '../types/task'
import { isOverdue } from '../utils/is-overdue'
import { PRIORITY_TEXT, STATUS_TEXT } from '../utils/task-text'

export function TaskBadges({ task }: { task: Task }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone={task.status}>{STATUS_TEXT[task.status]}</Badge>
      <Badge tone={task.priority}>優先度 {PRIORITY_TEXT[task.priority]}</Badge>
      {task.dueDate && <span className="text-xs/[normal] text-gray-500">期限 {task.dueDate}</span>}
      {isOverdue(task) && <Badge tone="overdue">期限切れ</Badge>}
      {task.labels.map((label) => (
        <Badge key={label}>#{label}</Badge>
      ))}
    </div>
  )
}
