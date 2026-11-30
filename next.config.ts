import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
  // Force new bundle generation - CACHE-BUST v3.0
  generateBuildId: async () => {
    // Use timestamp to force new build ID every deployment
    return `build-${Date.now()}`
  },
  // Force new chunk hashes by excluding old build artifacts
  outputFileTracingExcludes: {
    '*': [
      '.next/cache/**',
      '.next/server/**',
      '.next/static/chunks/**'
    ]
  },
}

export default nextConfig
