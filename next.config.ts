import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
};

export default nextConfig;
