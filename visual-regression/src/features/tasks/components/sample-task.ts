import type { Task } from '../types/task'

// story で使う見本のタスク。各 story は、必要な項目だけを上書きする。
// 期限切れかどうかは今日の日付で決まるので、日付は十分に先か、過去にする
export const sampleTask: Task = {
  id: 'sample',
  title: '請求書の書式を直す',
  status: 'todo',
  priority: 'medium',
  dueDate: '2999-12-31',
  labels: [],
  createdAt: '2026-01-05T09:00:00Z',
}
