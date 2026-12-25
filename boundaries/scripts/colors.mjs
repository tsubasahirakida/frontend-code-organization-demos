// OS の配色(prefers-color-scheme)をエミュレートして、画面の色を getComputedStyle で読む
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/colors.mjs http://localhost:3000
//
// 色は、書き方(rgb、lab、oklch)の違いで差が出ないように、sRGB の16進に直す。
// 「素の入力欄」は、Tailwind の打ち消しを戻し(all: revert)、ブラウザの既定の見た目にした input。
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()

for (const colorScheme of ['light', 'dark']) {
  const page = await browser.newPage({ colorScheme })
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  const rows = await page.evaluate(() => {
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    const hex = (color) => {
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
      if (a === 0) return 'transparent'
      return '#' + [r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('')
    }
    const read = (name, element) => {
      const style = getComputedStyle(element)
      return `${name}: color=${hex(style.color)} background=${hex(style.backgroundColor)}`
    }
    const raw = document.createElement('input')
    document.body.append(raw)
    raw.style.all = 'revert'
    return [
      `color-scheme=${getComputedStyle(document.documentElement).colorScheme}`,
      read('body', document.body),
      read('header', document.querySelector('header')),
      read('リンク', document.querySelector('header nav a')),
      read('選択中のボタン', document.querySelector('main button')),
      read('キーワード欄', document.querySelector('input[type=search]')),
      read('素の入力欄', raw),
    ]
  })
  console.log(`# prefers-color-scheme: ${colorScheme}`)
  console.log(rows.join('\n'))
  await page.close()
}

await browser.close()
