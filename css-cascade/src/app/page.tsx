import { getTasks } from '@/features/tasks/api/tasks'
import { FilterableTaskList } from '@/features/tasks/components/filterable-task-list'
import { SummaryBar } from '@/features/summary/components/summary-bar'
import type { Task } from '@/features/tasks/types/task'
import { STATUS_TEXT } from '@/features/tasks/utils/task-text'

const STATUSES: Task['status'][] = ['todo', 'doing', 'done']

export default async function Page() {
  const tasks = await getTasks()
  const counts = STATUSES.map((status) => ({
    name: STATUS_TEXT[status],
    count: tasks.filter((task) => task.status === status).length,
  }))

  return (
    <>
      <h1 className="page-title">タスク一覧</h1>
      <SummaryBar items={counts} />
      <FilterableTaskList tasks={tasks} />
    </>
  )
}
