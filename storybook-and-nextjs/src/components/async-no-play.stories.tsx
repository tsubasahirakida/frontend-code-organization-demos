// play なし。描画のあとで非同期に失敗する story を、テストがどう扱うかの実験(CSF 3 の書き方)
async function TimerAwait() {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return <p>こんにちは</p>
}

export default { title: 'Experiment/NoPlay', component: TimerAwait }

export const A = {}
