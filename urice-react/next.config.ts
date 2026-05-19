import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: isProd ? '/URICE' : '',
  assetPrefix: isProd ? '/URICE' : '',
};

export default nextConfig;
