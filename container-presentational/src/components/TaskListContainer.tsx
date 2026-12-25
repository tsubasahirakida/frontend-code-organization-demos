'use client'

// 書き方1: Container。state と絞り込みのロジックを持ち、表示は TaskListView に任せる
import { useState } from 'react'
import type { StatusFilter } from '@/hooks/useTaskFilter'
import type { Task } from '@/types/task'
import { TaskListView } from './TaskListView'

export function TaskListContainer({ tasks }: { tasks: Task[] }) {
  const [status, setStatus] = useState<StatusFilter>('all')
  const [keyword, setKeyword] = useState('')

  const filteredTasks = tasks.filter(
    (task) => (status === 'all' || task.status === status) && task.title.includes(keyword),
  )

  return (
    <TaskListView
      tasks={filteredTasks}
      status={status}
      onStatusChange={setStatus}
      keyword={keyword}
      onKeywordChange={setKeyword}
    />
  )
}
