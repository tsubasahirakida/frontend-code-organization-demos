import type { Task } from '../types/task.ts'

export type StatusFilter = 'all' | Task['status']

export type Filter = {
  status: StatusFilter
  keyword: string
  // 空文字は「すべてのラベル」
  label: string
}

type SearchParams = Record<string, string | string[] | undefined>

// URL は利用者が自由に書けるので、知らない値は既定値にする
export function parseFilter(params: SearchParams): Filter {
  const { status, q, label } = params
  return {
    status: status === 'todo' || status === 'doing' || status === 'done' ? status : 'all',
    keyword: typeof q === 'string' ? q : '',
    label: typeof label === 'string' ? label : '',
  }
}

// 既定値は URL に書かない
export function toQuery({ status, keyword, label }: Filter) {
  const params = new URLSearchParams()
  if (status !== 'all') params.set('status', status)
  if (keyword !== '') params.set('q', keyword)
  if (label !== '') params.set('label', label)
  const query = params.toString()
  return query === '' ? '' : `?${query}`
}

export function filterTasks(tasks: Task[], { status, keyword, label }: Filter) {
  return tasks.filter(
    (task) =>
      (status === 'all' || task.status === status) &&
      task.title.includes(keyword) &&
      (label === '' || task.labels.includes(label)),
  )
}
