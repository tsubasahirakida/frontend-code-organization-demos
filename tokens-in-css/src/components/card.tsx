import type { ReactNode } from 'react'

// form のように Card で包めない要素からも使えるように、クラスの並びを公開する
export const cardClass = 'rounded-card border border-line bg-surface p-4'

type Props = {
  as?: 'div' | 'li'
  children: ReactNode
}

export function Card({ as: Tag = 'div', children }: Props) {
  return <Tag className={cardClass}>{children}</Tag>
}
