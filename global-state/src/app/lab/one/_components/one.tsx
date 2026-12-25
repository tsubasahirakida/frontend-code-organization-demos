'use client'

import { createContext, type ReactNode, useContext, useMemo, useState } from 'react'
import { countRender } from '../../_components/count-render'

// 1つの Context に、値も関数もまとめて入れる
type Value = {
  message: string
  length: number
  notify: (message: string) => void
  setLength: (length: number) => void
}

const Context = createContext<Value | null>(null)
const useValue = () => useContext(Context)!

export function Provider({ children }: { children: ReactNode }) {
  const [message, notify] = useState('')
  const [length, setLength] = useState(0)
  // useMemo を付けても、どれか1つが変われば値は新しくなる
  const value = useMemo(() => ({ message, length, notify, setLength }), [message, length])
  return <Context value={value}>{children}</Context>
}

export function Toast() {
  countRender('Toast')
  const { message } = useValue()
  return <p>通知: {message}</p>
}

export function NotifyButton() {
  countRender('NotifyButton')
  const { notify } = useValue()
  return (
    <button type="button" onClick={() => notify('保存しました')}>
      通知する
    </button>
  )
}

export function DraftInput() {
  countRender('DraftInput')
  const { setLength } = useValue()
  return <input aria-label="下書き" onChange={(e) => setLength(e.target.value.length)} />
}

export function CharCount() {
  countRender('CharCount')
  const { length } = useValue()
  return <p>{length}字</p>
}
