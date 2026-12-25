import type { Ref } from 'react'
import { Button } from '@/components/button'
import { Select } from '@/components/select'
import { TextField } from '@/components/text-field'
import type { StatusFilter } from '../utils/filter'
import { STATUS_TEXT } from '../utils/task-text'

const STATUS_OPTIONS: { value: StatusFilter; text: string }[] = [
  { value: 'all', text: 'すべて' },
  { value: 'todo', text: STATUS_TEXT.todo },
  { value: 'doing', text: STATUS_TEXT.doing },
  { value: 'done', text: STATUS_TEXT.done },
]

type Props = {
  status: StatusFilter
  onStatusChange: (status: StatusFilter) => void
  keywordRef: Ref<HTMLInputElement>
  defaultKeyword: string
  onKeywordChange: () => void
  onKeywordBlur: () => void
  labels: string[]
  label: string
  onLabelChange: (label: string) => void
}

export function FilterBar({
  status,
  onStatusChange,
  keywordRef,
  defaultKeyword,
  onKeywordChange,
  onKeywordBlur,
  labels,
  label,
  onLabelChange,
}: Props) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {STATUS_OPTIONS.map((option) => (
        <Button
          key={option.value}
          variant={status === option.value ? 'primary' : 'secondary'}
          onClick={() => onStatusChange(option.value)}
        >
          {option.text}
        </Button>
      ))}
      <TextField
        ref={keywordRef}
        type="search"
        placeholder="キーワードで絞り込む"
        aria-label="キーワード"
        defaultValue={defaultKeyword}
        onChange={onKeywordChange}
        onBlur={onKeywordBlur}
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
