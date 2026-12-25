// 「ダーク」を保存済みで、OS はライトの人が開いたとき、描画の途中がどうなるかを測る
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/flash.mjs http://localhost:3000
//
// 回線が遅い状況を作るために、JavaScript の応答を1秒遅らせる(CSS と HTML は遅らせない)。
//   first-contentful-paint : ブラウザが最初に内容を描画した時刻
//   最初のフレーム         : body ができてから最初の requestAnimationFrame で読んだ背景色
//   data-theme が付いた時刻: <html> に属性が付いた時刻
// 最後に、JavaScript のファイルを全部止めた状態(hydration が起きない状態)の背景色も出す。
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const DELAY = 1000

function record() {
  localStorage.setItem('theme', 'dark')
  const log = (window.__log = {})
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.name === 'first-contentful-paint') log.paint = Math.round(entry.startTime)
    }
  }).observe({ type: 'paint', buffered: true })
  new MutationObserver(() => {
    if (document.documentElement.dataset.theme === 'dark' && log.attr === undefined) {
      log.attr = Math.round(performance.now())
    }
  }).observe(document, { attributes: true, attributeFilter: ['data-theme'], subtree: true })
  const frame = () => {
    if (!document.body) return requestAnimationFrame(frame)
    log.first = {
      background: getComputedStyle(document.body).backgroundColor,
      theme: document.documentElement.dataset.theme ?? 'なし',
    }
  }
  requestAnimationFrame(frame)
}

// 色は sRGB の16進に直して出す
async function toHex(page, color) {
  return page.evaluate((value) => {
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    context.fillStyle = value
    context.fillRect(0, 0, 1, 1)
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data
    return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
  }, color)
}

const browser = await chromium.launch()

for (let run = 1; run <= 3; run++) {
  const page = await browser.newPage({ colorScheme: 'light' })
  await page.addInitScript(record)
  await page.route('**/*.js', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, DELAY))
    await route.continue()
  })
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  const log = await page.evaluate(() => window.__log)
  const final = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  console.log(
    `${run}回目: 最初の描画=${log.paint}ms / 最初のフレーム 背景=${await toHex(page, log.first.background)} data-theme=${log.first.theme}` +
      ` / data-theme が付いた=${log.attr}ms / 最後の背景=${await toHex(page, final)}`,
  )
  await page.close()
}

const page = await browser.newPage({ colorScheme: 'light' })
await page.addInitScript(record)
await page.route('**/*.js', (route) => route.abort())
await page.goto(base + '/', { waitUntil: 'load' })
const state = await page.evaluate(() => ({
  theme: document.documentElement.dataset.theme ?? 'なし',
  background: getComputedStyle(document.body).backgroundColor,
}))
console.log(
  `JavaScript のファイルを止めた状態: data-theme=${state.theme} 背景=${await toHex(page, state.background)}`,
)

await browser.close()
