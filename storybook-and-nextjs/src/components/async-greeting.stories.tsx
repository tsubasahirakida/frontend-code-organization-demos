import { expect } from 'storybook/test'
import preview from '../../.storybook/preview'

// サーバのものを何も読まない async コンポーネントを、待つ中身だけ変えて3つ
async function NoAwait() {
  return <p>こんにちは</p>
}

async function ResolvedAwait() {
  await Promise.resolve()
  return <p>こんにちは</p>
}

async function TimerAwait() {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return <p>こんにちは</p>
}

const meta = preview.meta({
  title: 'Experiment/Async',
  parameters: { react: { rsc: true } },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('こんにちは')).toBeVisible()
  },
})

export const A = meta.story({ render: () => <NoAwait /> })
export const B = meta.story({ render: () => <ResolvedAwait /> })
export const C = meta.story({ render: () => <TimerAwait /> })
