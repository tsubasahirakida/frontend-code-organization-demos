'use client'

import { useLayoutEffect, useSyncExternalStore } from 'react'
import { Select } from './select'
import { applyTheme, readTheme, saveTheme, type Theme } from './theme'

// このタブで変えたときに、もう一度読み直すための仕組み
const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  // 別のタブで変えたときは storage イベントが来る
  window.addEventListener('storage', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onChange)
  }
}

// サーバは保存された選択を知らないので、system として描画する
function getServerTheme(): Theme {
  return 'system'
}

export function ThemeSelect() {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerTheme)

  // 描画の前に <html> へ反映する。保存された値は、state ではなく毎回 localStorage から読む
  useLayoutEffect(() => {
    applyTheme(readTheme())
  }, [theme])

  return (
    <Select
      aria-label="配色"
      value={theme}
      onChange={(e) => {
        const next = e.target.value as Theme
        saveTheme(next)
        applyTheme(next)
        for (const listener of listeners) listener()
      }}
    >
      <option value="system">OS に合わせる</option>
      <option value="light">ライト</option>
      <option value="dark">ダーク</option>
    </Select>
  )
}
