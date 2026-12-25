import { TaskForm } from '@/components/organisms/TaskForm'
import { FormTemplate } from '@/components/templates/FormTemplate'

export default function Page() {
  return (
    <FormTemplate title="タスクを追加">
      <TaskForm />
    </FormTemplate>
  )
}
