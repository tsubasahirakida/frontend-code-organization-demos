// play なし。描画のあとで非同期に失敗する story を、テストがどう扱うかの実験
import preview from '../../.storybook/preview'

async function TimerAwait() {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return <p>こんにちは</p>
}

const meta = preview.meta({
  title: 'Experiment/NoPlay',
  component: TimerAwait,
})

export const A = meta.story()
