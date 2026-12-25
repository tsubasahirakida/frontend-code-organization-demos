import { getTasks } from '@/features/tasks/api/tasks'
import { LiveTaskList } from './_components/live-task-list'
import { QueryProvider } from './_components/query-provider'

export default async function Page() {
  const tasks = await getTasks()

  return (
    <>
      <h1 className="mb-4 text-page-title">5秒ごとに取り直す(TanStack Query)</h1>
      <QueryProvider>
        <LiveTaskList initialTasks={tasks} />
      </QueryProvider>
    </>
  )
}
