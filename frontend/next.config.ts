import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable the bottom-left Next.js dev indicator ("N" badge)
  devIndicators: false,
  trailingSlash: false,

  async redirects() {
    return [{ source: "/contact", destination: "/contact-us", permanent: true }];
  },

  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          {
            key: "Access-Control-Allow-Origin",
            value: process.env.CLIENT_URL || "https://orvixstudio.com",
          },
          { key: "Access-Control-Allow-Methods", value: "GET,OPTIONS,PATCH,DELETE,POST,PUT" },
          {
            key: "Access-Control-Allow-Headers",
            value: "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
