import { useState } from 'react'
import type { Task } from '@/types/task'

export type StatusFilter = 'all' | Task['status']

// Task そのものでなくても、絞り込みに使う status と title があれば受け取れる
export function useTaskFilter<T extends Pick<Task, 'status' | 'title'>>(tasks: T[]) {
  const [status, setStatus] = useState<StatusFilter>('all')
  const [keyword, setKeyword] = useState('')

  const filteredTasks = tasks.filter(
    (task) => (status === 'all' || task.status === status) && task.title.includes(keyword),
  )

  return { status, setStatus, keyword, setKeyword, filteredTasks }
}
