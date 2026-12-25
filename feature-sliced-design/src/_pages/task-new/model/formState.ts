import type { Task } from '@/entities/task'

export type FormState = {
  error: string | null
  title: string
  dueDate: string
  priority: Task['priority']
  labels: string
}
