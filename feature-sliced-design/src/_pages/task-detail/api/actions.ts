'use server'

import { revalidatePath } from 'next/cache'
import { updateTaskStatus, type Task } from '@/entities/task'

export async function changeStatus(id: string, status: Task['status']) {
  if (status !== 'todo' && status !== 'doing' && status !== 'done') {
    return
  }
  updateTaskStatus(id, status)
  revalidatePath('/')
  revalidatePath(`/tasks/${id}`)
}
