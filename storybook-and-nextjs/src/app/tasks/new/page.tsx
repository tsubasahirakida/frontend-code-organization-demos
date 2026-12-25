import Link from 'next/link'
import { createTask } from '@/features/tasks/api/actions'
import { TaskForm } from '@/features/tasks/components/task-form'

export default function Page() {
  return (
    <>
      <Link href="/" className="mb-4 inline-block text-primary underline">
        一覧に戻る
      </Link>
      <h1 className="mb-4 text-page-title">タスクを追加</h1>
      <TaskForm action={createTask} />
    </>
  )
}
