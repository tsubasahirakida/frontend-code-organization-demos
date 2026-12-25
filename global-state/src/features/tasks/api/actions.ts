'use server'

import { revalidatePath } from 'next/cache'
import type { FormState, Task } from '../types/task'
import { MAX_LABEL_LENGTH, MAX_LABELS, parseLabels } from '../utils/labels'
import { insertTask, updateTaskStatus } from './tasks'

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
  // 通知を出してから移動したいので、移動はブラウザ側で行う
  return { error: null, ...values }
}

export async function changeStatus(id: string, status: Task['status']) {
  if (status !== 'todo' && status !== 'doing' && status !== 'done') {
    return
  }
  updateTaskStatus(id, status)
  revalidatePath('/')
  revalidatePath(`/tasks/${id}`)
}
