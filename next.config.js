/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve images as plain static files instead of through Vercel Image Optimization,
    // whose free (Hobby) limits the site was exceeding. Images in /public are pre-resized
    // (max 1920px, 1200px for staff portraits) so this stays fast — keep new uploads small too.
    unoptimized: true,
  },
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
