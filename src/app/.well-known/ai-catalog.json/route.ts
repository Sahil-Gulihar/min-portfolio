import { DATA } from "@/data/resume";

export const dynamic = "force-static";

const host = new URL(DATA.url).hostname;

export function GET() {
  const body = {
    specVersion: "0.9",
    host: { displayName: DATA.name, identifier: DATA.url },
    entries: [
      {
        identifier: `urn:air:${host}:portfolio:mcp`,
        displayName: `${DATA.name} portfolio`,
        type: "application/mcp-server-card+json",
        url: `${DATA.url}/mcp/server-card`,
        representativeQueries: [
          `What has ${DATA.name} worked on?`,
          `Which open source projects has ${DATA.name} contributed to?`,
          `Does ${DATA.name} have infrastructure experience?`,
        ],
      },
    ],
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      "Content-Type": "application/ai-catalog+json",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
