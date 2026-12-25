// ほかの利用者が足したタスクが、開いたままの画面に出るかを確かめる
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/live.mjs http://localhost:3000
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const title = `開いたままの画面に出るか ${Date.now()}`
const browser = await chromium.launch()

const viewers = []
for (const path of ['/', '/live', '/refresh']) {
  const page = await (await browser.newContext()).newPage()
  const viewer = { path, page, apiRequests: 0, rscRequests: 0 }
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/api/tasks') viewer.apiRequests++
    const headers = request.headers()
    if (headers.rsc === '1' && !headers['next-router-prefetch']) viewer.rscRequests++
  })
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  viewers.push(viewer)
}

// 別の利用者がタスクを足す
const writer = await (await browser.newContext()).newPage()
await writer.goto(`${base}/tasks/new`, { waitUntil: 'networkidle' })
await writer.getByLabel('タイトル').fill(title)
await writer.getByRole('button', { name: '追加する' }).click()
await writer.waitForURL(`${base}/`)

await writer.waitForTimeout(15000)
for (const { path, page, apiRequests, rscRequests } of viewers) {
  const shown = await page.getByText(title).count()
  console.log(`${path}: ${shown > 0 ? '出た' : '出ない'} (約15秒間の要求 /api/tasks=${apiRequests}回 RSC=${rscRequests}回)`)
}

await browser.close()
