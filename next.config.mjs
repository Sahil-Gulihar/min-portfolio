/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Search and MCP read blog posts at request time.
    outputFileTracingIncludes: {
      "/.well-known/search": ["./content/**/*"],
      "/mcp": ["./content/**/*"],
    },
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: [
              '</.well-known/api-catalog>; rel="api-catalog"',
              '</.well-known/ai-catalog.json>; rel="ai-catalog"',
              '</openapi.json>; rel="service-desc"; type="application/json"',
              '</llms.txt>; rel="describedby"; type="text/plain"',
            ].join(", "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
