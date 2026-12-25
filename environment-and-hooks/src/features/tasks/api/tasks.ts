import { connection } from 'next/server'
import type { Task } from '../types/task'

// DB の代わりの配列。サーバを再起動すると、この初期データに戻る
const tasks: Task[] = [
  {
    id: '1',
    title: '請求書の書式を直す',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-12-18',
    labels: ['経理'],
    createdAt: '2026-12-01T09:00:00Z',
  },
  {
    id: '2',
    title: '定例会議の議事録を共有する',
    status: 'done',
    priority: 'low',
    dueDate: '2026-12-10',
    labels: ['会議'],
    createdAt: '2026-12-02T09:00:00Z',
  },
  {
    id: '3',
    title: '新しいメンバー向けに、開発環境の作り方と申請の手順をまとめた資料を更新する',
    status: 'doing',
    priority: 'medium',
    dueDate: '2027-06-30',
    labels: ['開発', '資料'],
    createdAt: '2026-12-03T09:00:00Z',
  },
  {
    id: '4',
    title: '問い合わせフォームの文言を確認する',
    status: 'todo',
    priority: 'medium',
    dueDate: null,
    labels: [],
    createdAt: '2026-12-04T09:00:00Z',
  },
  {
    id: '5',
    title: '依存パッケージを更新する',
    status: 'doing',
    priority: 'high',
    dueDate: '2026-12-22',
    labels: ['開発'],
    createdAt: '2026-12-05T09:00:00Z',
  },
  {
    id: '6',
    title: '備品の棚卸し',
    status: 'todo',
    priority: 'low',
    dueDate: '2027-09-30',
    labels: ['総務'],
    createdAt: '2026-12-08T09:00:00Z',
  },
  {
    id: '7',
    title: 'バックアップの復元を試す',
    status: 'todo',
    priority: 'high',
    dueDate: '2027-03-31',
    labels: ['開発'],
    createdAt: '2026-12-09T09:00:00Z',
  },
  {
    id: '8',
    title: '古いブランチを削除する',
    status: 'done',
    priority: 'low',
    dueDate: null,
    labels: [],
    createdAt: '2026-12-11T09:00:00Z',
  },
]

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getTasks() {
  // ビルド時ではなく、リクエストのたびに読む
  await connection()
  await sleep(300)
  return tasks
}

export async function getTask(id: string) {
  await connection()
  await sleep(300)
  return tasks.find((task) => task.id === id)
}

export function insertTask(input: Pick<Task, 'title' | 'priority' | 'dueDate' | 'labels'>) {
  tasks.push({
    ...input,
    id: crypto.randomUUID(),
    status: 'todo',
    createdAt: new Date().toISOString(),
  })
}

export function updateTaskStatus(id: string, status: Task['status']) {
  const task = tasks.find((task) => task.id === id)
  if (task) {
    task.status = status
  }
}
