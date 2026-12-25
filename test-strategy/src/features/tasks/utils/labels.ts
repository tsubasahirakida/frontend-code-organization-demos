import type { Task } from '../types/task'

export const MAX_LABELS = 5
export const MAX_LABEL_LENGTH = 20

// 「経理、 急ぎ,経理,」のような入力を ['経理', '急ぎ'] にする
export function parseLabels(value: string) {
  const labels = value
    .split(/[,、]/)
    .map((label) => label.trim())
    .filter((label) => label !== '')
  return [...new Set(labels)]
}

// 絞り込みの選択肢にする、使われているラベルの一覧
export function collectLabels(tasks: Task[]) {
  return [...new Set(tasks.flatMap((task) => task.labels))]
}
