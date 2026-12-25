import { Button } from '@/components/button'
import { ErrorMessage } from '@/components/error-message'
import { TaskCard } from '@/features/tasks/components/task-card'
import { TaskList } from '@/features/tasks/components/task-list'
import type { Task } from '@/features/tasks/types/task'

// 状態を並べて見るための、手作りのページ(実験用。あとで消す)
const task: Task = {
  id: 'sample',
  title: '請求書の書式を直す',
  status: 'todo',
  priority: 'medium',
  dueDate: null,
  labels: [],
  createdAt: '2026-01-05T09:00:00Z',
}

// タイトルは50字まで。上限の長さで確かめる
const longTitle = '長いタイトルの表示を確かめる'.repeat(4).slice(0, 50)

export default function Page() {
  return (
    <>
      <h1 className="mb-4 text-page-title">状態の見本</h1>

      <section id="empty">
        <h2>一覧が0件</h2>
        <TaskList tasks={[]} />
      </section>

      <section id="long-title">
        <h2>タイトルが長い</h2>
        <ul>
          <TaskCard task={{ ...task, title: longTitle }} />
        </ul>
      </section>

      <section id="overdue">
        <h2>期限切れ</h2>
        <ul>
          <TaskCard task={{ ...task, dueDate: '2026-01-10' }} />
        </ul>
      </section>

      <section id="pending">
        <h2>送信中</h2>
        <Button type="submit" variant="primary" disabled>
          追加しています...
        </Button>
      </section>

      <section id="error">
        <h2>検証エラー</h2>
        <ErrorMessage>タイトルを入力してください</ErrorMessage>
      </section>
    </>
  )
}
