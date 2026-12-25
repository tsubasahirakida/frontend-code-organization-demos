'use client'

import { useActionState } from 'react'
import { Button } from '@/components/button'
import { cardClass } from '@/components/card'
import { ErrorMessage } from '@/components/error-message'
import { Select } from '@/components/select'
import { TextField } from '@/components/text-field'
import type { FormState } from '../types/task'

const initialState: FormState = {
  error: null,
  title: '',
  dueDate: '',
  priority: 'medium',
  labels: '',
}

type Props = {
  // Server Action は呼び出す側から受け取る。このファイルはサーバのコードを import しない
  action: (prevState: FormState, formData: FormData) => Promise<FormState>
}

export function TaskForm({ action }: Props) {
  const [state, formAction, isPending] = useActionState(action, initialState)

  return (
    <form action={formAction} className={`${cardClass} grid gap-4`}>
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
