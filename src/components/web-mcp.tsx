"use client";

import { useEffect } from "react";

const description =
  "Search this portfolio's work experience, projects, apps, and blog posts by keyword. Returns Markdown.";
const inputSchema = {
  type: "object",
  properties: { query: { type: "string", description: "Search keywords" } },
  required: ["query"],
};
const annotations = { readOnlyHint: true };

async function execute({ query }: { query: string }) {
  const res = await fetch(
    `/.well-known/search?q=${encodeURIComponent(query)}`
  );
  return { content: [{ type: "text", text: await res.text() }] };
}

/** Offers site search to in-browser AI agents where WebMCP is available. */
export function WebMcp() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const manager = (window as any).toolManager;
    const context =
      (document as any).modelContext ?? (navigator as any).modelContext;
    const name = "search_site";

    const register = async () => {
      if (manager?.registerTool) {
        await manager.registerTool(
          {
            name,
            title: "Search site",
            annotations,
            naturalLanguageProperties: {
              description,
              inputSchema,
              outputSchema: { type: "object" },
            },
            execute,
          },
          { signal }
        );
      } else if (context?.registerTool) {
        await context.registerTool(
          { name, title: "Search site", description, inputSchema, annotations, execute },
          { signal }
        );
      }
    };
    // Experimental API: a failure here must never affect the page.
    register().catch(() => {});
    return () => controller.abort();
  }, []);

  return null;
}
