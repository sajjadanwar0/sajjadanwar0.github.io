import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'export',
  agentRules: false,
  trailingSlash: true,
  images: { unoptimized: true },
  allowedDevOrigins: ['sajjadkhan.test'],
}

export default config
