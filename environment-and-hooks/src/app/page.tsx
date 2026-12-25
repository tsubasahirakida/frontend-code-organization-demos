import { SummaryBar } from '@/features/summary/components/summary-bar'
import { getTasks } from '@/features/tasks/api/tasks'
import { TaskList } from '@/features/tasks/components/task-list'
import { UrlFilterBar } from '@/features/tasks/components/url-filter-bar'
import { countByStatus } from '@/features/tasks/utils/count-by-status'
import { filterTasks, parseFilter, toQuery } from '@/features/tasks/utils/filter'
import { collectLabels } from '@/features/tasks/utils/labels'

export default async function Page({ searchParams }: PageProps<'/'>) {
  const filter = parseFilter(await searchParams)
  const tasks = await getTasks()

  return (
    <>
      <h1 className="mb-4 text-page-title">タスク一覧</h1>
      <SummaryBar items={countByStatus(tasks)} />
      <UrlFilterBar filter={filter} labels={collectLabels(tasks)} />
      <TaskList tasks={filterTasks(tasks, filter)} query={toQuery(filter)} />
    </>
  )
}
