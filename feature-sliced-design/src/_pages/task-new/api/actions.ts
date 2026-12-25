'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { insertTask } from '@/entities/task'
import type { FormState } from '../model/formState'
import { MAX_LABEL_LENGTH, MAX_LABELS, parseLabels } from '../model/parseLabels'

export async function createTask(_prevState: FormState, formData: FormData): Promise<FormState> {
  const title = String(formData.get('title') ?? '').trim()
  const dueDate = String(formData.get('dueDate') ?? '')
  const priorityValue = formData.get('priority')
  const priority = priorityValue === 'low' || priorityValue === 'high' ? priorityValue : 'medium'

  const labelsValue = String(formData.get('labels') ?? '')
  const labels = parseLabels(labelsValue)
  const values: Omit<FormState, 'error'> = { title, dueDate, priority, labels: labelsValue }

  if (title === '') {
    return { error: 'タイトルを入力してください', ...values }
  }
  if (title.length > 50) {
    return { error: 'タイトルは50字以内で入力してください', ...values }
  }
  if (labels.length > MAX_LABELS) {
    return { error: `ラベルは${MAX_LABELS}個以内にしてください`, ...values }
  }
  if (labels.some((label) => label.length > MAX_LABEL_LENGTH)) {
    return { error: `ラベルは1個${MAX_LABEL_LENGTH}字以内にしてください`, ...values }
  }

  insertTask({ title, priority, dueDate: dueDate || null, labels })
  revalidatePath('/')
  redirect('/')
}
