import preview from '../../.storybook/preview'
import { Badge } from './badge'

const meta = preview.meta({
  component: Badge,
})

// tone を省くと、色の付かないバッジになる(ラベル)
export const Plain = meta.story({
  args: { children: '#経理' },
})

export const Doing = meta.story({
  args: { tone: 'doing', children: '進行中' },
})

export const Overdue = meta.story({
  args: { tone: 'overdue', children: '期限切れ' },
})
