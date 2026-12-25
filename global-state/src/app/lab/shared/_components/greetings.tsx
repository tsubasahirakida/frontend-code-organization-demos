'use client'

import { create } from 'zustand'

// 悪い例。モジュールの変数とストアを、描画の中で書き換える
let lastName = ''
const useNameStore = create<{ name: string }>()(() => ({ name: '' }))

export function Greetings({ name }: { name: string }) {
  if (name) {
    // 実験のために lint を止める。本来はこの行が react-hooks/globals で止まる
    // eslint-disable-next-line react-hooks/globals
    lastName = name
    useNameStore.setState({ name })
  }
  const fromHook = useNameStore((state) => state.name)

  return (
    <ul>
      <li>{`変数: ${lastName}`}</li>
      <li>{`hook: ${fromHook}`}</li>
      <li>{`getState: ${useNameStore.getState().name}`}</li>
    </ul>
  )
}
