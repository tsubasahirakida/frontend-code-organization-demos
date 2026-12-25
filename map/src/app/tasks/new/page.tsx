'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { createTask, type FormState } from '@/lib/actions'

const initialState: FormState = {
  error: null,
  title: '',
  dueDate: '',
  priority: 'medium',
}

export default function Page() {
  const [state, formAction, isPending] = useActionState(createTask, initialState)

  return (
    <>
      <Link href="/" className="back-link">
        一覧に戻る
      </Link>
      <h1 className="page-title">タスクを追加</h1>
      <form action={formAction} className="card form">
        {state.error && (
          <p className="error-message" role="alert">
            {state.error}
          </p>
        )}
        <label className="field">
          タイトル
          <input
            type="text"
            name="title"
            className="input"
            required
            maxLength={50}
            defaultValue={state.title}
          />
        </label>
        <label className="field">
          期限
          <input type="date" name="dueDate" className="input" defaultValue={state.dueDate} />
        </label>
        <label className="field">
          優先度
          <select name="priority" className="input" key={state.priority} defaultValue={state.priority}>
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </label>
        <button type="submit" className="button button-primary" disabled={isPending}>
          {isPending ? '追加しています...' : '追加する'}
        </button>
      </form>
    </>
  )
}
