'use client'

// 書き方3: 絞り込みだけを Client Component にする。カードはサーバで描画したものを受け取る
import type { ReactNode } from 'react'
import { useTaskFilter } from '@/hooks/useTaskFilter'
import type { Task } from '@/types/task'
import { EmptyState } from './EmptyState'
import { FilterBar } from './FilterBar'

export type FilterItem = Pick<Task, 'id' | 'status' | 'title'> & {
  card: ReactNode
}

export function TaskFilter({ items }: { items: FilterItem[] }) {
  const { status, setStatus, keyword, setKeyword, filteredTasks } = useTaskFilter(items)

  return (
    <>
      <FilterBar
        status={status}
        onStatusChange={setStatus}
        keyword={keyword}
        onKeywordChange={setKeyword}
      />
      {filteredTasks.length === 0 ? (
        <EmptyState>該当するタスクはありません</EmptyState>
      ) : (
        <ul className="task-list">{filteredTasks.map((item) => item.card)}</ul>
      )}
    </>
  )
}
