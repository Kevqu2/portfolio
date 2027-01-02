/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // The homepage is the island in public/island (source in island/).
  // Delete this block to go back to app/page.tsx.
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/island/index.html' }] };
  },
};

export default nextConfig;

