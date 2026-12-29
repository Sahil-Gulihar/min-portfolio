import { DATA } from "@/data/resume";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    openapi: "3.1.0",
    info: {
      title: `${DATA.name} site search`,
      version: "1.0.0",
      description: "Read-only keyword search. No authentication needed.",
    },
    servers: [{ url: DATA.url }],
    paths: {
      "/.well-known/search": {
        get: {
          operationId: "searchSite",
          summary: "Search the site",
          parameters: [
            {
              name: "q",
              in: "query",
              required: true,
              description: "Search keywords",
              schema: { type: "string" },
            },
          ],
          responses: {
            "200": {
              description: "Matching content",
              content: { "text/markdown": { schema: { type: "string" } } },
            },
            "400": { description: "The q parameter is missing" },
          },
        },
      },
    },
  });
}
