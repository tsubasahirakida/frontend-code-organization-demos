// Storybook の画面全体を開き、左の一覧の名前と、Controls パネルの表示を読む
// 使い方: npm run storybook を起動してから node scripts/read-manager.mjs
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://127.0.0.1:6006'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(`${base}/?path=/story/${encodeURIComponent('状態の見本--empty')}`, {
  waitUntil: 'networkidle',
})
const message = page.getByText('This story has no controls')
await message.waitFor()
const sidebar = await page.locator('nav').first().innerText()
console.log('一覧:', sidebar.split('\n').filter(Boolean).join(' / '))
console.log('Controls:', await message.innerText())
await browser.close()
