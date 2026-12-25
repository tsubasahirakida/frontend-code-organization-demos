import Link from 'next/link'
import { TaskForm } from '@/features/tasks/components/task-form'

export default function Page() {
  return (
    <>
      <Link href="/" className="mb-4 inline-block text-blue-600 underline">
        一覧に戻る
      </Link>
      <h1 className="mb-4 text-2xl/[normal] font-bold">タスクを追加</h1>
      <TaskForm />
    </>
  )
}
