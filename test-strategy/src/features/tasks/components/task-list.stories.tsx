import preview from '../../../../.storybook/preview'
import { sampleTask } from './sample-task'
import { TaskList } from './task-list'

const meta = preview.meta({
  component: TaskList,
})

export const Empty = meta.story({
  args: { tasks: [] },
})

export const Several = meta.story({
  args: {
    tasks: [
      sampleTask,
      { ...sampleTask, id: 'sample-2', title: '依存パッケージを更新する', status: 'doing' },
    ],
  },
})
