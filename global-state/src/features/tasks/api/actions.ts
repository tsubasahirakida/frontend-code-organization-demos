'use server'

import { revalidatePath } from 'next/cache'
import type { FormState, StatusState, Task } from '../types/task'
import { MAX_LABEL_LENGTH, MAX_LABELS, parseLabels } from '../utils/labels'
import { insertTask, updateTaskStatus } from './tasks'

export async function createTask(_prevState: FormState, formData: FormData): Promise<FormState> {
  const title = String(formData.get('title') ?? '').trim()
  const dueDate = String(formData.get('dueDate') ?? '')
  const priorityValue = formData.get('priority')
  const priority: Task['priority'] =
    priorityValue === 'low' || priorityValue === 'high' ? priorityValue : 'medium'

  const labelsValue = String(formData.get('labels') ?? '')
  const labels = parseLabels(labelsValue)
  // エラーのときは、入力した値をフォームに戻す
  const values = { title, dueDate, priority, labels: labelsValue, added: null }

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
  // redirect せず、追加できたことを返す。通知と移動はブラウザ側で行う
  return { error: null, title: '', dueDate: '', priority: 'medium', labels: '', added: title }
}

export async function changeStatus(
  _prevState: StatusState,
  formData: FormData,
): Promise<StatusState> {
  const id = String(formData.get('id'))
  // 押されたボタンの name と value が、formData に入る
  const status = formData.get('status')
  if (status !== 'todo' && status !== 'doing' && status !== 'done') {
    return { changed: null }
  }
  updateTaskStatus(id, status)
  revalidatePath('/')
  revalidatePath(`/tasks/${id}`)
  return { changed: status }
}
