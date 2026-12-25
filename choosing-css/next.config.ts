import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Tailwind CSS を Turbopack のローダーで処理する
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  // styled-components の SWC 変換を有効にする
  compiler: {
    styledComponents: true,
  },
  // AGENTS.md の書き込みと、アップグレードの案内を止める
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
