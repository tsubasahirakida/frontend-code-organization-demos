'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Task } from '@/lib/tasks'

export default function TaskList({ tasks }: { tasks: Task[] }) {
  const [status, setStatus] = useState<'all' | Task['status']>('all')
  const [keyword, setKeyword] = useState('')

  const today = new Date().toLocaleDateString('sv-SE')
  const filteredTasks = tasks.filter(
    (task) => (status === 'all' || task.status === status) && task.title.includes(keyword),
  )

  return (
    <>
      <div className="filter-bar">
        <button
          type="button"
          className={status === 'all' ? 'button button-primary' : 'button'}
          onClick={() => setStatus('all')}
        >
          すべて
        </button>
        <button
          type="button"
          className={status === 'todo' ? 'button button-primary' : 'button'}
          onClick={() => setStatus('todo')}
        >
          未着手
        </button>
        <button
          type="button"
          className={status === 'doing' ? 'button button-primary' : 'button'}
          onClick={() => setStatus('doing')}
        >
          進行中
        </button>
        <button
          type="button"
          className={status === 'done' ? 'button button-primary' : 'button'}
          onClick={() => setStatus('done')}
        >
          完了
        </button>
        <input
          type="search"
          className="input"
          placeholder="キーワードで絞り込む"
          aria-label="キーワード"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty">該当するタスクはありません</p>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <li key={task.id} className="card">
              <Link href={`/tasks/${task.id}`} className="card-title">
                {task.title}
              </Link>
              <div className="card-meta">
                <span className={`badge badge-${task.status}`}>
                  {task.status === 'todo' ? '未着手' : task.status === 'doing' ? '進行中' : '完了'}
                </span>
                <span className={`badge badge-${task.priority}`}>
                  優先度 {task.priority === 'low' ? '低' : task.priority === 'medium' ? '中' : '高'}
                </span>
                {task.dueDate && <span className="due-date">期限 {task.dueDate}</span>}
                {task.dueDate && task.dueDate < today && task.status !== 'done' && (
                  <span className="badge badge-overdue">期限切れ</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
