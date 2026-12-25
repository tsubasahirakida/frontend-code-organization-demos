import type { ReactNode } from 'react'

// 色の名前。共有のコンポーネントは features/ の型を import しない
type Tone = 'todo' | 'doing' | 'done' | 'low' | 'medium' | 'high' | 'overdue'

type Props = {
  // 省くと色の付かないバッジになる(ラベルに使う)
  tone?: Tone
  children: ReactNode
}

export function Badge({ tone, children }: Props) {
  return <span className={tone ? `badge badge-${tone}` : 'badge'}>{children}</span>
}
