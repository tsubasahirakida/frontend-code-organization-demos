// 値がどこまで残るかを、ブラウザを操作して確かめる
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/lifetime.mjs http://localhost:3000
// タスクを1件追加するので、サーバを起動し直してから実行する
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()

// 同じ端末の同じブラウザ(localStorage を共有する)
const context = await browser.newContext()
const page = await context.newPage()

async function cards(target) {
  await target.locator('main h1').waitFor()
  return target.locator('main ul > li').count()
}

async function filterState(target) {
  const keyword = await target.getByLabel('キーワード').inputValue()
  return `${await cards(target)}件 キーワード=${JSON.stringify(keyword)} URL=${new URL(target.url()).pathname}${new URL(target.url()).search}`
}

console.log('# 絞り込み')
await page.goto(`${base}/`, { waitUntil: 'networkidle' })
// URL の書き換えは間引いていて、サーバの応答も待つので、操作のあとに少し待つ
const settle = () => page.waitForTimeout(1500)

await page.getByRole('button', { name: '進行中' }).click()
await settle()
await page.getByLabel('キーワード').fill('更新')
await settle()
console.log(`絞り込んだ直後: ${await filterState(page)}`)
const filteredUrl = page.url()
await page.reload({ waitUntil: 'networkidle' })
console.log(`再読み込み: ${await filterState(page)}`)
await page.getByRole('button', { name: '進行中' }).click()
await settle()
console.log(`もう一度「進行中」: ${await filterState(page)}`)
await page.locator('main ul > li a').first().click()
await page.getByRole('link', { name: '一覧に戻る' }).click()
await page.getByLabel('キーワード').waitFor()
console.log(`詳細を開いて「一覧に戻る」: ${await filterState(page)}`)
await page.getByRole('button', { name: '進行中' }).click()
await settle()
await page.locator('main ul > li a').first().click()
await page.getByRole('link', { name: '一覧に戻る' }).waitFor()
await page.goBack()
await page.getByLabel('キーワード').waitFor()
console.log(`詳細を開いてブラウザの「戻る」: ${await filterState(page)}`)
const other = await context.newPage()
await other.goto(filteredUrl, { waitUntil: 'networkidle' })
console.log(`URL を別のタブで開く: ${await filterState(other)}`)
await other.close()

console.log('# 入力中のフォーム')
const title = () => page.getByLabel('タイトル').inputValue()
await page.goto(`${base}/tasks/new`, { waitUntil: 'networkidle' })
await page.getByLabel('タイトル').fill('書きかけ')
console.log(`入力した直後: ${JSON.stringify(await title())}`)
await page.getByRole('link', { name: '一覧に戻る' }).click()
await page.getByLabel('キーワード').waitFor()
await page.getByRole('link', { name: 'タスクを追加' }).click()
await page.getByLabel('タイトル').waitFor()
console.log(`一覧に移って戻る: ${JSON.stringify(await title())}`)
await page.getByLabel('タイトル').fill('書きかけ')
await page.reload({ waitUntil: 'networkidle' })
console.log(`再読み込み: ${JSON.stringify(await title())}`)

console.log('# テーマ(配色)')
const theme = (target) => target.getByLabel('配色').inputValue()
await page.goto(`${base}/`, { waitUntil: 'networkidle' })
await page.getByLabel('配色').selectOption('dark')
await page.reload({ waitUntil: 'networkidle' })
console.log(`再読み込み: ${await theme(page)}`)
const tab = await context.newPage()
await tab.goto(`${base}/`, { waitUntil: 'networkidle' })
console.log(`別のタブ: ${await theme(tab)}`)
const anotherContext = await browser.newContext()
const stranger = await anotherContext.newPage()
await stranger.goto(`${base}/`, { waitUntil: 'networkidle' })
console.log(`別のブラウザ(コンテキスト): ${await theme(stranger)}`)

console.log('# サーバのタスク')
console.log(`追加する前の件数: ${await cards(stranger)}`)
await page.goto(`${base}/tasks/new`, { waitUntil: 'networkidle' })
await page.getByLabel('タイトル').fill('別のブラウザにも見えるか')
await page.getByRole('button', { name: '追加する' }).click()
await page.waitForURL(`${base}/`)
await page.getByText('別のブラウザにも見えるか').waitFor()
console.log(`追加したブラウザ: ${await cards(page)}`)
console.log(`別のブラウザ(読み込み直す前): ${await cards(stranger)}`)
await stranger.reload({ waitUntil: 'networkidle' })
console.log(`別のブラウザ(読み込み直した後): ${await cards(stranger)}`)

await browser.close()
