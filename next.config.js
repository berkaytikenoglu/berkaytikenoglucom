/** @type {import('next').NextConfig} */
const nextConfig = {
  /* output: 'export' satırını sildik, artık SSR/Server modundayız */
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
