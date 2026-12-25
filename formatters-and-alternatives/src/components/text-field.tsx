import type { ComponentProps } from 'react'
import { inputClass } from './input-class'

type Props = ComponentProps<'input'> & {
  label?: string
}

export function TextField({ label, ...props }: Props) {
  const input = <input className={inputClass} {...props} />

  if (!label) {
    return input
  }
  return (
    <label className="grid gap-1">
      {label}
      {input}
    </label>
  )
}
