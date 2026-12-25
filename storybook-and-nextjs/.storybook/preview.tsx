import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/nextjs-vite'
import { bodyClass } from '../src/components/body-class'
import { applyTheme, type Theme } from '../src/components/theme'
// アプリと同じ見た目にするために読み込む
import '../src/app/globals.css'

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    // Storybook の余白をなくし、下の decorator の地の色を端まで出す
    layout: 'fullscreen',
    // next/navigation の useRouter などを、App Router のものとして動かす
    nextjs: { appDirectory: true },
    // アクセシビリティの違反があったら、テストを失敗させる(既定は 'todo')
    a11y: { test: 'error' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  // ツールバーに「配色」の切り替えを足す。値は ThemeSelect と同じ3つ
  globalTypes: {
    theme: {
      description: '配色',
      toolbar: {
        title: '配色',
        icon: 'circlehollow',
        items: [
          { value: 'system', title: 'OS に合わせる' },
          { value: 'light', title: 'ライト' },
          { value: 'dark', title: 'ダーク' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'system',
  },
  decorators: [
    (Story, context) => {
      // アプリと同じ関数で、<html> の data-theme を付け外しする
      applyTheme(context.globals.theme as Theme)
      // layout.tsx の <body> のクラスは story には当たらないので、ここで包む
      return (
        <div className={`${bodyClass} min-h-screen p-4`}>
          <Story />
        </div>
      )
    },
  ],
})
