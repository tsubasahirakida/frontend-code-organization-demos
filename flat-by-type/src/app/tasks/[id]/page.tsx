import Link from 'next/link'
import { notFound } from 'next/navigation'
import { changeStatus } from '@/lib/actions'
import { getTask } from '@/lib/tasks'

export default async function Page({ params }: PageProps<'/tasks/[id]'>) {
  const { id } = await params
  const task = await getTask(id)
  if (!task) {
    notFound()
  }

  const today = new Date().toLocaleDateString('sv-SE')

  return (
    <>
      <Link href="/" className="back-link">
        一覧に戻る
      </Link>
      <div className="card">
        <h1 className="page-title">{task.title}</h1>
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
      </div>

      <h2 className="section-title">状態を変える</h2>
      <div className="button-group">
        <form action={changeStatus.bind(null, task.id, 'todo')}>
          <button type="submit" className="button" disabled={task.status === 'todo'}>
            未着手にする
          </button>
        </form>
        <form action={changeStatus.bind(null, task.id, 'doing')}>
          <button type="submit" className="button" disabled={task.status === 'doing'}>
            進行中にする
          </button>
        </form>
        <form action={changeStatus.bind(null, task.id, 'done')}>
          <button type="submit" className="button" disabled={task.status === 'done'}>
            完了にする
          </button>
        </form>
      </div>
    </>
  )
}
