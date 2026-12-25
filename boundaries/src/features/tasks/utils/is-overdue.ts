import type { Task } from '../types/task'

export function isOverdue(task: Task) {
  const today = new Date().toLocaleDateString('sv-SE')
  return task.dueDate !== null && task.dueDate < today && task.status !== 'done'
}

export function isDueToday(task: Task) {
  return task.dueDate === new Date().toISOString().slice(0, 10)
}
