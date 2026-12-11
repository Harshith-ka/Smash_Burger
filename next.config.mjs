/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Prevents double mount WebGL canvas context issues in dev
  transpilePackages: ['three'],
};

export default nextConfig;
