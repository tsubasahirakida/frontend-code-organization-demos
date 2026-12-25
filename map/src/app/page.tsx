import { getTasks } from '@/lib/tasks'
import { TaskList } from './TaskList'

export default async function Page() {
  const tasks = await getTasks()

  return (
    <>
      <h1 className="page-title">タスク一覧</h1>
      <TaskList tasks={tasks} />
    </>
  )
}
