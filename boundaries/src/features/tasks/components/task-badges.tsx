import { Badge } from '@/components/badge'
import type { Task } from '../types/task'
import { isOverdue } from '../utils/is-overdue'
import { PRIORITY_TEXT, STATUS_TEXT } from '../utils/task-text'
import { ROW_CLASS } from './task-card'

export function TaskBadges({ task }: { task: Task }) {
  return (
    <div className={ROW_CLASS}>
      <Badge tone={task.status}>{STATUS_TEXT[task.status]}</Badge>
      <Badge tone={task.priority}>優先度 {PRIORITY_TEXT[task.priority]}</Badge>
      {task.dueDate && <span className="text-xs/[normal] text-muted">期限 {task.dueDate}</span>}
      {isOverdue(task) && <Badge tone="overdue">期限切れ</Badge>}
      {task.labels.map((label) => (
        <Badge key={label}>#{label}</Badge>
      ))}
    </div>
  )
}
