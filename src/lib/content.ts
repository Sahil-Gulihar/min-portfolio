import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import { VIDEOS } from "@/data/videos";

export const SITE_DESCRIPTION =
  "Sahil Gulihar is an AI and infrastructure engineer in Delhi, India. See work experience, projects, apps, open source contributions, and blog posts.";

export const SEARCH_INSTRUCTIONS =
  "Use this search API to find relevant content across this site by keyword, instead of crawling individual pages. Results are returned in Markdown.";

export const SEARCH_ENDPOINT = `${DATA.url}/.well-known/search?q={query}`;

export const SEARCH_DOCS =
  "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/";

export type Page = {
  path: string;
  title: string;
  description: string;
  body: string;
};

type Entry = {
  title: string;
  dates: string;
  description: string;
  technologies?: readonly string[];
  links?: readonly { type?: string; title?: string; href: string }[];
};

function entry(item: Entry) {
  const lines = [
    `### ${item.title.trim()}`,
    `*${item.dates}*`,
    item.description.trim(),
  ];
  if (item.technologies?.length) {
    lines.push(`Built with: ${item.technologies.join(", ")}`);
  }
  if (item.links?.length) {
    lines.push(
      item.links
        .map((l) => `- [${l.type ?? l.title}](${l.href.trim()})`)
        .join("\n")
    );
  }
  return lines.join("\n\n");
}

/** Every public page as Markdown. The single source for agents, search and MCP. */
export async function getPages(): Promise<Page[]> {
  const posts = await getBlogPosts();
  const { GitHub, X } = DATA.contact.social;

  return [
    {
      path: "/",
      title: DATA.name,
      description: SITE_DESCRIPTION,
      body: [
        `# ${DATA.name}`,
        `${DATA.description}. Based in ${DATA.location}.`,
        `## About\n\n${DATA.summary.trim()}`,
        "## Work experience",
        ...DATA.work.map(
          (w) =>
            `### ${w.title} at ${w.href ? `[${w.company}](${w.href})` : w.company}\n\n*${w.start} - ${w.end}, ${w.location}*\n\n${w.description}`
        ),
        "## Favourite projects",
        ...DATA.latestProjects.map(entry),
        "## Milestones",
        ...DATA.milestones.map(entry),
        `## Skills\n\n${DATA.skills.join(", ")}`,
        `## Links\n\n- [GitHub](${GitHub.url})\n- [X](${X.url})\n- [Contact](${DATA.url}/contact)`,
      ].join("\n\n"),
    },
    {
      path: "/projects",
      title: "Projects",
      description:
        "Projects by Sahil Gulihar: AI tools, web apps, browser extensions, and command-line utilities.",
      body: ["# Projects", ...DATA.projects.map(entry)].join("\n\n"),
    },
    {
      path: "/apps",
      title: "Apps",
      description: "Mobile apps by Sahil Gulihar for iOS and Android.",
      body: ["# Apps", ...DATA.apps.map(entry)].join("\n\n"),
    },
    {
      path: "/blog",
      title: "Blog",
      description:
        "Posts by Sahil Gulihar on software engineering, open source, and things learned while building.",
      body: [
        "# Blog",
        posts
          .map(
            (p) =>
              `- [${p.metadata.title}](${DATA.url}/blog/${p.slug}) (${p.metadata.publishedAt}): ${p.metadata.summary}`
          )
          .join("\n"),
      ].join("\n\n"),
    },
    ...posts.map((p) => ({
      path: `/blog/${p.slug}`,
      title: p.metadata.title,
      description: p.metadata.summary,
      body: `# ${p.metadata.title}\n\n*${p.metadata.publishedAt}*\n\n${p.markdown.trim()}`,
    })),
    {
      path: "/videos",
      title: "Demo videos",
      description: "Demo videos of projects and apps by Sahil Gulihar.",
      body: [
        "# Demo videos",
        VIDEOS.map((v) => `- [${v.title}](${DATA.url}${v.path})`).join("\n"),
      ].join("\n\n"),
    },
    ...VIDEOS.map((v) => ({
      path: v.path,
      title: v.title,
      description: v.description,
      body: [
        `# ${v.title}`,
        v.description,
        [{ type: "Watch the video", href: v.src }, ...v.links]
          .map((l) => `- [${l.type}](${l.href})`)
          .join("\n"),
      ].join("\n\n"),
    })),
    {
      path: "/contact",
      title: "Contact",
      description: "How to get in touch with Sahil Gulihar.",
      body: `# Contact\n\nSend a message with the form at ${DATA.url}/contact, or reach out on [X](${X.url}) or [GitHub](${GitHub.url}).`,
    },
  ];
}

export function toMarkdown(page: Page) {
  const q = JSON.stringify;
  return `---
title: ${q(page.title)}
description: ${q(page.description)}
url: ${q(DATA.url + page.path)}
agent:
  instructions: ${q(SEARCH_INSTRUCTIONS)}
  endpoint: ${q(SEARCH_ENDPOINT)}
  method: "GET"
  documentation: ${q(SEARCH_DOCS)}
---

${page.body}
`;
}

/** Keyword search over page sections, returned as Markdown. */
export async function search(query: string, limit = 8) {
  const terms = Array.from(
    new Set(query.toLowerCase().split(/[\s,;:!?()"]+/).filter(Boolean))
  ).slice(0, 20);

  const seen = new Set<string>();
  const results = (await getPages())
    .flatMap((page) =>
      page.body.split(/\n\n(?=#{2,3} )/).map((text) => {
        const lower = text.toLowerCase();
        const heading = lower.split("\n", 1)[0];
        const score = terms.reduce(
          (sum, t) =>
            sum + (heading.includes(t) ? 3 : 0) + (lower.includes(t) ? 1 : 0),
          0
        );
        return { page, text, score };
      })
    )
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    // Favourites repeat on the home page and /projects.
    .filter((r) => !seen.has(r.text) && seen.add(r.text))
    .slice(0, limit);

  if (!results.length) return "# Search results\n\nNo results found.\n";

  return `# Search results\n\n${results
    .map(({ page, text }) => {
      const body = text.replace(/^#+ .*\n*/, "").trim();
      const heading = text.split("\n", 1)[0].replace(/^#+ /, "");
      const excerpt = body.length > 600 ? `${body.slice(0, 600)}...` : body;
      return `## ${heading}\n\nSource: ${DATA.url}${page.path}\n\n${excerpt}`;
    })
    .join("\n\n")}\n`;
}
