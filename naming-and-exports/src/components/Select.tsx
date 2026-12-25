import type { ComponentProps } from 'react'

type Props = ComponentProps<'select'> & {
  label?: string
}

export function Select({ label, ...props }: Props) {
  const select = <select className="input" {...props} />

  if (!label) {
    return select
  }
  return (
    <label className="field">
      {label}
      {select}
    </label>
  )
}
