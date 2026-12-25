// 通知と入力で、どのコンポーネントが何回描画されたかを数える
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/renders.mjs http://localhost:3000
// next dev では Strict Mode が描画を2回呼ぶので、build したもので数える
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:3000'
const NAMES = ['Toast', 'NotifyButton', 'DraftInput', 'CharCount', 'Bystander']
const browser = await chromium.launch()
const page = await browser.newPage()

let counts = {}
page.on('console', (message) => {
  const name = message.text().split('render:')[1]
  if (name) counts[name] = (counts[name] ?? 0) + 1
})

async function count(action) {
  counts = {}
  await action()
  await page.waitForTimeout(500)
  return NAMES.map((name) => `${name}=${counts[name] ?? 0}`).join(' ')
}

for (const route of ['/lab/one', '/lab/split', '/lab/zustand']) {
  await page.goto(`${base}${route}`, { waitUntil: 'networkidle' })
  console.log(route)
  console.log(`  通知する(1回目): ${await count(() => page.getByRole('button', { name: '通知する' }).click())}`)
  console.log(
    `  10字入力      : ${await count(() => page.getByLabel('下書き').pressSequentially('abcdefghij', { delay: 50 }))}`,
  )
}

await browser.close()
