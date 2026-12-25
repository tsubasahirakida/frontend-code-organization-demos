import { connection } from 'next/server'
import type { Task } from '../types/task'
import { seedTasks } from './seed'

// DB の代わりの配列。サーバを再起動すると、この初期データに戻る
const tasks: Task[] = [...seedTasks]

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
