import { defineConfig, devices } from '@playwright/test'

// E2E テスト。本番用にビルドしたアプリを起動して、ブラウザで操作する
const port = Number(process.env.E2E_PORT ?? 3000)

export default defineConfig({
  testDir: './e2e',
  reporter: 'line',
  use: { baseURL: `http://localhost:${port}` },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run build && npm run start -- -p ${port}`,
    url: `http://localhost:${port}`,
    // すでに動いているサーバを使うと、別のアプリや古いビルドを試してしまう
    reuseExistingServer: false,
  },
})
