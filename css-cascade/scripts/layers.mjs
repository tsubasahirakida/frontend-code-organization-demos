// @layer の順番の決まり方を、アプリを使わずに確かめる
// 使い方: node scripts/layers.mjs
import { chromium } from 'playwright'

const ORDER = '@layer components, overrides;'
const COMPONENTS = '@layer components { .box { color: rgb(0, 0, 255) } }'
const OVERRIDES = '@layer overrides { .box { color: rgb(255, 0, 0) } }'

const CASES = {
  '順番の宣言が先': [ORDER, OVERRIDES, COMPONENTS],
  '宣言より前に overrides の中身がある': [OVERRIDES, ORDER, COMPONENTS],
  '両方に !important': [
    ORDER,
    COMPONENTS.replace(' }', ' !important }'),
    OVERRIDES.replace(' }', ' !important }'),
  ],
  '層の !important と、層の外の !important': [
    ORDER,
    COMPONENTS.replace(' }', ' !important }'),
    '.box { color: rgb(0, 128, 0) !important }',
  ],
}

const browser = await chromium.launch()
const page = await browser.newPage()

for (const [name, sheets] of Object.entries(CASES)) {
  const styles = sheets.map((css) => `<style>${css}</style>`).join('')
  await page.setContent(`${styles}<p class="box">text</p>`)
  const color = await page.locator('.box').evaluate((node) => getComputedStyle(node).color)
  console.log(`${name}: ${color}`)
}

await browser.close()
