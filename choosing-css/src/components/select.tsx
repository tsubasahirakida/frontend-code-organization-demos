import type { ComponentProps } from 'react'
import { inputClass } from './input-class'

type Props = ComponentProps<'select'> & {
  label?: string
}

export function Select({ label, ...props }: Props) {
  const select = <select className={inputClass} {...props} />

  if (!label) {
    return select
  }
  return (
    <label className="grid gap-1">
      {label}
      {select}
    </label>
  )
}
