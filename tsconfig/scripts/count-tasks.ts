import { seedTasks } from '#src/features/tasks/api/seed.ts'
import { filterTasks } from '#src/features/tasks/utils/filter.ts'

// 初期データの件数を、状態ごとに出す
for (const status of ['todo', 'doing', 'done'] as const) {
  const tasks = filterTasks(seedTasks, { status, keyword: '', label: '' })
  console.log(`${status}: ${tasks.length}`)
}
console.log(`合計: ${seedTasks.length}`)
