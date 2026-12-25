'use client'

import { createContext, type ReactNode, useContext, useState } from 'react'
import { createStore, type StoreApi, useStore } from 'zustand'
import { countRender } from '../../_components/count-render'

type State = {
  message: string
  length: number
  notify: (message: string) => void
  setLength: (length: number) => void
}

const StoreContext = createContext<StoreApi<State> | null>(null)

// ストアは Provider の中で作る。モジュールの変数にしない
export function Provider({ children }: { children: ReactNode }) {
  const [store] = useState(() =>
    createStore<State>()((set) => ({
      message: '',
      length: 0,
      notify: (message) => set({ message }),
      setLength: (length) => set({ length }),
    })),
  )
  return <StoreContext value={store}>{children}</StoreContext>
}

function useLabStore<T>(selector: (state: State) => T) {
  return useStore(useContext(StoreContext)!, selector)
}

export function Toast() {
  countRender('Toast')
  const message = useLabStore((state) => state.message)
  return <p>通知: {message}</p>
}

export function NotifyButton() {
  countRender('NotifyButton')
  const notify = useLabStore((state) => state.notify)
  return (
    <button type="button" onClick={() => notify('保存しました')}>
      通知する
    </button>
  )
}

export function DraftInput() {
  countRender('DraftInput')
  const setLength = useLabStore((state) => state.setLength)
  return <input aria-label="下書き" onChange={(e) => setLength(e.target.value.length)} />
}

export function CharCount() {
  countRender('CharCount')
  const length = useLabStore((state) => state.length)
  return <p>{length}字</p>
}
