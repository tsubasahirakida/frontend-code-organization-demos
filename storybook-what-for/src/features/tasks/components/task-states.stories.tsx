import { Button } from '@/components/button'
import { ErrorMessage } from '@/components/error-message'
import preview from '../../../../.storybook/preview'
import type { Task } from '../types/task'
import { TaskCard } from './task-card'
import { TaskList } from './task-list'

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

// 5つの状態を見比べるために、1ファイルにまとめている(ふだんはコンポーネントごとに分ける)
const meta = preview.meta({
  title: '状態の見本',
})

export const Empty = meta.story({
  name: '一覧が0件',
  render: () => <TaskList tasks={[]} />,
})

export const LongTitle = meta.story({
  name: 'タイトルが長い',
  render: () => (
    <ul>
      <TaskCard task={{ ...task, title: longTitle }} />
    </ul>
  ),
})

export const Overdue = meta.story({
  name: '期限切れ',
  render: () => (
    <ul>
      <TaskCard task={{ ...task, dueDate: '2026-01-10' }} />
    </ul>
  ),
})

export const Pending = meta.story({
  name: '送信中',
  render: () => (
    <Button type="submit" variant="primary" disabled>
      追加しています...
    </Button>
  ),
})

export const ValidationError = meta.story({
  name: '検証エラー',
  render: () => <ErrorMessage>タイトルを入力してください</ErrorMessage>,
})
