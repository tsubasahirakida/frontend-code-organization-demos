import { getTasks } from '@/features/tasks/api/tasks'
import { TaskList } from '@/features/tasks/components/task-list'
import { AutoRefresh } from './_components/auto-refresh'

export default async function Page() {
  const tasks = await getTasks()

  return (
    <>
      <h1 className="mb-4 text-page-title">5秒ごとに取り直す(router.refresh)</h1>
      <AutoRefresh intervalMs={5000} />
      <TaskList tasks={tasks} query="" />
    </>
  )
}
