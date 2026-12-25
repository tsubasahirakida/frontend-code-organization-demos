import type { Task } from '@/entities/task'

// 絞り込みの選択肢にする、使われているラベルの一覧
export function collectLabels(tasks: Task[]) {
  return [...new Set(tasks.flatMap((task) => task.labels))]
}
