import preview from '../../../../.storybook/preview'
import { sampleTask } from './sample-task'
import { TaskCard } from './task-card'

const meta = preview.meta({
  component: TaskCard,
  // TaskCard は <li> を返すので、<ul> で包む
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
  ],
})

export const Default = meta.story({
  args: { task: sampleTask },
})

// タイトルは50字まで。上限の長さで確かめる
export const LongTitle = meta.story({
  args: {
    task: { ...sampleTask, title: '長いタイトルの表示を確かめる'.repeat(4).slice(0, 50) },
  },
})

export const Overdue = meta.story({
  args: {
    task: { ...sampleTask, dueDate: '2026-01-10' },
  },
})

export const WithLabels = meta.story({
  args: {
    task: { ...sampleTask, labels: ['経理', '急ぎ'] },
  },
})
