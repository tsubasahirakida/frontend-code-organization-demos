// Button の Primary の story で Controls の値を選び、ボタンの色と余白、URL を読む
// 使い方: npm run storybook を起動してから node scripts/controls.mjs
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://127.0.0.1:6006'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(`${base}/?path=/story/components-button--primary`, { waitUntil: 'networkidle' })

const button = page.frameLocator('#storybook-preview-iframe').locator('#storybook-root button')
await button.waitFor()

async function show(label) {
  const style = await button.evaluate((element) => {
    const { backgroundColor, padding } = getComputedStyle(element)
    return `背景 ${backgroundColor} / padding ${padding}`
  })
  console.log(label, style, decodeURIComponent(new URL(page.url()).search))
}

await show('操作前:')
// ラジオボタンの番号は選択肢の順(variant は danger が0番目、size は sm が1番目)
await page.locator('#control-variant-0').check({ force: true })
await page.waitForTimeout(800)
await show('variant を danger に:')
await page.locator('#control-size-1').check({ force: true })
await page.waitForTimeout(800)
await show('size を sm に:')
await browser.close()
