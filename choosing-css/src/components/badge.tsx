import type { ReactNode } from 'react'

// 色の名前。共有のコンポーネントは features/ の型を import しない
type Tone = 'todo' | 'doing' | 'done' | 'low' | 'medium' | 'high' | 'overdue'

const tones: Record<Tone, string> = {
  todo: 'bg-gray-100 text-gray-700',
  doing: 'bg-blue-100 text-blue-600',
  done: 'bg-green-100 text-green-700',
  low: 'border border-gray-300 text-gray-500',
  medium: 'border border-amber-700 text-amber-700',
  high: 'border border-red-600 text-red-600',
  overdue: 'bg-red-600 text-white',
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
