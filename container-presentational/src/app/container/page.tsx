import { TaskListContainer } from '@/components/TaskListContainer'
import { getTasks } from '@/lib/tasks'

export default async function Page() {
  const tasks = await getTasks()

  return (
    <>
      <h1 className="page-title">書き方1: Container と Presentational</h1>
      <TaskListContainer tasks={tasks} />
    </>
  )
}
