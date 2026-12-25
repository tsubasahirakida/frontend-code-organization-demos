'use client'

import { useTaskFilter } from '../hooks/useTaskFilter'
import type { Task } from '../types/task'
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
