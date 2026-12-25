export type Task = {
  id: string
  title: string
  status: 'todo' | 'doing' | 'done'
  priority: 'low' | 'medium' | 'high'
  dueDate: string | null
  createdAt: string
}

export type FormState = {
  error: string | null
  title: string
  dueDate: string
  priority: Task['priority']
}
