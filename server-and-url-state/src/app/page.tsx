import { getTasks } from '@/features/tasks/api/tasks'
import { TaskList } from '@/features/tasks/components/task-list'
import { UrlFilterBar } from '@/features/tasks/components/url-filter-bar'
import { filterTasks, loadFilter, toQuery } from '@/features/tasks/utils/filter'
import { collectLabels } from '@/features/tasks/utils/labels'

export default async function Page({ searchParams }: PageProps<'/'>) {
  const filter = await loadFilter(searchParams)
  const tasks = await getTasks()

  return (
    <>
      <h1 className="mb-4 text-page-title">タスク一覧</h1>
      <UrlFilterBar labels={collectLabels(tasks)} />
      <TaskList tasks={filterTasks(tasks, filter)} query={toQuery(filter)} />
    </>
  )
}
