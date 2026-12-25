export type Task = {
  id: string
  title: string
  status: 'todo' | 'doing' | 'done'
  priority: 'low' | 'medium' | 'high'
  dueDate: string | null
  labels: string[]
  createdAt: string
}
