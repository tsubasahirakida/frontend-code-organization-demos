import type { ReactNode } from 'react'

type Props = {
  as?: 'div' | 'li'
  children: ReactNode
}

export function Card({ as: Tag = 'div', children }: Props) {
  return <Tag className="card">{children}</Tag>
}
