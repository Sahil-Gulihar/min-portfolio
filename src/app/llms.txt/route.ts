import { DATA } from "@/data/resume";
import { getPages, SITE_DESCRIPTION } from "@/lib/content";

export const dynamic = "force-static";

export async function GET() {
  const pages = await getPages();
  const link = (p: (typeof pages)[number]) =>
    `- [${p.title}](${DATA.url}${p.path === "/" ? "/index" : p.path}.md): ${p.description}`;
  const isPost = (p: (typeof pages)[number]) => p.path.startsWith("/blog/");
  const isVideo = (p: (typeof pages)[number]) => p.path.startsWith("/videos/");

  const body = `# ${DATA.name}

> ${SITE_DESCRIPTION}

Every page is also available as Markdown: add \`.md\` to its URL or send \`Accept: text/markdown\`.

## Pages

${pages.filter((p) => !isPost(p) && !isVideo(p)).map(link).join("\n")}

## Blog posts

${pages.filter(isPost).map(link).join("\n")}

## Demo videos

${pages.filter(isVideo).map(link).join("\n")}

## Tools

- [Search](${DATA.url}/.well-known/search?q=projects): keyword search across the site, returned as Markdown
- [MCP server card](${DATA.url}/mcp/server-card): read-only MCP server for searching and reading the site
- [RSS feed](${DATA.url}/rss.xml): new blog posts
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
