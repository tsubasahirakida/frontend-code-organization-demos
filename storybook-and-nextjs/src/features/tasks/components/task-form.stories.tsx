import { expect, fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import type { FormState } from '../types/task'
import { TaskForm } from './task-form'

// Server Action の代わり。検証はせず、決まった結果を返すだけ
const invalid: FormState = {
  error: 'タイトルを入力してください',
  title: '',
  dueDate: '',
  priority: 'medium',
  labels: '',
}

const meta = preview.meta({
  component: TaskForm,
  args: {
    action: fn(async (prevState: FormState) => prevState),
  },
})

export const Default = meta.story()

export const ValidationError = meta.story({
  args: { action: fn(async () => invalid) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'タイトル' }), ' ')
    await userEvent.click(canvas.getByRole('button', { name: '追加する' }))
    await expect(await canvas.findByText('タイトルを入力してください')).toBeVisible()
  },
})

export const Pending = meta.story({
  // 解決しない Promise を返すと、送信中のまま止まる
  args: { action: fn(() => new Promise<FormState>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'タイトル' }), '請求書を送る')
    await userEvent.click(canvas.getByRole('button', { name: '追加する' }))
    await expect(await canvas.findByRole('button', { name: '追加しています...' })).toBeDisabled()
  },
})
