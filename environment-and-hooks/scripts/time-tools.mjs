// 検査の道具を5回ずつ実行して、時間の中央値を出す
// eslint-plugin-boundaries と dependency-cruiser は、タグ boundaries-compare に入っている
// 実行: node scripts/time-tools.mjs
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'

const RUNS = 5

const commands = [
  { name: 'eslint（no-restricted-imports あり）', bin: 'eslint', args: ['.'] },
  {
    name: 'eslint（boundaries の設定）',
    bin: 'eslint',
    args: ['-c', 'eslint.boundaries.config.mjs', '.'],
    needs: 'eslint.boundaries.config.mjs',
  },
  { name: 'depcruise src', bin: 'depcruise', args: ['src'], needs: '.dependency-cruiser.cjs' },
  { name: 'knip', bin: 'knip', args: [] },
]

const files = readdirSync('src', { recursive: true }).filter((file) => /\.(ts|tsx)$/.test(file))
console.log(`src/ の ts と tsx: ${files.length} ファイル`)

for (const { name, bin, args, needs } of commands) {
  if (needs && !existsSync(needs)) continue
  const times = []
  for (let i = 0; i < RUNS; i += 1) {
    const start = performance.now()
    spawnSync(`node_modules/.bin/${bin}`, args, { stdio: 'ignore' })
    times.push(performance.now() - start)
  }
  times.sort((a, b) => a - b)
  console.log(`${name}: ${(times[Math.floor(RUNS / 2)] / 1000).toFixed(2)} 秒`)
}
