'use client'

import { debounce, useQueryStates } from 'nuqs'
import { useTransition } from 'react'
import { filterParsers, filterUrlKeys } from '../utils/filter'
import { FilterBar } from './filter-bar'

export function UrlFilterBar({ labels }: { labels: string[] }) {
  const [isPending, startTransition] = useTransition()
  const [filter, setFilter] = useQueryStates(filterParsers, {
    urlKeys: filterUrlKeys,
    // false にすると、URL の変更をサーバに知らせる
    shallow: false,
    startTransition,
  })

  return (
    <div aria-busy={isPending}>
      <FilterBar
        status={filter.status}
        onStatusChange={(status) => setFilter({ status })}
        keyword={filter.keyword}
        // 入力欄の値はすぐ変わり、URL の書き換えだけが間引かれる
        onKeywordChange={(keyword) =>
          setFilter({ keyword }, { limitUrlUpdates: keyword === '' ? undefined : debounce(300) })
        }
        labels={labels}
        label={filter.label}
        onLabelChange={(label) => setFilter({ label })}
      />
    </div>
  )
}
