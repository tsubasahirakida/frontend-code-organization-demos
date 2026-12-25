import type { Task } from '../model/task'

export const STATUS_TEXT: Record<Task['status'], string> = {
  todo: '未着手',
  doing: '進行中',
  done: '完了',
}

export const PRIORITY_TEXT: Record<Task['priority'], string> = {
  low: '低',
  medium: '中',
  high: '高',
}
