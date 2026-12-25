import type { ComponentProps } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { buttonVariants } from './button-cva'
import { cn } from './cn'

// 書き方2に tailwind-merge を足したもの。外から渡した className が、ぶつかるクラスに勝つ
type Props = ComponentProps<'button'> & VariantProps<typeof buttonVariants>

export function MergedButton({ variant, size, className, type = 'button', ...props }: Props) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
}
