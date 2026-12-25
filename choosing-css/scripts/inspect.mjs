// 画面の要素に、実際に当たっている CSS の値を取り出す
// 使い方: npm run dev（または npm run build と npm run start）のあと、別のターミナルで
//   node scripts/inspect.mjs http://localhost:3000
//
// Playwright の Chromium でページを開き、getComputedStyle の値を読む。
// 初回は npx playwright install chromium が必要。
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'

const TARGETS = {
  '/': [
    ['タスクのカード', '.task-list > li', ['padding', 'textAlign']],
    ['カードのタイトル', '.task-list > li a', ['fontSize', 'fontWeight', 'color']],
    ['件数の箱', '.summary > div', ['padding']],
  ],
  '/tasks/1': [
    ['詳細のカード', 'main .card', ['padding', 'textAlign']],
    ['今の状態のボタン', '.button-group button:disabled', ['backgroundColor', 'color']],
  ],
}

async function read(page, targets) {
  for (const [name, selector, props] of targets) {
    const element = page.locator(selector).first()
    if ((await element.count()) === 0) continue
    const values = await element.evaluate(
      (node, keys) => keys.map((key) => `${key}=${getComputedStyle(node)[key]}`),
      props,
    )
    console.log(`  ${name}: ${values.join(' / ')}`)
  }
}

const browser = await chromium.launch()

for (const [path, targets] of Object.entries(TARGETS)) {
  const page = await browser.newPage()
  await page.goto(base + path, { waitUntil: 'networkidle' })
  console.log(`${path}（直接開く）`)
  await read(page, targets)
  await page.close()
}

// 一覧を開いてから、リンクで詳細へ移る
const page = await browser.newPage()
await page.goto(base + '/', { waitUntil: 'networkidle' })
await page.locator('a[href="/tasks/1"]').click()
await page.locator('.button-group').waitFor()
console.log('/ から /tasks/1 へリンクで移る')
await read(page, TARGETS['/tasks/1'])

await browser.close()
