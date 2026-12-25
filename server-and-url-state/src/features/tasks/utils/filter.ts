import { createLoader, createSerializer, type inferParserType, parseAsString, parseAsStringLiteral } from 'nuqs/server'
import type { Task } from '../types/task'

const STATUS_FILTERS = ['all', 'todo', 'doing', 'done'] as const

// 値の型、既定値、知らない値の扱いを、1か所で宣言する
export const filterParsers = {
  status: parseAsStringLiteral(STATUS_FILTERS).withDefault('all'),
  keyword: parseAsString.withDefault(''),
  // 空文字は「すべてのラベル」
  label: parseAsString.withDefault(''),
}

export const filterUrlKeys = { keyword: 'q' }

export const loadFilter = createLoader(filterParsers, { urlKeys: filterUrlKeys })
export const toQuery = createSerializer(filterParsers, { urlKeys: filterUrlKeys })

export type Filter = inferParserType<typeof filterParsers>
export type StatusFilter = Filter['status']

export function filterTasks(tasks: Task[], { status, keyword, label }: Filter) {
  return tasks.filter(
    (task) =>
      (status === 'all' || task.status === status) &&
      task.title.includes(keyword) &&
      (label === '' || task.labels.includes(label)),
  )
}
