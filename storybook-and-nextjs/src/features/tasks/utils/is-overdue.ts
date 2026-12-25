import type { Task } from '../types/task'

export function isOverdue(task: Task) {
  const today = new Date().toLocaleDateString('sv-SE')
  return task.dueDate !== null && task.dueDate < today && task.status !== 'done'
}
