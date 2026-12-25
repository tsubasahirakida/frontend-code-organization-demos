// JavaScript を止めたブラウザで、タスクを追加できるかを確かめる
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/nojs.mjs http://localhost:3000
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const title = `JS なしで追加 ${Date.now()}`
const browser = await chromium.launch()
const context = await browser.newContext({ javaScriptEnabled: false })
const page = await context.newPage()

await page.goto(`${base}/tasks/new`)
await page.getByLabel('タイトル').fill(title)
await page.getByRole('button', { name: '追加する' }).click()
await page.waitForTimeout(1500)
await page.goto(`${base}/`)
console.log(`追加できた: ${(await page.getByText(title).count()) > 0}`)

await browser.close()
