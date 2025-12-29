/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 👈 This is required for static HTML export
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
