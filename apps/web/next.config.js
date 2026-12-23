/** @type {import('next').NextConfig} */
const nextConfig = {
  // Compile TypeScript files imported from our monorepo's @codeframe/shared package
  transpilePackages: ["@codeframe/shared"],

  // Allow Chrome Extension / browser requests to call our /api/* routes from other origins (CORS)
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, OPTIONS" },
          {
            key: "Access-Control-Allow-Headers",
            value: "Content-Type, Authorization",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
