import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Card } from '@/components/card'
import { changeStatus } from '@/features/tasks/api/actions'
import { getTask } from '@/features/tasks/api/tasks'
import { StatusButtons } from '@/features/tasks/components/status-buttons'
import { TaskBadges } from '@/features/tasks/components/task-badges'

export default async function Page({ params }: PageProps<'/tasks/[id]'>) {
  const { id } = await params
  const task = await getTask(id)
  if (!task) {
    notFound()
  }

  return (
    <>
      <Link href="/" className="mb-4 inline-block text-primary underline">
        一覧に戻る
      </Link>
      <Card>
        <h1 className="mb-4 text-page-title">{task.title}</h1>
        <TaskBadges task={task} />
      </Card>

      <h2 className="mt-6 mb-2 text-base/[normal] font-bold">状態を変える</h2>
      <StatusButtons task={task} action={changeStatus} />
    </>
  )
}
