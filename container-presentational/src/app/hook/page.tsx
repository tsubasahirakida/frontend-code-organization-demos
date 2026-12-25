import { FilterableTaskList } from '@/components/FilterableTaskList'
import { getTasks } from '@/lib/tasks'

export default async function Page() {
  const tasks = await getTasks()

  return (
    <>
      <h1 className="page-title">書き方2: カスタムフック</h1>
      <FilterableTaskList tasks={tasks} />
    </>
  )
}
