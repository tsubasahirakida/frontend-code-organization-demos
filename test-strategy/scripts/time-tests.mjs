// 型の検査と3つのテストを5回ずつ実行して、コマンドの開始から終了までの時間(秒)の中央値を出す
// 使い方: node scripts/time-tests.mjs
import { execFileSync } from 'node:child_process'

for (const script of ['typecheck', 'test:unit', 'test:story', 'test:e2e']) {
  const times = []
  for (let i = 0; i < 5; i++) {
    const start = performance.now()
    execFileSync('npm', ['run', script], { stdio: 'ignore' })
    times.push((performance.now() - start) / 1000)
  }
  times.sort((a, b) => a - b)
  console.log(`${script}: ${times[2].toFixed(1)}s (${times[0].toFixed(1)} - ${times[4].toFixed(1)})`)
}
