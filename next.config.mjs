/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/privacy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/advertiser-disclosure',
        destination: '/disclaimer',
        permanent: true,
      },
      {
        source: '/editorial-policy',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/savings',
        destination: '/savings-rates',
        permanent: true,
      },
      {
        source: '/cds',
        destination: '/cd-rates',
        permanent: true,
      },
      {
        source: '/learn/how-high-yield-savings-accounts-work',
        destination: '/learn/what-is-apy-and-how-compound-interest-works',
        permanent: false,
      },
      {
        source: '/learn/hysa-vs-cd',
        destination: '/learn/high-yield-savings-vs-cd',
        permanent: false,
      },
      {
        source: '/learn/fdic-insurance-explained',
        destination: '/learn/how-fdic-insurance-protects-deposits',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
