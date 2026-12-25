import { SummaryBar } from '@/features/summary/components/SummaryBar'
import { getTasks } from '@/features/tasks/api/tasks'
import { FilterableTaskList } from '@/features/tasks/components/FilterableTaskList'
import { countByStatus } from '@/features/tasks/utils/countByStatus'

export default async function Page() {
  const tasks = await getTasks()

  return (
    <>
      <h1 className="page-title">タスク一覧</h1>
      <SummaryBar items={countByStatus(tasks)} />
      <FilterableTaskList tasks={tasks} />
    </>
  )
}
