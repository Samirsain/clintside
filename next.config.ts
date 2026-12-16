import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/our-approach",
        destination: "/companionship-information",
        permanent: true,
      },
      {
        source: "/male-companionship",
        destination: "/companionship-information",
        permanent: true,
      },
      {
        source: "/safety",
        destination: "/safety-and-consent",
        permanent: true,
      },
      {
        source: "/journal/:path*",
        destination: "/companionship-information",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
