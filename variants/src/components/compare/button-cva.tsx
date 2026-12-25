import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'

// 書き方2: cva。軸 → 値 → クラスの表を書き、型は表から作る
export const buttonVariants = cva(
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

type Props = ComponentProps<'button'> & VariantProps<typeof buttonVariants>

export function CvaButton({ variant, size, className, type = 'button', ...props }: Props) {
  return <button type={type} className={buttonVariants({ variant, size, className })} {...props} />
}
