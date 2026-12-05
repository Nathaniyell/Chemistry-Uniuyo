/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/staff/teaching-staff/emmmanuel-uwah",
        destination: "/staff/teaching-staff/emmanuel-uwah",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
