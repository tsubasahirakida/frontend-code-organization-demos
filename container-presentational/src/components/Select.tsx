import type { ComponentProps } from 'react'

type Props = ComponentProps<'select'> & {
  label: string
}

export function Select({ label, ...props }: Props) {
  return (
    <label className="field">
      {label}
      <select className="input" {...props} />
    </label>
  )
}
