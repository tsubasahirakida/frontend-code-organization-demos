// snapshot.mjs の story 版。全 story の要素について、見た目に関わる値と位置を書き出す。
// 画像の比較(vrt/)と同じ対象を、値の比較でも見るためのもの。
// 使い方: npm run build-storybook のあと node scripts/story-snapshot.mjs > before.txt
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { preview } from 'vite'

const PROPS = [
  'display', 'color', 'backgroundColor', 'borderTopColor', 'borderTopStyle', 'borderTopWidth',
  'borderTopLeftRadius', 'paddingTop', 'paddingLeft', 'marginTop', 'marginBottom', 'rowGap',
  'fontSize', 'fontWeight', 'lineHeight', 'textDecorationLine',
]

const server = await preview({ build: { outDir: 'storybook-static' }, preview: { port: 6008 } })
const base = server.resolvedUrls.local[0]
const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8'))

const browser = await chromium.launch()
// 大きさと配色は、playwright.vrt.config.ts にそろえる
const page = await browser.newPage({ viewport: { width: 640, height: 360 }, colorScheme: 'light' })

for (const entry of Object.values(entries)) {
  if (entry.type !== 'story') continue
  await page.goto(`${base}iframe.html?id=${entry.id}&viewMode=story`, { waitUntil: 'networkidle' })
  await page.locator('#storybook-root > *').first().waitFor()
  const lines = await page.evaluate((props) => {
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    const hex = (color) => {
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
      if (a === 0) return 'transparent'
      return '#' + [r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('')
    }
    const elements = document.querySelectorAll('#storybook-root, #storybook-root *')
    return [...elements].map((element) => {
      const style = getComputedStyle(element)
      const box = element.getBoundingClientRect()
      const values = props.map((prop) => {
        const value = /color/i.test(prop) ? hex(style[prop]) : style[prop]
        return `${prop}=${value}`
      })
      // 枠線がなければ、枠の色と線の種類は見えないので比べない
      const visible = style.borderTopWidth === '0px'
        ? values.filter((value) => !value.startsWith('borderTopColor') && !value.startsWith('borderTopStyle'))
        : values
      const rect = [box.x, box.y, box.width, box.height].map(Math.round).join(',')
      return `${element.tagName.toLowerCase()} rect=${rect} ${visible.join(' ')}`
    })
  }, PROPS)
  // 1行に story の名前を付けておくと、diff でどの story かが分かる
  console.log(lines.map((line) => `${entry.id} ${line}`).join('\n'))
}

await browser.close()
await server.close()
