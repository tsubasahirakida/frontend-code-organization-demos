import type { ReactNode } from 'react'

// form のように Card で包めない要素からも使えるように、クラスの並びを公開する
export const cardClass = 'rounded-lg border border-gray-300 bg-white p-4'

type Props = {
  as?: 'div' | 'li'
  children: ReactNode
}

export function Card({ as: Tag = 'div', children }: Props) {
  return <Tag className={cardClass}>{children}</Tag>
}
