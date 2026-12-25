import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & {
  variant?: 'default' | 'primary'
}

// クラス名は、文字列を組み立てず、完全な形で書く
const base =
  'cursor-pointer rounded-control border px-3 py-2 hover:border-primary disabled:cursor-default disabled:border-line disabled:bg-subtle disabled:text-muted'

const variants = {
  default: 'border-line bg-surface text-foreground',
  primary: 'border-primary bg-primary text-on-primary',
}

export function Button({ variant = 'default', type = 'button', ...props }: Props) {
  return <button type={type} className={`${base} ${variants[variant]}`} {...props} />
}
