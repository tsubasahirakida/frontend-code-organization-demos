import './summary.css'

type Props = {
  items: { name: string; count: number }[]
}

export function SummaryBar({ items }: Props) {
  return (
    <div className="summary">
      {items.map(({ name, count }) => (
        <div key={name} className="card">
          <span className="card-title">{name}</span>
          {count}件
        </div>
      ))}
    </div>
  )
}
