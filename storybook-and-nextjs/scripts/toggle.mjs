// 3択の切り替えが、OS の設定より優先され、再読み込みと別のタブにも効くかを確かめる
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/toggle.mjs http://localhost:3000
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()
const context = await browser.newContext({ colorScheme: 'dark' })
const first = await context.newPage()
const second = await context.newPage()

async function report(label, page) {
  const state = await page.evaluate(() => {
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    context.fillStyle = getComputedStyle(document.body).backgroundColor
    context.fillRect(0, 0, 1, 1)
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data
    return {
      background: '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join(''),
      theme: document.documentElement.dataset.theme ?? 'なし',
      saved: localStorage.getItem('theme') ?? 'なし',
    }
  })
  console.log(`${label}: 背景=${state.background} data-theme=${state.theme} 保存=${state.saved}`)
}

await first.goto(base + '/', { waitUntil: 'networkidle' })
await second.goto(base + '/', { waitUntil: 'networkidle' })
const select = first.locator('select[aria-label="配色"]')

await report('OS はダーク、選んでいない', first)
await select.selectOption('light')
await report('「ライト」を選ぶ', first)
await report('別のタブ', second)
await first.reload({ waitUntil: 'networkidle' })
await report('再読み込み', first)
await select.selectOption('system')
await report('「OS に合わせる」に戻す', first)

await browser.close()
