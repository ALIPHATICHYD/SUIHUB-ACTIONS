/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },



    output: 'export',
    trailingSlash: true,
    images: {
      unoptimized: true
    },
    experimental: {

  }
}

export default nextConfig
