import { STATUS_TEXT, type Task } from '@/entities/task'
import { Button } from '@/shared/ui'
import { changeStatus } from '../api/actions'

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
