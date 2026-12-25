// URL に置いた絞り込みの動きを確かめる
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/url-filter.mjs http://localhost:3000
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()
const page = await browser.newPage()
const wait = (ms) => page.waitForTimeout(ms)
const keyword = () => page.getByLabel('キーワード')
const cards = () => page.locator('main ul > li').count()

function where() {
  const url = new URL(page.url())
  return decodeURIComponent(url.pathname + url.search)
}

async function open(path) {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
}

console.log('# キー入力と、サーバへの要求の回数')
await open('/')
let requests = 0
page.on('request', (request) => {
  if (request.headers().rsc === '1' && !request.headers()['next-router-prefetch']) requests++
})
const historyBefore = await page.evaluate(() => history.length)
await keyword().pressSequentially('dependency', { delay: 100 })
await wait(1500)
console.log(`10字を100ms間隔で入力: 要求 ${requests}回 URL=${where()}`)
console.log(`履歴の件数: ${historyBefore} -> ${await page.evaluate(() => history.length)}`)

console.log('# ボタンを押してから一覧が変わるまで')
await open('/')
const start = Date.now()
await page.getByRole('button', { name: '完了' }).click()
await page.waitForFunction(() => document.querySelectorAll('main ul > li').length === 2)
console.log(`${Date.now() - start}ms`)

console.log('# 間引いている最中の操作')
await open('/')
await keyword().fill('更新')
await page.getByRole('button', { name: '進行中' }).click()
await wait(1500)
console.log(`入力の直後にボタン: ${where()} ${await cards()}件`)

await open('/')
await keyword().fill('更新')
await page.locator('main ul > li a').first().click()
await wait(1500)
console.log(`入力の直後にカードのリンク: ${where()}`)

console.log('# 外からの URL の変更')
await open('/?q=%E6%9B%B4%E6%96%B0')
await page.getByRole('link', { name: 'タスク管理', exact: true }).click()
await wait(1500)
console.log(
  `ヘッダーのリンク: ${where()} 入力欄=${JSON.stringify(await keyword().inputValue())} ${await cards()}件`,
)

console.log('# 知らない値')
await open('/?status=deleted&label=a&label=b')
console.log(`?status=deleted&label=a&label=b: ${await cards()}件`)

await browser.close()
