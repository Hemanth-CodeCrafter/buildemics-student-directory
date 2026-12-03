import type { NextConfig } from 'next';

const config: NextConfig = {
  serverExternalPackages: ['pdfjs-dist'],
  outputFileTracingRoot: process.cwd(),
};

export default config;