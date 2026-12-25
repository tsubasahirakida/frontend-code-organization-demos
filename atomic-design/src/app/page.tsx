import { FilterableTaskList } from '@/components/organisms/FilterableTaskList'
import { ListTemplate } from '@/components/templates/ListTemplate'
import { getTasks } from '@/lib/tasks'

export default async function Page() {
  const tasks = await getTasks()

  return (
    <ListTemplate title="タスク一覧">
      <FilterableTaskList tasks={tasks} />
    </ListTemplate>
  )
}
