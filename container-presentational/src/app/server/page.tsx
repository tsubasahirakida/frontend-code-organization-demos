import { TaskCard } from '@/components/TaskCard'
import { TaskFilter } from '@/components/TaskFilter'
import { getTasks } from '@/lib/tasks'

export default async function Page() {
  const tasks = await getTasks()
  // TaskCard はここ(サーバ)で描画し、Client Component には結果を渡す
  const items = tasks.map((task) => ({
    id: task.id,
    status: task.status,
    title: task.title,
    card: <TaskCard key={task.id} task={task} />,
  }))

  return (
    <>
      <h1 className="page-title">書き方3: 絞り込みだけ Client Component</h1>
      <TaskFilter items={items} />
    </>
  )
}
