import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & {
  variant?: 'secondary' | 'primary'
}

// クラス名は、文字列を組み立てず、完全な形で書く
const base =
  'cursor-pointer rounded-md border px-3 py-2 disabled:cursor-default disabled:border-gray-300 disabled:bg-gray-100 disabled:text-gray-500'

const variants = {
  secondary: 'border-gray-300 bg-white text-gray-800 hover:border-blue-600',
  primary: 'border-blue-600 bg-blue-600 text-white',
}

export function Button({ variant = 'secondary', type = 'button', ...props }: Props) {
  return <button type={type} className={`${base} ${variants[variant]}`} {...props} />
}
