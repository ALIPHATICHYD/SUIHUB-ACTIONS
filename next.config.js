/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for Walrus deployment
  output: 'export',
  
  // Add trailing slashes for better compatibility
  trailingSlash: true,
  
  // Disable image optimization (not supported in static export)
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
