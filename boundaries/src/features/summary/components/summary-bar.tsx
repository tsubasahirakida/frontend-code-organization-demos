import { Badge } from '@/components/badge'

// Task の型を知らない。名前と件数を受け取って並べるだけ
type Props = {
  items: { name: string; count: number }[]
}

export function SummaryBar({ items }: Props) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <Badge key={item.name}>
          {item.name} {item.count}件
        </Badge>
      ))}
    </div>
  )
}
