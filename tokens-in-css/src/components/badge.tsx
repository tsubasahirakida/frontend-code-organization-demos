import type { ReactNode } from 'react'

// 色の名前。共有のコンポーネントは features/ の型を import しない
type Tone = 'todo' | 'doing' | 'done' | 'low' | 'medium' | 'high' | 'overdue'

const tones: Record<Tone, string> = {
  todo: 'bg-subtle text-foreground',
  doing: 'bg-primary-subtle text-primary',
  done: 'bg-success-subtle text-success',
  low: 'border border-line text-muted',
  medium: 'border border-warning text-warning',
  high: 'border border-danger text-danger',
  overdue: 'bg-danger text-on-danger',
}

type Props = {
  // 省くと色の付かないバッジになる(ラベルに使う)
  tone?: Tone
  children: ReactNode
}

export function Badge({ tone, children }: Props) {
  const color = tone ? tones[tone] : ''
  return <span className={`rounded-full px-2 py-0.5 text-xs/[normal] ${color}`}>{children}</span>
}
