// story 用の代わり。next/server を読み込まない
export async function getTasks() {
  return [
    { id: '1', title: '代わりのタスク', status: 'todo', priority: 'medium', dueDate: null, labels: [], createdAt: '2026-01-05T09:00:00Z' },
  ]
}

export async function getTask() {
  return (await getTasks())[0]
}

export function insertTask() {}

export function updateTaskStatus() {}
