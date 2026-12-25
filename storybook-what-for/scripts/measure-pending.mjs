// 「追加しています...」が画面に出ていた時間を測る
// ボタンの文字がこの表示に変わってから、表示がなくなる(一覧に移る)まで
// 使い方: npm run dev を起動してから node scripts/measure-pending.mjs
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()
const page = await browser.newPage()

for (let i = 1; i <= 3; i++) {
  await page.goto(`${base}/tasks/new`, { waitUntil: 'networkidle' })
  await page.getByLabel('タイトル').fill(`計測用 ${i}`)
  await page.evaluate(() => {
    let from = null
    new MutationObserver(() => {
      const button = document.querySelector('button[type=submit]')
      const pending = button?.textContent === '追加しています...'
      if (pending && from === null) from = performance.now()
      if (!pending && from !== null) {
        window.__pendingMs = performance.now() - from
        from = null
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true })
  })
  await page.getByRole('button', { name: '追加する' }).click()
  await page.waitForFunction(() => window.__pendingMs !== undefined)
  console.log(`${i}回目: ${Math.round(await page.evaluate(() => window.__pendingMs))}ms`)
}
await browser.close()
