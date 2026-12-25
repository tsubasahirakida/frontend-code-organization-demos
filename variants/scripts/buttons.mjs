// /buttons の上書きの行について、class 属性と、当たった padding と色を出す
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/buttons.mjs http://localhost:3000
//
// 色は sRGB の16進に直して出す。
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()
const page = await browser.newPage({ colorScheme: 'light' })
await page.goto(base + '/buttons', { waitUntil: 'networkidle' })

const rows = await page.evaluate(() => {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  const hex = (color) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data
    return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
  }
  return [...document.querySelectorAll('[data-impl] [data-override]')].map((button) => {
    const style = getComputedStyle(button)
    return {
      impl: button.closest('[data-impl]').dataset.impl,
      override: button.dataset.override || '(なし)',
      paddingLeft: style.paddingLeft,
      background: hex(style.backgroundColor),
      color: hex(style.color),
      class: button.getAttribute('class'),
    }
  })
})

for (const row of rows) {
  console.log(
    `${row.impl.padEnd(9)} ${row.override.padEnd(26)} padding-left=${row.paddingLeft} background=${row.background} color=${row.color}`,
  )
}
console.log('\n# class 属性(px-1 を渡した行)')
for (const row of rows.filter((r) => r.override === 'px-1')) {
  console.log(`${row.impl}: ${row.class}`)
}

await browser.close()
