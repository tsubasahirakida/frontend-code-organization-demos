import type { ComponentProps } from 'react'
import styles from './button.module.css'

type Props = ComponentProps<'button'> & {
  variant?: 'secondary' | 'primary'
}

export function Button({ variant = 'secondary', type = 'button', ...props }: Props) {
  const className = variant === 'primary' ? `${styles.button} ${styles.primary}` : styles.button
  return <button type={type} className={className} {...props} />
}
