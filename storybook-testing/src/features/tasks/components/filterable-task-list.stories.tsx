import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { FilterableTaskList } from './filterable-task-list'
import { sampleTask } from './sample-task'

const meta = preview.meta({
  component: FilterableTaskList,
  args: {
    tasks: [
      sampleTask,
      { ...sampleTask, id: 'sample-2', title: '依存パッケージを更新する', status: 'doing' },
      { ...sampleTask, id: 'sample-3', title: '請求書を送る', status: 'done' },
    ],
  },
})

export const FilterByKeywordAndStatus = meta.story({
  play: async ({ canvas, userEvent }) => {
    // 3件あるうち、キーワードに合うのは2件
    await userEvent.type(canvas.getByRole('searchbox', { name: 'キーワード' }), '請求書')
    await expect(canvas.getAllByRole('listitem')).toHaveLength(2)

    // さらに「完了」で絞ると1件になる
    await userEvent.click(canvas.getByRole('button', { name: '完了' }))
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1)
    await expect(canvas.getByRole('link', { name: '請求書を送る' })).toBeVisible()
  },
})
