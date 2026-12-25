import { expect, fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { FilterBar } from './filter-bar'

const meta = preview.meta({
  component: FilterBar,
  args: {
    status: 'all',
    keyword: '',
    labels: ['経理', '急ぎ'],
    label: '',
    // fn() は、呼ばれた回数と引数を記録するだけの関数
    onStatusChange: fn(),
    onKeywordChange: fn(),
    onLabelChange: fn(),
  },
})

export const Default = meta.story()

export const ClickDone = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '完了' }))
    await expect(args.onStatusChange).toHaveBeenCalledWith('done')
  },
})
