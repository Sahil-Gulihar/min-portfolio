import { DATA } from "@/data/resume";
import { getPages, search, toMarkdown } from "@/lib/content";

// A stateless, read-only MCP server (Streamable HTTP, JSON responses).

const VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id",
};

const annotations = { readOnlyHint: true, openWorldHint: false };

const TOOLS = [
  {
    name: "search_site",
    description: `Search ${DATA.name}'s work experience, projects, apps, and blog posts by keyword.`,
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Search keywords" } },
      required: ["query"],
    },
    annotations,
  },
  {
    name: "get_page",
    description:
      "Read a page of the site as Markdown. Paths: /, /projects, /apps, /blog, /contact, or a post such as /blog/{slug}.",
    inputSchema: {
      type: "object",
      properties: { path: { type: "string", description: "Page path" } },
      required: ["path"],
    },
    annotations,
  },
];

async function callTool(name: unknown, args: Record<string, unknown> = {}) {
  const text = (value: string, isError = false) => ({
    content: [{ type: "text", text: value }],
    isError,
  });

  if (name === "search_site") {
    if (typeof args.query !== "string" || !args.query.trim()) {
      return text("query must be a non-empty string", true);
    }
    return text(await search(args.query.slice(0, 200)));
  }
  if (name === "get_page") {
    const pages = await getPages();
    const page = pages.find((p) => p.path === args.path);
    return page
      ? text(toMarkdown(page))
      : text(
          `Page not found. Available: ${pages.map((p) => p.path).join(", ")}`,
          true
        );
  }
  return null;
}

export async function POST(request: Request) {
  const reply = (body: object, status = 200) =>
    Response.json({ jsonrpc: "2.0", ...body }, { status, headers: CORS });
  const fail = (id: unknown, code: number, message: string, status = 200) =>
    reply({ id: id ?? null, error: { code, message } }, status);

  let message: any;
  try {
    message = await request.json();
  } catch {
    return fail(null, -32700, "Parse error", 400);
  }
  if (message?.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return fail(message?.id, -32600, "Invalid request", 400);
  }

  const { id, method, params } = message;
  // Notifications get no response body.
  if (id === undefined) return new Response(null, { status: 202, headers: CORS });

  switch (method) {
    case "initialize":
      return reply({
        id,
        result: {
          protocolVersion: VERSIONS.includes(params?.protocolVersion)
            ? params.protocolVersion
            : VERSIONS[0],
          capabilities: { tools: {} },
          serverInfo: {
            name: "com.sahilgulihar/portfolio",
            title: `${DATA.name} portfolio`,
            version: "1.0.0",
          },
        },
      });
    case "ping":
      return reply({ id, result: {} });
    case "tools/list":
      return reply({ id, result: { tools: TOOLS } });
    case "tools/call": {
      const result = await callTool(params?.name, params?.arguments);
      return result
        ? reply({ id, result })
        : fail(id, -32602, `Unknown tool: ${params?.name}`);
    }
    default:
      return fail(id, -32601, "Method not found");
  }
}

export function GET() {
  return new Response("This MCP server accepts POST requests only.\n", {
    status: 405,
    headers: { ...CORS, Allow: "POST, OPTIONS" },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
