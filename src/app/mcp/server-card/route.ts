import { DATA } from "@/data/resume";

export const dynamic = "force-static";

export function GET() {
  const card = {
    $schema:
      "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    name: "com.sahilgulihar/portfolio",
    version: "1.0.0",
    title: `${DATA.name} portfolio`,
    description: `Search and read ${DATA.name}'s work, projects, and blog posts.`,
    remotes: [{ type: "streamable-http", url: `${DATA.url}/mcp` }],
  };
  return new Response(JSON.stringify(card, null, 2), {
    headers: {
      "Content-Type": "application/mcp-server-card+json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
