// /refresh が、画面が見えていないときは取り直さないことを確かめる
// visibilityState はスクリプトで書き換えている(実際にタブを裏に回すのではない)
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/visibility.mjs http://localhost:3000
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()
const page = await browser.newPage()

let count = 0
page.on('request', (request) => {
  const headers = request.headers()
  if (headers.rsc === '1' && !headers['next-router-prefetch']) count++
})

await page.goto(`${base}/refresh`, { waitUntil: 'networkidle' })

async function measure(state) {
  await page.evaluate((value) => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => value })
  }, state)
  count = 0
  await page.waitForTimeout(16000)
  console.log(`${state}: 16秒間の RSC の要求=${count}回`)
}

await measure('visible')
await measure('hidden')
await measure('visible')

await browser.close()
