// 書き方1: Presentational。受け取った値を表示し、操作は関数で親に知らせるだけ
import type { StatusFilter } from '@/hooks/useTaskFilter'
import type { Task } from '@/types/task'
import { FilterBar } from './FilterBar'
import { TaskList } from './TaskList'

type Props = {
  tasks: Task[]
  status: StatusFilter
  onStatusChange: (status: StatusFilter) => void
  keyword: string
  onKeywordChange: (keyword: string) => void
}

export function TaskListView({ tasks, status, onStatusChange, keyword, onKeywordChange }: Props) {
  return (
    <>
      <FilterBar
        status={status}
        onStatusChange={onStatusChange}
        keyword={keyword}
        onKeywordChange={onKeywordChange}
      />
      <TaskList tasks={tasks} />
    </>
  )
}
