import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & {
  variant?: 'default' | 'primary'
}

export function Button({ variant = 'default', type = 'button', className, ...props }: Props) {
  const classNames = ['button', variant === 'primary' && 'button-primary', className]
    .filter(Boolean)
    .join(' ')
  return <button type={type} className={classNames} {...props} />
}
