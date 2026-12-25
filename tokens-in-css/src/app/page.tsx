import { getTasks } from '@/features/tasks/api/tasks'
import { FilterableTaskList } from '@/features/tasks/components/filterable-task-list'

export default async function Page() {
  const tasks = await getTasks()

  return (
    <>
      <h1 className="mb-4 text-2xl/[normal] font-bold">タスク一覧</h1>
      <FilterableTaskList tasks={tasks} />
    </>
  )
}
