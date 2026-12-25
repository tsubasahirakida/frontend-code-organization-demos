import preview from '../../.storybook/preview'
import { Button } from './button'

const meta = preview.meta({
  component: Button,
  // すべての story に共通の props
  args: { children: '追加する' },
})

export const Primary = meta.story({
  args: { variant: 'primary' },
})

export const Secondary = meta.story({
  args: { variant: 'secondary' },
})

export const Danger = meta.story({
  args: { variant: 'danger', children: '削除する' },
})

export const Small = meta.story({
  args: { variant: 'primary', size: 'sm' },
})

// フォームの送信中と同じ見た目
export const Pending = meta.story({
  args: { variant: 'primary', disabled: true, children: '追加しています...' },
})
