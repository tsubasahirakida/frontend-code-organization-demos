// 3画面の全要素について、見た目に関わる値と位置を書き出す。
// CSS を書き換える前後で2回実行し、出力を diff で比べる。
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/snapshot.mjs http://localhost:3000 > before.txt
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const PROPS = [
  'display', 'color', 'backgroundColor', 'borderTopColor', 'borderTopStyle', 'borderTopWidth',
  'borderTopLeftRadius', 'paddingTop', 'paddingLeft', 'marginTop', 'marginBottom', 'gap',
  'fontSize', 'fontWeight', 'lineHeight', 'textDecorationLine',
]

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })

for (const path of ['/', '/tasks/1', '/tasks/new']) {
  await page.goto(base + path, { waitUntil: 'networkidle' })
  const lines = await page.evaluate((props) => {
    const elements = document.body.querySelectorAll('header, header *, main, main *')
    return [...elements].map((element) => {
      const style = getComputedStyle(element)
      const box = element.getBoundingClientRect()
      const values = props.map((prop) => `${prop}=${style[prop]}`)
      const rect = [box.x, box.y, box.width, box.height].map(Math.round).join(',')
      return `${element.tagName.toLowerCase()} rect=${rect} ${values.join(' ')}`
    })
  }, PROPS)
  console.log(`# ${path} (${lines.length}要素)`)
  console.log(lines.join('\n'))
}

await browser.close()
