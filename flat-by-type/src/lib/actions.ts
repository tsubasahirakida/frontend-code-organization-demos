'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { insertTask, updateTaskStatus, type Task } from './tasks'

export type FormState = {
  error: string | null
  title: string
  dueDate: string
  priority: Task['priority']
}

export async function createTask(_prevState: FormState, formData: FormData): Promise<FormState> {
  const title = String(formData.get('title') ?? '').trim()
  const dueDate = String(formData.get('dueDate') ?? '')
  const priorityValue = formData.get('priority')
  const priority = priorityValue === 'low' || priorityValue === 'high' ? priorityValue : 'medium'

  if (title === '') {
    return { error: 'タイトルを入力してください', title, dueDate, priority }
  }
  if (title.length > 50) {
    return { error: 'タイトルは50字以内で入力してください', title, dueDate, priority }
  }

  insertTask({ title, priority, dueDate: dueDate || null })
  revalidatePath('/')
  redirect('/')
}

export async function changeStatus(id: string, status: Task['status']) {
  if (status !== 'todo' && status !== 'doing' && status !== 'done') {
    return
  }
  updateTaskStatus(id, status)
  revalidatePath('/')
  revalidatePath(`/tasks/${id}`)
}
