import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { sampleTask } from './sample-task'
import { TaskList } from './task-list'

const meta = preview.meta({
  component: TaskList,
})

export const Empty = meta.story({
  args: { tasks: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('該当するタスクはありません')).toBeVisible()
  },
})

export const Several = meta.story({
  args: {
    tasks: [
      sampleTask,
      { ...sampleTask, id: 'sample-2', title: '依存パッケージを更新する', status: 'doing' },
    ],
  },
})
