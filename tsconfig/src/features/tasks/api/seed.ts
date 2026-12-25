import type { Task } from '../types/task.ts'

// 初期データ。アプリ(tasks.ts)と scripts/ の両方から読むので、next/server に依存しないファイルに置く
export const seedTasks: Task[] = [
  { id: '1', title: '請求書の書式を直す', status: 'todo', priority: 'high', dueDate: '2026-12-18', labels: ['経理'], createdAt: '2026-12-01T09:00:00Z' },
  { id: '2', title: '定例会議の議事録を共有する', status: 'done', priority: 'low', dueDate: '2026-12-10', labels: ['会議'], createdAt: '2026-12-02T09:00:00Z' },
  { id: '3', title: '新しいメンバー向けに、開発環境の作り方と申請の手順をまとめた資料を更新する', status: 'doing', priority: 'medium', dueDate: '2027-06-30', labels: ['開発', '資料'], createdAt: '2026-12-03T09:00:00Z' },
  { id: '4', title: '問い合わせフォームの文言を確認する', status: 'todo', priority: 'medium', dueDate: null, labels: [], createdAt: '2026-12-04T09:00:00Z' },
  { id: '5', title: '依存パッケージを更新する', status: 'doing', priority: 'high', dueDate: '2026-12-22', labels: ['開発'], createdAt: '2026-12-05T09:00:00Z' },
  { id: '6', title: '備品の棚卸し', status: 'todo', priority: 'low', dueDate: '2027-09-30', labels: ['総務'], createdAt: '2026-12-08T09:00:00Z' },
  { id: '7', title: 'バックアップの復元を試す', status: 'todo', priority: 'high', dueDate: '2027-03-31', labels: ['開発'], createdAt: '2026-12-09T09:00:00Z' },
  { id: '8', title: '古いブランチを削除する', status: 'done', priority: 'low', dueDate: null, labels: [], createdAt: '2026-12-11T09:00:00Z' },
]
