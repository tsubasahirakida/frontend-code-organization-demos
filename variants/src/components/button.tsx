import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'

// 軸 → 値 → クラスの表。型もここから作る
// クラス名は、文字列を組み立てず、完全な形で書く
const button = cva(
  'cursor-pointer rounded-control border disabled:cursor-default disabled:border-line disabled:bg-subtle disabled:text-muted',
  {
    variants: {
      variant: {
        primary: 'border-primary bg-primary text-on-primary',
        secondary: 'border-line bg-surface text-foreground hover:border-primary',
        danger: 'border-danger bg-danger text-on-danger',
      },
      size: {
        sm: 'px-2 py-1 text-sm',
        md: 'px-3 py-2',
      },
    },
    defaultVariants: { variant: 'secondary', size: 'md' },
  },
)

// className は受け取らない。見た目の種類は、上の表に足して増やす
type Props = Omit<ComponentProps<'button'>, 'className'> & VariantProps<typeof button>

export function Button({ variant, size, type = 'button', ...props }: Props) {
  return <button type={type} className={button({ variant, size })} {...props} />
}
