import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Since we are deploying to a custom domain (urice.online), no basePath is needed.
  basePath: '',
  assetPrefix: '',
};

export default nextConfig;
