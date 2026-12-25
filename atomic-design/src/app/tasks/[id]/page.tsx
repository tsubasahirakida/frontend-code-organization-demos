import { notFound } from 'next/navigation'
import { StatusButtons } from '@/components/molecules/StatusButtons'
import { TaskBadges } from '@/components/molecules/TaskBadges'
import { DetailTemplate } from '@/components/templates/DetailTemplate'
import { getTask } from '@/lib/tasks'

export default async function Page({ params }: PageProps<'/tasks/[id]'>) {
  const { id } = await params
  const task = await getTask(id)
  if (!task) {
    notFound()
  }

  return (
    <DetailTemplate
      summary={
        <>
          <h1 className="page-title">{task.title}</h1>
          <TaskBadges task={task} />
        </>
      }
      actions={<StatusButtons task={task} />}
    />
  )
}
