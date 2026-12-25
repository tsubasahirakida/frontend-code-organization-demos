import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Card } from '@/components/Card'
import { TaskBadges } from '@/components/TaskBadges'
import { getTask } from '@/lib/tasks'
import { StatusButtons } from './_components/StatusButtons'

export default async function Page({ params }: PageProps<'/tasks/[id]'>) {
  const { id } = await params
  const task = await getTask(id)
  if (!task) {
    notFound()
  }

  return (
    <>
      <Link href="/" className="back-link">
        一覧に戻る
      </Link>
      <Card>
        <h1 className="page-title">{task.title}</h1>
        <TaskBadges task={task} />
      </Card>

      <h2 className="section-title">状態を変える</h2>
      <StatusButtons task={task} />
    </>
  )
}
