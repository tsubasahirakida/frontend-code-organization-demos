// 型の検査と3つのテストを5回ずつ実行して、コマンドの開始から終了までの時間(秒)の中央値を出す。
// E2E は、ビルドと起動を除いたテスト1件の時間(Playwright の list レポーターが出す値)も出す
// 使い方: node scripts/time-tests.mjs
import { execFileSync } from 'node:child_process'

const median = (values) => [...values].sort((a, b) => a - b)[2]

for (const script of ['typecheck', 'test:unit', 'test:story', 'test:e2e']) {
  const times = []
  const testOnly = []
  for (let i = 0; i < 5; i++) {
    const args = ['run', script, ...(script === 'test:e2e' ? ['--', '--reporter=list'] : [])]
    const start = performance.now()
    const output = execFileSync('npm', args, { encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' } })
    times.push((performance.now() - start) / 1000)
    // 例: "✓  1 [chromium] › e2e/tasks.spec.ts:3:1 › ... (1.2s)" の末尾
    const match = script === 'test:e2e' && /✓.*\((\d+(?:\.\d+)?)(ms|s)\)/.exec(output)
    if (match) testOnly.push(match[2] === 'ms' ? Number(match[1]) / 1000 : Number(match[1]))
  }
  console.log(`${script}: ${median(times).toFixed(1)}s (${Math.min(...times).toFixed(1)} - ${Math.max(...times).toFixed(1)})`)
  if (testOnly.length === 5) {
    console.log(`  テスト1件だけ: ${median(testOnly).toFixed(1)}s (${Math.min(...testOnly)} - ${Math.max(...testOnly)})`)
  }
}
