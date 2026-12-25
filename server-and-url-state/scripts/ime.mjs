// 日本語入力の変換中に、キーワードの絞り込みがどう動くかを確かめる
// Chromium の CDP で変換中の状態を作っている(実際の IME は使っていない)
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/ime.mjs http://localhost:3000
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()
const page = await browser.newPage()
const input = page.getByLabel('キーワード')

async function report(label) {
  await page.waitForTimeout(1000)
  const query = new URL(page.url()).searchParams.get('q') ?? ''
  const count = await page.locator('main ul > li').count()
  console.log(`${label}: 入力欄=${await input.inputValue()} URL の q=${query} 件数=${count}`)
}

await page.goto(`${base}/`, { waitUntil: 'networkidle' })
await input.focus()
const cdp = await page.context().newCDPSession(page)

// 「議事」を打つ途中の、確定していない「ぎじ」
for (const text of ['ぎ', 'ぎじ']) {
  await cdp.send('Input.imeSetComposition', {
    text,
    selectionStart: text.length,
    selectionEnd: text.length,
  })
}
await report('変換中')

await cdp.send('Input.insertText', { text: '議事' })
await report('確定後')

await browser.close()
