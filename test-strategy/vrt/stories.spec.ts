import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

// ビルドした Storybook の一覧から、story を全部取り出す
const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8'))
// 'no-vrt' を付けた story(今日の日付を表示するもの)は撮らない
const stories = Object.values<{ id: string; type: string; tags: string[] }>(entries).filter(
  (entry) => entry.type === 'story' && !entry.tags.includes('no-vrt'),
)

for (const story of stories) {
  test(story.id, async ({ page }) => {
    await page.goto(`/iframe.html?id=${story.id}&viewMode=story`)
    // story が描画されるまで待つ
    await page.locator('#storybook-root > *').first().waitFor()
    await expect(page).toHaveScreenshot(`${story.id}.png`, { fullPage: true })
  })
}
