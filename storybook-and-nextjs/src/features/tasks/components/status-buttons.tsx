import { Button } from '@/components/button'
import type { Task } from '../types/task'
import { STATUS_TEXT } from '../utils/task-text'

const STATUSES: Task['status'][] = ['todo', 'doing', 'done']

type Props = {
  task: Task
  action: (id: string, status: Task['status']) => Promise<void>
}

export function StatusButtons({ task, action }: Props) {
  return (
    <div className="flex gap-2">
      {STATUSES.map((status) => (
        <form key={status} action={action.bind(null, task.id, status)}>
          <Button type="submit" disabled={task.status === status}>
            {STATUS_TEXT[status]}にする
          </Button>
        </form>
      ))}
    </div>
  )
}
