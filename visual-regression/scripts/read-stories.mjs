// story を1つずつ開いて、描画された文字を読む
// 使い方: npm run storybook を起動してから node scripts/read-stories.mjs
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://127.0.0.1:6006'
const { entries } = await (await fetch(`${base}/index.json`)).json()

const browser = await chromium.launch()
const page = await browser.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(e.message))

for (const entry of Object.values(entries)) {
  if (entry.type !== 'story') continue
  const url = `${base}/iframe.html?id=${encodeURIComponent(entry.id)}&viewMode=story`
  await page.goto(url, { waitUntil: 'networkidle' })
  const root = page.locator('#storybook-root')
  await root.locator('*').first().waitFor()
  const text = (await root.innerText()).split('\n').filter(Boolean)
  const disabled = await root.locator('button:disabled').count()
  console.log(`${entry.title} / ${entry.name}: ${text.join(' | ')}${disabled ? ' (disabled)' : ''}`)
}
console.log('pageerror:', errors.length)
await browser.close()
