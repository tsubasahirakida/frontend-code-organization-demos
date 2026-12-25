import { changeStatus } from '@/lib/actions'
import { STATUS_TEXT } from '@/lib/taskText'
import type { Task } from '@/types/task'
import { Button } from '@/components/atoms/Button'

const STATUSES: Task['status'][] = ['todo', 'doing', 'done']

export function StatusButtons({ task }: { task: Task }) {
  return (
    <div className="button-group">
      {STATUSES.map((status) => (
        <form key={status} action={changeStatus.bind(null, task.id, status)}>
          <Button type="submit" disabled={task.status === status}>
            {STATUS_TEXT[status]}にする
          </Button>
        </form>
      ))}
    </div>
  )
}
