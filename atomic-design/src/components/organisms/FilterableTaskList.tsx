'use client'

import { useTaskFilter } from '@/hooks/useTaskFilter'
import { collectLabels } from '@/lib/labels'
import type { Task } from '@/types/task'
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
