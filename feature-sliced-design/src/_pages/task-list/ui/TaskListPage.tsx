import { getTasks } from '@/entities/task'
import { FilterableTaskList } from './FilterableTaskList'

export async function TaskListPage() {
  const tasks = await getTasks()

  return (
    <>
      <h1 className="page-title">タスク一覧</h1>
      <FilterableTaskList tasks={tasks} />
    </>
  )
}
