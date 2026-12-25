// 3画面の全要素について、見た目に関わる値と位置を書き出す。
// CSS を書き換える前後で2回実行し、出力を diff で比べる。
// 色は、書き方(rgb、lab、oklch)の違いで差が出ないように、sRGB の16進に直す。
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/snapshot.mjs http://localhost:3000 > before.txt
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const PROPS = [
  'display',
  'color',
  'backgroundColor',
  'borderTopColor',
  'borderTopStyle',
  'borderTopWidth',
  'borderTopLeftRadius',
  'paddingTop',
  'paddingLeft',
  'marginTop',
  'marginBottom',
  'rowGap',
  'fontSize',
  'fontWeight',
  'lineHeight',
  'textDecorationLine',
]

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })

for (const path of ['/', '/tasks/1', '/tasks/new']) {
  await page.goto(base + path, { waitUntil: 'networkidle' })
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
    const elements = document.body.querySelectorAll('header, header *, main, main *')
    return [...elements].map((element) => {
      const style = getComputedStyle(element)
      const box = element.getBoundingClientRect()
      const values = props.map((prop) => {
        const value = /color/i.test(prop) ? hex(style[prop]) : style[prop]
        return `${prop}=${value}`
      })
      // 枠線がなければ、枠の色と線の種類は見えないので比べない
      const visible =
        style.borderTopWidth === '0px'
          ? values.filter(
              (value) => !value.startsWith('borderTopColor') && !value.startsWith('borderTopStyle'),
            )
          : values
      const rect = [box.x, box.y, box.width, box.height].map(Math.round).join(',')
      return `${element.tagName.toLowerCase()} rect=${rect} ${visible.join(' ')}`
    })
  }, PROPS)
  console.log(`# ${path} (${lines.length}要素)`)
  console.log(lines.join('\n'))
}

await browser.close()
