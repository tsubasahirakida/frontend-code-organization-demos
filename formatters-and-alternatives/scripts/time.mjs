// コマンドを5回実行して、かかった時間の中央値を出す
// 使い方: node scripts/time.mjs node node_modules/eslint/bin/eslint.js .
import { spawnSync } from 'node:child_process'
import { performance } from 'node:perf_hooks'

const [command, ...args] = process.argv.slice(2)
const RUNS = 5

const times = []
for (let i = 0; i < RUNS; i++) {
  const start = performance.now()
  const result = spawnSync(command, args, { stdio: 'ignore' })
  times.push(performance.now() - start)
  if (result.error) throw result.error
  if (i === 0) console.log(`exit ${result.status}`)
}
const sorted = [...times].sort((a, b) => a - b)
console.log(`runs  ${times.map((t) => Math.round(t)).join(' ')} ms`)
console.log(`median ${Math.round(sorted[Math.floor(RUNS / 2)])} ms`)
