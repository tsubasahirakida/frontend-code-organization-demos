'use client'

import type { Task } from '@/entities/task'
import { useTaskFilter } from '../model/useTaskFilter'
import { FilterBar } from './FilterBar'
import { TaskList } from './TaskList'

export function FilterableTaskList({ tasks }: { tasks: Task[] }) {
  const { status, setStatus, keyword, setKeyword, filteredTasks } = useTaskFilter(tasks)

  return (
    <>
      <FilterBar
        status={status}
        onStatusChange={setStatus}
        keyword={keyword}
        onKeywordChange={setKeyword}
      />
      <TaskList tasks={filteredTasks} />
    </>
  )
}
