/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'instalesoft.com.br',
        pathname: '/**', // Permite qualquer imagem desse site
      },
      {
        protocol: 'http',
        hostname: 'instalesoft.com.br',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
