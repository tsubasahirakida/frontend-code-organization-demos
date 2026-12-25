import { expect } from 'storybook/test'
import preview from '../../.storybook/preview'
import Page from './page'

const meta = preview.meta({
  component: Page,
  parameters: { react: { rsc: true } },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('heading', { name: 'タスク一覧' })).toBeVisible()
    await expect(canvas.getByRole('link', { name: '代わりのタスク' })).toBeVisible()
  },
})
