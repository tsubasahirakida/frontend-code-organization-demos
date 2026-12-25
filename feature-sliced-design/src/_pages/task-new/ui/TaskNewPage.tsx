import Link from 'next/link'
import { TaskForm } from './TaskForm'

export function TaskNewPage() {
  return (
    <>
      <Link href="/" className="back-link">
        一覧に戻る
      </Link>
      <h1 className="page-title">タスクを追加</h1>
      <TaskForm />
    </>
  )
}
