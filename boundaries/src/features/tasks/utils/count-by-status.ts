import type { Task } from '../types/task'
import { STATUS_TEXT } from './task-text'

const STATUSES: Task['status'][] = ['todo', 'doing', 'done']

export function countByStatus(tasks: Task[]) {
  return STATUSES.map((status) => ({
    name: STATUS_TEXT[status],
    count: tasks.filter((task) => task.status === status).length,
  }))
}
