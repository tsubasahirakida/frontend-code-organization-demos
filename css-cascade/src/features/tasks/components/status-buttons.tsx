import { Button } from '@/components/button'
import { changeStatus } from '../api/actions'
import type { Task } from '../types/task'
import { STATUS_TEXT } from '../utils/task-text'

const STATUSES: Task['status'][] = ['todo', 'doing', 'done']

export function StatusButtons({ task }: { task: Task }) {
  return (
    <div className="button-group">
      {STATUSES.map((status) => (
        <form key={status} action={changeStatus.bind(null, task.id, status)}>
          <Button
            type="submit"
            disabled={task.status === status}
            className={task.status === status ? 'button-current' : undefined}
          >
            {STATUS_TEXT[status]}にする
          </Button>
        </form>
      ))}
    </div>
  )
}
