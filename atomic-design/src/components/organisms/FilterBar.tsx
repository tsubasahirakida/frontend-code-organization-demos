import type { StatusFilter } from '@/hooks/useTaskFilter'
import { STATUS_TEXT } from '@/lib/taskText'
import { Button } from '@/components/atoms/Button'
import { Select } from '@/components/molecules/Select'
import { TextField } from '@/components/molecules/TextField'

const STATUS_OPTIONS: { value: StatusFilter; text: string }[] = [
  { value: 'all', text: 'すべて' },
  { value: 'todo', text: STATUS_TEXT.todo },
  { value: 'doing', text: STATUS_TEXT.doing },
  { value: 'done', text: STATUS_TEXT.done },
]

type Props = {
  status: StatusFilter
  onStatusChange: (status: StatusFilter) => void
  keyword: string
  onKeywordChange: (keyword: string) => void
  labels: string[]
  label: string
  onLabelChange: (label: string) => void
}

export function FilterBar({
  status,
  onStatusChange,
  keyword,
  onKeywordChange,
  labels,
  label,
  onLabelChange,
}: Props) {
  return (
    <div className="filter-bar">
      {STATUS_OPTIONS.map((option) => (
        <Button
          key={option.value}
          variant={status === option.value ? 'primary' : 'default'}
          onClick={() => onStatusChange(option.value)}
        >
          {option.text}
        </Button>
      ))}
      <TextField
        type="search"
        placeholder="キーワードで絞り込む"
        aria-label="キーワード"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
      <Select aria-label="ラベル" value={label} onChange={(e) => onLabelChange(e.target.value)}>
        <option value="">すべてのラベル</option>
        {labels.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </Select>
    </div>
  )
}
