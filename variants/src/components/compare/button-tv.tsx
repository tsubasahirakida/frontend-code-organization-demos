import type { ComponentProps } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

// 書き方3: tailwind-variants。表の書き方は cva とほぼ同じで、ぶつかるクラスは中で解消する
const button = tv({
  base: 'cursor-pointer rounded-control border disabled:cursor-default disabled:border-line disabled:bg-subtle disabled:text-muted',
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
})

type Props = ComponentProps<'button'> & VariantProps<typeof button>

export function TvButton({ variant, size, className, type = 'button', ...props }: Props) {
  return <button type={type} className={button({ variant, size, className })} {...props} />
}
