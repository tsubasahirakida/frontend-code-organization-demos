'use client'

import { useActionState } from 'react'
import { createTask } from '@/lib/actions'
import type { FormState } from '@/types/task'
import { Button } from '@/components/atoms/Button'
import { ErrorMessage } from '@/components/atoms/ErrorMessage'
import { Select } from '@/components/molecules/Select'
import { TextField } from '@/components/molecules/TextField'

const initialState: FormState = {
  error: null,
  title: '',
  dueDate: '',
  priority: 'medium',
  labels: '',
}

export function TaskForm() {
  const [state, formAction, isPending] = useActionState(createTask, initialState)

  return (
    <form action={formAction} className="card form">
      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}
      <TextField
        label="タイトル"
        type="text"
        name="title"
        required
        maxLength={50}
        defaultValue={state.title}
      />
      <TextField label="期限" type="date" name="dueDate" defaultValue={state.dueDate} />
      <Select label="優先度" name="priority" key={state.priority} defaultValue={state.priority}>
        <option value="low">低</option>
        <option value="medium">中</option>
        <option value="high">高</option>
      </Select>
      <TextField
        label="ラベル(カンマか読点で区切る)"
        type="text"
        name="labels"
        defaultValue={state.labels}
      />
      <Button type="submit" variant="primary" disabled={isPending}>
        {isPending ? '追加しています...' : '追加する'}
      </Button>
    </form>
  )
}
