'use client'

import { useQuery } from '@tanstack/react-query'
import { TaskList } from '@/features/tasks/components/task-list'
import type { Task } from '@/features/tasks/types/task'

async function fetchTasks(): Promise<Task[]> {
  const response = await fetch('/api/tasks')
  if (!response.ok) {
    throw new Error('タスクを取得できませんでした')
  }
  return response.json()
}

export function LiveTaskList({ initialTasks }: { initialTasks: Task[] }) {
  const { data } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
    // 最初の表示は、Server Component が取った値を使う
    initialData: initialTasks,
    refetchInterval: 5000,
  })

  return <TaskList tasks={data} query="" />
}
