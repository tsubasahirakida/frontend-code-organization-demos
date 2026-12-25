import { getTasks } from '@/lib/tasks'
import { FilterableTaskList } from './_components/FilterableTaskList'

export default async function Page() {
  const tasks = await getTasks()

  return (
    <>
      <h1 className="page-title">タスク一覧</h1>
      <FilterableTaskList tasks={tasks} />
    </>
  )
}
