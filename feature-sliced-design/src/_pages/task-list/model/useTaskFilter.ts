import { useState } from 'react'
import type { Task } from '@/entities/task'

export type StatusFilter = 'all' | Task['status']

export function useTaskFilter(tasks: Task[]) {
  const [status, setStatus] = useState<StatusFilter>('all')
  const [keyword, setKeyword] = useState('')
  // 空文字は「すべてのラベル」
  const [label, setLabel] = useState('')

  const filteredTasks = tasks.filter(
    (task) =>
      (status === 'all' || task.status === status) &&
      task.title.includes(keyword) &&
      (label === '' || task.labels.includes(label)),
  )

  return { status, setStatus, keyword, setKeyword, label, setLabel, filteredTasks }
}
