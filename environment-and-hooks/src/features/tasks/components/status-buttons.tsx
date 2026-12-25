'use client'

import { useActionState, useEffect } from 'react'
import { Button } from '@/components/button'
import { useNotify } from '@/components/notification'
import { changeStatus } from '../api/actions'
import type { StatusState, Task } from '../types/task'
import { STATUS_TEXT } from '../utils/task-text'

const STATUSES: Task['status'][] = ['todo', 'doing', 'done']
const initialState: StatusState = { changed: null }

export function StatusButtons({ task }: { task: Task }) {
  const notify = useNotify()
  // Server Action を直接渡す。JavaScript なしでも送信できる
  // id は bind せず hidden で送る(bind した形は、JavaScript なしで応答が返らなかった)
  const [state, formAction] = useActionState(changeStatus, initialState)

  useEffect(() => {
    if (state.changed === null) return
    notify(`状態を「${STATUS_TEXT[state.changed]}」にしました`)
  }, [state, notify])

  return (
    <form action={formAction} className="flex gap-2">
      <input type="hidden" name="id" value={task.id} />
      {STATUSES.map((status) => (
        <Button
          key={status}
          type="submit"
          name="status"
          value={status}
          disabled={task.status === status}
        >
          {STATUS_TEXT[status]}にする
        </Button>
      ))}
    </form>
  )
}
