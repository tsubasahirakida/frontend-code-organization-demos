import { expect, test } from '@playwright/test'

test('タスクを追加すると一覧に出て、状態を変えられる', async ({ page }) => {
  // 初期データと重ならないタイトルにする
  const title = `見積書を送る ${Date.now()}`
  // 期限は「今日」。期限当日は、まだ期限切れではない
  const today = new Date().toLocaleDateString('sv-SE')

  await page.goto('/')
  await page.getByRole('link', { name: 'タスクを追加' }).click()
  await page.getByLabel('タイトル').fill(title)
  await page.getByLabel('期限').fill(today)
  await page.getByLabel('ラベル(カンマか読点で区切る)').fill('経理、経理')
  await page.getByRole('button', { name: '追加する' }).click()

  const card = page.getByRole('listitem').filter({ hasText: title })
  await expect(card.getByText('#経理')).toHaveCount(1)
  await expect(card.getByText('期限切れ')).toHaveCount(0)

  await card.getByRole('link', { name: title }).click()
  await page.getByRole('button', { name: '進行中にする' }).click()
  // 今の状態のボタンは押せなくなる
  await expect(page.getByRole('button', { name: '進行中にする' })).toBeDisabled()
})
