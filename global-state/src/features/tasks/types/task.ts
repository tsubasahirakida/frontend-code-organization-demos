export type Task = {
  id: string
  title: string
  status: 'todo' | 'doing' | 'done'
  priority: 'low' | 'medium' | 'high'
  dueDate: string | null
  labels: string[]
  createdAt: string
}

export type FormState = {
  error: string | null
  title: string
  dueDate: string
  priority: Task['priority']
  labels: string
  // 追加できたときだけ、そのタイトルが入る
  added: string | null
}

export type StatusState = {
  // 変更できたときだけ、変更後の状態が入る
  changed: Task['status'] | null
}
