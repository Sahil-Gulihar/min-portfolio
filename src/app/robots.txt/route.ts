import { DATA } from "@/data/resume";

export const dynamic = "force-static";

// Everyone may crawl. AI may search and cite the site, but not train on it.
const RULES = `Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /api/`;

const AI_AGENTS = [
  // Search and answers
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Amzn-SearchBot",
  "DuckAssistBot",
  "Meta-WebIndexer",
  // Training
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
];

const group = (agents: string[]) =>
  `${agents.map((a) => `User-agent: ${a}`).join("\n")}\n${RULES}`;

export function GET() {
  const body = [
    group(["*"]),
    group(AI_AGENTS),
    `Sitemap: ${DATA.url}/sitemap.xml\nSitemap: ${DATA.url}/video-sitemap.xml`,
    `Agentmap: ${DATA.url}/.well-known/ai-catalog.json`,
  ].join("\n\n");
  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
