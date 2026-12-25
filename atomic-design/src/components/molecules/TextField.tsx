import type { ComponentProps } from 'react'

type Props = ComponentProps<'input'> & {
  label?: string
}

export function TextField({ label, ...props }: Props) {
  const input = <input className="input" {...props} />

  if (!label) {
    return input
  }
  return (
    <label className="field">
      {label}
      {input}
    </label>
  )
}
