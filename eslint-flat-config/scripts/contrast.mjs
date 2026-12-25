// 文字の色と背景の色の組み合わせについて、WCAG 2.2 のコントラスト比を計算する
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/contrast.mjs http://localhost:3000
//
// 色の値は、globals.css の意味の名前を、画面に置いた要素に当てて読む。
// 式: (L1 + 0.05) / (L2 + 0.05)。L は相対輝度で、L1 が明るいほう。
// https://www.w3.org/TR/WCAG22/#dfn-relative-luminance
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'

// [文字の色, 背景の色, 使っている場所]
const PAIRS = [
  ['foreground', 'background', '本文'],
  ['foreground', 'surface', 'カード、入力欄'],
  ['foreground', 'subtle', '未着手のバッジ'],
  ['muted', 'background', '空の一覧の文'],
  ['muted', 'surface', '期限、優先度が低のバッジ'],
  ['primary', 'surface', 'ヘッダーのリンク'],
  ['primary', 'background', '一覧に戻る'],
  ['on-primary', 'primary', '主なボタン'],
  ['primary', 'primary-subtle', '進行中のバッジ'],
  ['success', 'success-subtle', '完了のバッジ'],
  ['warning', 'surface', '優先度が中のバッジ'],
  ['danger', 'surface', '優先度が高のバッジ、エラー'],
  ['on-danger', 'danger', '期限切れのバッジ'],
]

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

const names = [...new Set(PAIRS.flatMap(([text, back]) => [text, back]))]
const browser = await chromium.launch()

for (const colorScheme of ['light', 'dark']) {
  const page = await browser.newPage({ colorScheme })
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  const colors = await page.evaluate((keys) => {
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    const probe = document.createElement('span')
    document.body.append(probe)
    return Object.fromEntries(
      keys.map((key) => {
        probe.style.color = `var(--color-${key})`
        context.clearRect(0, 0, 1, 1)
        context.fillStyle = getComputedStyle(probe).color
        context.fillRect(0, 0, 1, 1)
        const [r, g, b] = context.getImageData(0, 0, 1, 1).data
        return [key, '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')]
      }),
    )
  }, names)
  console.log(`# ${colorScheme}`)
  for (const [text, back, where] of PAIRS) {
    const ratio = contrast(colors[text], colors[back])
    const mark = ratio >= 4.5 ? 'ok' : 'NG'
    console.log(
      `${mark} ${ratio.toFixed(3).padStart(6)}  ${text} ${colors[text]} / ${back} ${colors[back]}  (${where})`,
    )
  }
  await page.close()
}

await browser.close()
