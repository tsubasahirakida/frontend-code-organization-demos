import { Badge } from '@/components/Badge'

// Task の型を知らない。名前と件数を受け取って並べるだけ
type Props = {
  items: { name: string; count: number }[]
}

export function SummaryBar({ items }: Props) {
  return (
    <div className="card-meta">
      {items.map((item) => (
        <Badge key={item.name}>
          {item.name} {item.count}件
        </Badge>
      ))}
    </div>
  )
}
