'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { insertTask } from '@/entities/task'
import type { FormState } from '../model/formState'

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
