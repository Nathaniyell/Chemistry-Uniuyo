/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Old URL from a typo in the staff data ("emmmanuel").
      {
        source: "/staff/teaching-staff/emmmanuel-uwah",
        destination: "/staff/teaching-staff/emmanuel-uwah",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
