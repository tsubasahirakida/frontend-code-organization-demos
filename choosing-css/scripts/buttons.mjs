// 4つのボタンと2つの箱に当たっている値と、付いたクラス名を出す
// 使い方: node scripts/buttons.mjs http://localhost:3000
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const ROUTES = ['/modules', '/tailwind', '/styled', '/styled-client']

const browser = await chromium.launch()
const page = await browser.newPage()

for (const route of ROUTES) {
  await page.goto(base + route, { waitUntil: 'networkidle' })
  console.log(route)
  const rows = await page.evaluate(() => {
    // lab() や oklch() で返る色も、sRGB の16進に直して比べる
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    const hex = (color) => {
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
      if (a === 0) return 'transparent'
      return '#' + [r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('')
    }
    return [...document.querySelectorAll('main > :not(style)')].map((element) => {
      const style = getComputedStyle(element)
      return [
        element.textContent,
        `color=${hex(style.color)}`,
        `background=${hex(style.backgroundColor)}`,
        `padding=${style.padding}`,
        `cursor=${style.cursor}`,
        `class="${element.className}"`,
      ].join(' ')
    })
  })
  for (const row of rows) console.log(`  ${row}`)
}

await browser.close()
