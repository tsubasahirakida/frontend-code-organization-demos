import { defineConfig, devices } from '@playwright/test'

// 見た目の差分テスト。npm run build-storybook で作った静的ファイルを配信して、story を撮る
const port = Number(process.env.VRT_PORT ?? 6007)

export default defineConfig({
  testDir: './vrt',
  reporter: 'line',
  expect: {
    // 1ピクセルの色がどこまで違っても「同じ」とみなすか。0 から 1 で、既定は 0.2。
    // 既定のままだと、blue-700 を blue-800 に変えても失敗しない
    toHaveScreenshot: { threshold: 0 },
  },
  use: {
    baseURL: `http://localhost:${port}`,
    // 画面の大きさと配色を固定する。どちらかが違うと、画像が丸ごと変わる
    viewport: { width: 640, height: 360 },
    colorScheme: 'light',
  },
  projects: [{ name: 'chromium', use: { browserName: devices['Desktop Chrome'].defaultBrowserType } }],
  webServer: {
    command: `npx vite preview --outDir storybook-static --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
  },
})
