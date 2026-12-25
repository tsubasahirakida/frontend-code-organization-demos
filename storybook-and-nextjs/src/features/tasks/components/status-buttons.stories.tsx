import { expect, fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { sampleTask } from './sample-task'
import { StatusButtons } from './status-buttons'

const meta = preview.meta({
  component: StatusButtons,
  args: {
    task: sampleTask,
    action: fn(async () => {}),
  },
})

export const Todo = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    // いまの状態のボタンは押せない
    await expect(canvas.getByRole('button', { name: '未着手にする' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: '完了にする' }))
    await expect(args.action).toHaveBeenCalledWith('sample', 'done', expect.any(FormData))
  },
})
