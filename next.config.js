/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Task 1 (Frontend) ships with inline SVG placeholder art instead of real
  // product photos — see components/product/ProductArt.tsx. Once Task 2
  // (Backend/Upload API) returns real image URLs, add the storage domain
  // (e.g. Vercel Blob / Cloudinary) here for next/image.
  images: {
    remotePatterns: [],
  },
};

module.exports = nextConfig;
