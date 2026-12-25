import type { StatusFilter } from '@/hooks/useTaskFilter'
import { STATUS_TEXT } from '@/lib/taskText'
import { Button } from '@/components/atoms/Button'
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
}

export function FilterBar({ status, onStatusChange, keyword, onKeywordChange }: Props) {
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
    </div>
  )
}
