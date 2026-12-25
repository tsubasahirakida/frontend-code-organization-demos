import preview from '../../.storybook/preview'
import { ErrorMessage } from './error-message'

const meta = preview.meta({
  component: ErrorMessage,
})

export const Validation = meta.story({
  args: { children: 'タイトルを入力してください' },
})
