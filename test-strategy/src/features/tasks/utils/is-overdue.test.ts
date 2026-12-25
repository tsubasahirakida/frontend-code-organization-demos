import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { Task } from '../types/task'
import { isOverdue } from './is-overdue'

const task: Task = {
  id: 'test',
  title: '請求書の書式を直す',
  status: 'todo',
  priority: 'medium',
  dueDate: null,
  labels: [],
  createdAt: '2026-01-05T09:00:00Z',
}

// 「今日」を 2026-03-10 に固定する。実行する日で結果が変わらないようにする
beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-03-10T12:00:00'))
})
afterEach(() => {
  vi.useRealTimers()
})

test('期限が昨日なら、期限切れ', () => {
  expect(isOverdue({ ...task, dueDate: '2026-03-09' })).toBe(true)
})

test('期限が今日なら、期限切れではない', () => {
  expect(isOverdue({ ...task, dueDate: '2026-03-10' })).toBe(false)
})

test('完了していれば、期限を過ぎていても期限切れではない', () => {
  expect(isOverdue({ ...task, dueDate: '2026-03-09', status: 'done' })).toBe(false)
})

test('期限がなければ、期限切れではない', () => {
  expect(isOverdue(task)).toBe(false)
})
