'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useActionState, useEffect } from 'react'
import { Button } from '@/components/button'
import { cardClass } from '@/components/card'
import { ErrorMessage } from '@/components/error-message'
import { useNotify } from '@/components/notification'
import { Select } from '@/components/select'
import { TextField } from '@/components/text-field'
import { createTask } from '../api/actions'
import type { FormState } from '../types/task'

const initialState: FormState = {
  error: null,
  title: '',
  dueDate: '',
  priority: 'medium',
  labels: '',
  added: null,
}

export function TaskForm() {
  const router = useRouter()
  const notify = useNotify()
  // Server Action を直接渡す。JavaScript なしでも送信できる
  const [state, formAction, isPending] = useActionState(createTask, initialState)

  // 追加できたという結果が届いたら、通知を出して一覧へ移る
  useEffect(() => {
    if (state.added === null) return
    notify('タスクを追加しました')
    router.push('/')
  }, [state, notify, router])

  return (
    <form action={formAction} className={`${cardClass} grid gap-4`}>
      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}
      {/* JavaScript なしでは移動しないので、ここで結果を伝える */}
      {state.added !== null && (
        <p>
          「{state.added}」を追加しました。
          <Link href="/" className="underline">
            一覧へ
          </Link>
        </p>
      )}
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
