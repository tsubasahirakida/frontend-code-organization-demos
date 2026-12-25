// Server Action を props で渡す形で、追加と状態の変更が動くかを確かめる。
// 先に npm run build && npm start を実行してから、node scripts/check-actions.mjs
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()

for (const javaScriptEnabled of [true, false]) {
  const context = await browser.newContext({ javaScriptEnabled })
  const page = await context.newPage()
  console.log('## javaScriptEnabled', javaScriptEnabled)

  // 空白だけのタイトルで送ると、エラーが表示される
  await page.goto(`${base}/tasks/new`)
  await page.getByRole('textbox', { name: 'タイトル' }).fill(' ')
  await page.getByRole('button', { name: '追加する' }).click()
  await page.getByText('タイトルを入力してください').waitFor()
  console.log('検証エラー: 表示された')

  // 追加すると一覧に戻り、追加したタスクが出る
  const title = `確認用 ${javaScriptEnabled} ${Date.now()}`
  await page.getByRole('textbox', { name: 'タイトル' }).fill(title)
  await page.getByRole('button', { name: '追加する' }).click()
  await page.getByRole('link', { name: title }).waitFor()
  console.log('追加:', new URL(page.url()).pathname, 'の一覧に出た')

  // 詳細で状態を変えると、そのボタンが押せなくなる
  await page.getByRole('link', { name: title }).click()
  await page.getByRole('button', { name: '完了にする' }).click()
  await page.locator('button:disabled', { hasText: '完了にする' }).waitFor()
  console.log('状態の変更: 「完了にする」が無効になった')

  await context.close()
}
await browser.close()
