import type { ComponentProps } from 'react'

// 書き方1: 三項演算子とテンプレート文字列。型も手で書く
type Props = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md'
}

const base =
  'cursor-pointer rounded-control border disabled:cursor-default disabled:border-line disabled:bg-subtle disabled:text-muted'

export function TernaryButton({
  variant = 'secondary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: Props) {
  const color =
    variant === 'primary'
      ? 'border-primary bg-primary text-on-primary'
      : variant === 'danger'
        ? 'border-danger bg-danger text-on-danger'
        : 'border-line bg-surface text-foreground hover:border-primary'
  const scale = size === 'sm' ? 'px-2 py-1 text-sm' : 'px-3 py-2'

  return <button type={type} className={`${base} ${color} ${scale} ${className}`} {...props} />
}
