'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useOptimistic, useRef, useTransition } from 'react'
import { type Filter, toQuery } from '../utils/filter'
import { FilterBar } from './filter-bar'

const KEYWORD_DELAY_MS = 300

export function UrlFilterBar({ filter, labels }: { filter: Filter; labels: string[] }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  // サーバの応答を待つ間も、選んだ値を画面に出しておく
  const [current, setCurrent] = useOptimistic(filter)
  const inputRef = useRef<HTMLInputElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // 画面を離れたあとに URL を書き換えないようにする
  useEffect(() => () => clearTimeout(timer.current), [])

  // ヘッダーのリンクなどで URL が変わったら、入力欄も合わせる
  useEffect(() => {
    const input = inputRef.current
    if (input && document.activeElement !== input) {
      input.value = filter.keyword
    }
  }, [filter.keyword])

  function apply(patch: Partial<Filter>) {
    clearTimeout(timer.current)
    timer.current = undefined
    // 入力欄の今の値も一緒に書くので、間引き中のキーワードは失われない
    const next = { ...current, keyword: inputRef.current?.value ?? '', ...patch }
    startTransition(() => {
      setCurrent(next)
      // replace なので、キー入力のたびに履歴が増えない
      router.replace(`/${toQuery(next)}`, { scroll: false })
    })
  }

  return (
    <div aria-busy={isPending}>
      <FilterBar
        status={current.status}
        onStatusChange={(status) => apply({ status })}
        keywordRef={inputRef}
        defaultKeyword={filter.keyword}
        onKeywordChange={() => {
          clearTimeout(timer.current)
          timer.current = setTimeout(() => apply({}), KEYWORD_DELAY_MS)
        }}
        onKeywordBlur={() => {
          // 間引き中に入力欄を離れたら、すぐに書く。あとから押したリンクの移動を打ち消さないため
          if (timer.current !== undefined) apply({})
        }}
        labels={labels}
        label={current.label}
        onLabelChange={(label) => apply({ label })}
      />
    </div>
  )
}
