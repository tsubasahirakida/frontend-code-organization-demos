// ページを1つずつ開き、ブラウザとサーバのどちらで ErrorMessage.tsx が評価されたかを調べる
// 使い方: 先に npm run build。Playwright が必要
//   npm install --no-save playwright
//   npx playwright install chromium
//   node scripts/evaluated.mjs start   (本番サーバ)
//   node scripts/evaluated.mjs dev     (開発サーバ)
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const mode = process.argv[2] ?? 'start'
const port = Number(process.env.PORT ?? 3871)
const LINE = '[eval] ErrorMessage.tsx'

const browser = await chromium.launch()

for (const route of ['/', '/tasks/1', '/tasks/new']) {
  // サーバの評価は1回しか起きないので、ページごとに起動し直す
  const server = spawn('./node_modules/.bin/next', [mode, '-p', String(port)])
  let serverLog = ''
  server.stdout.on('data', (chunk) => (serverLog += chunk))
  server.stderr.on('data', (chunk) => (serverLog += chunk))
  while (!serverLog.includes('Ready')) await new Promise((r) => setTimeout(r, 100))

  const page = await browser.newPage()
  const browserLog = []
  page.on('console', (message) => browserLog.push(message.text()))
  await page.goto(`http://localhost:${port}${route}`, { waitUntil: 'networkidle' })
  await page.close()

  server.kill('SIGINT')
  await new Promise((r) => server.on('close', r))

  const inBrowser = browserLog.some((text) => text.includes(LINE))
  const onServer = serverLog
    .split('\n')
    // 開発サーバはブラウザの console をターミナルにも出すので、その行は除く
    .some((text) => text.includes(LINE) && !text.includes('[browser]'))
  console.log(`${route.padEnd(11)} ブラウザ: ${inBrowser ? '評価された' : '-'} / サーバ: ${onServer ? '評価された' : '-'}`)
}

await browser.close()
