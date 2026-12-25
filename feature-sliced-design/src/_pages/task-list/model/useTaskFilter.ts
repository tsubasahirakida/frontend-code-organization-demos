import { useState } from 'react'
import type { Task } from '@/entities/task'

export type StatusFilter = 'all' | Task['status']

export function useTaskFilter(tasks: Task[]) {
  const [status, setStatus] = useState<StatusFilter>('all')
  const [keyword, setKeyword] = useState('')

  const filteredTasks = tasks.filter(
    (task) => (status === 'all' || task.status === status) && task.title.includes(keyword),
  )

  return { status, setStatus, keyword, setKeyword, filteredTasks }
}
