import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & {
  variant?: 'default' | 'primary'
}

// クラス名は、文字列を組み立てず、完全な形で書く
const base =
  'cursor-pointer rounded-md border px-3 py-2 hover:border-blue-600 disabled:cursor-default disabled:border-gray-300 disabled:bg-gray-100 disabled:text-gray-500'

const variants = {
  default: 'border-gray-300 bg-white text-gray-800',
  primary: 'border-blue-600 bg-blue-600 text-white',
}

export function Button({ variant = 'default', type = 'button', ...props }: Props) {
  return <button type={type} className={`${base} ${variants[variant]}`} {...props} />
}
