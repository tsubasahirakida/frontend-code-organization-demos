'use client'

import { useTaskFilter } from '../hooks/use-task-filter'
import type { Task } from '../types/task'
import { collectLabels } from '../utils/labels'
import { FilterBar } from './filter-bar'
import { TaskList } from './task-list'

export function FilterableTaskList({ tasks }: { tasks: Task[] }) {
  const { status, setStatus, keyword, setKeyword, label, setLabel, filteredTasks } =
    useTaskFilter(tasks)

  return (
    <>
      <FilterBar
        status={status}
        onStatusChange={setStatus}
        keyword={keyword}
        onKeywordChange={setKeyword}
        labels={collectLabels(tasks)}
        label={label}
        onLabelChange={setLabel}
      />
      <TaskList tasks={filteredTasks} />
    </>
  )
}
