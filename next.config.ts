import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/signin.html", destination: "/signin", permanent: true },
      { source: "/signup.html", destination: "/signup", permanent: true },
      { source: "/blog-grid.html", destination: "/blog-grid", permanent: true },
      { source: "/blog-single.html", destination: "/blog-single", permanent: true },
      { source: "/404.html", destination: "/404", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
