import { DATA } from "@/data/resume";

export const dynamic = "force-static";

export function GET() {
  const body = {
    linkset: [
      {
        anchor: `${DATA.url}/.well-known/search`,
        "service-desc": [
          { href: `${DATA.url}/openapi.json`, type: "application/json" },
        ],
        "service-doc": [{ href: `${DATA.url}/llms.txt`, type: "text/plain" }],
      },
    ],
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      "Content-Type":
        'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
      "Access-Control-Allow-Origin": "*",
    },
  });
}
