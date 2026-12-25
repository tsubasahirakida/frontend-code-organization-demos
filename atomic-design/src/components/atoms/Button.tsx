import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & {
  variant?: 'default' | 'primary'
}

export function Button({ variant = 'default', type = 'button', ...props }: Props) {
  const className = variant === 'primary' ? 'button button-primary' : 'button'
  return <button type={type} className={className} {...props} />
}
