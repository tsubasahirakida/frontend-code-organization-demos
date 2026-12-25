'use client'

import { Button } from '@/components/button'
import { useNotify } from '@/components/notification'
import { changeStatus } from '../api/actions'
import type { Task } from '../types/task'
import { STATUS_TEXT } from '../utils/task-text'

const STATUSES: Task['status'][] = ['todo', 'doing', 'done']

export function StatusButtons({ task }: { task: Task }) {
  const notify = useNotify()

  return (
    <div className="flex gap-2">
      {STATUSES.map((status) => (
        <form
          key={status}
          action={async () => {
            await changeStatus(task.id, status)
            notify(`状態を「${STATUS_TEXT[status]}」にしました`)
          }}
        >
          <Button type="submit" disabled={task.status === status}>
            {STATUS_TEXT[status]}にする
          </Button>
        </form>
      ))}
    </div>
  )
}
