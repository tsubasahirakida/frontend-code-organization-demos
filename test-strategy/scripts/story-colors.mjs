// 配色ごとに、story の中の色を読む
// 使い方: npm run storybook を起動してから node scripts/story-colors.mjs
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://127.0.0.1:6006'
const browser = await chromium.launch()
// OS の設定は「明るい」にそろえる
const page = await browser.newPage({ colorScheme: 'light' })

for (const id of ['components-button--primary', 'features-tasks-components-task-card--default']) {
  for (const theme of ['light', 'dark']) {
    const url = `${base}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`
    await page.goto(url, { waitUntil: 'networkidle' })
    const root = page.locator('#storybook-root')
    await root.locator('*').first().waitFor()
    const colors = await root.evaluate((el) => {
      const of = (target) => {
        const style = getComputedStyle(target)
        return `背景 ${style.backgroundColor} / 文字 ${style.color}`
      }
      const card = el.querySelector('li')
      return {
        'data-theme': document.documentElement.dataset.theme,
        地: of(el.querySelector('.min-h-screen') ?? document.body),
        ...(card ? { カード: of(card) } : { ボタン: of(el.querySelector('button')) }),
      }
    })
    console.log(id.split('--')[0].split('-').pop(), theme, JSON.stringify(colors))
  }
}
await browser.close()
