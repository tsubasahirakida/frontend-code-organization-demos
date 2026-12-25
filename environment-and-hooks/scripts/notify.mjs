// 追加と状態の変更で、通知が出て、数秒で消えることを確かめる
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/notify.mjs http://localhost:3000
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()
const page = await browser.newPage()
const status = () => page.getByRole('status').innerText()
const where = () => new URL(page.url()).pathname

await page.goto(`${base}/tasks/new`, { waitUntil: 'networkidle' })
await page.getByLabel('タイトル').fill('通知を確かめる')
await page.getByRole('button', { name: '追加する' }).click()
await page.waitForURL(`${base}/`)
console.log(`追加のあと: ${where()} 通知=${JSON.stringify(await status())}`)

await page.locator('main ul > li a').first().click()
await page.getByRole('button', { name: '完了にする' }).click()
await page.getByText('状態を「完了」にしました').waitFor()
console.log(`状態の変更のあと: ${where()} 通知=${JSON.stringify(await status())}`)
await page.waitForTimeout(4500)
console.log(`4.5秒後: 通知=${JSON.stringify(await status())}`)

await page.goto(`${base}/tasks/new`, { waitUntil: 'networkidle' })
await page.getByLabel('タイトル').fill('   ')
await page.getByRole('button', { name: '追加する' }).click()
await page.getByRole('alert').or(page.getByText('タイトルを入力してください')).first().waitFor()
console.log(`空白だけのタイトル: ${where()} 通知=${JSON.stringify(await status())}`)

await browser.close()
