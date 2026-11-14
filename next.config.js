/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },

  async redirects() {
    return [
      {
        source: '/manual/:image',
        destination: 'https://www.instalesoft.com.br/manuais/:image',
        permanent: true,
      },

      // Compatibilidade com firmware já em campo (domínio antigo)
      {
        source: '/manual-ble/:file',
        has: [{ type: 'host', value: '(www\\.)?softeletronica\\.com\\.br' }],
        destination: 'https://www.instalesoft.com.br/extrasite/:file',
        permanent: false, // 307: dá para trocar depois sem cache no navegador
      },
    ];
  },
};

module.exports = nextConfig;

