import { defineMain } from '@storybook/nextjs-vite/node'
import tailwindcss from '@tailwindcss/vite'

export default defineMain({
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  framework: '@storybook/nextjs-vite',
  // 匿名の利用データを送らない
  core: { disableTelemetry: true },
  features: { experimentalRSC: true },
  // Storybook は Vite で動くので、next.config.ts の Turbopack のローダーは使われない。
  // Tailwind CSS は Vite のプラグインで処理する
  async viteFinal(config) {
    const { mergeConfig } = await import('vite')
    return mergeConfig(config, { plugins: [tailwindcss()] })
  },
})
