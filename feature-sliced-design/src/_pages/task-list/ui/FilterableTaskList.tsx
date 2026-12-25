'use client'

import type { Task } from '@/entities/task'
import { collectLabels } from '../model/collectLabels'
import { useTaskFilter } from '../model/useTaskFilter'
import { FilterBar } from './FilterBar'
import { TaskList } from './TaskList'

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
