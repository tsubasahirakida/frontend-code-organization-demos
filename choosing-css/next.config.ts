import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // AGENTS.md の書き込みと、アップグレードの案内を止める
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
