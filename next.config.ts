import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingIncludes: {
    "/Avinash-Singh-Resume.pdf": [
      "./src/lib/resume-template.pdf",
      "./src/lib/fonts/**",
    ],
  },
};

export default nextConfig;
