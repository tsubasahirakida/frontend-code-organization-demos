// JavaScript を止めたブラウザで、タスクの追加と状態の変更ができるかを確かめる
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/nojs.mjs http://localhost:3000
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const title = `JS なしで追加 ${Date.now()}`
const browser = await chromium.launch()
const context = await browser.newContext({ javaScriptEnabled: false })
const page = await context.newPage()
const where = () => new URL(page.url()).pathname

await page.goto(`${base}/tasks/new`)
await page.getByLabel('タイトル').fill(title)
await page.getByRole('button', { name: '追加する' }).click()
await page.waitForTimeout(1500)
const shown = (await page.getByText('追加しました').count()) > 0
console.log(`追加の直後: ${where()} 成功の表示=${shown}`)
await page.goto(`${base}/`)
console.log(`追加できた: ${(await page.getByText(title).count()) > 0}`)

// 状態の変更。押せるボタンを1つ押して、開き直したあとも変わったままかを見る
await page.goto(`${base}/tasks/1`)
const name = await page.locator('button:enabled', { hasText: 'にする' }).first().innerText()
await page.getByRole('button', { name }).click()
await page.waitForTimeout(1500)
await page.goto(`${base}/tasks/1`)
console.log(`状態を変えられた(${name}): ${await page.getByRole('button', { name }).isDisabled()}`)

await browser.close()
