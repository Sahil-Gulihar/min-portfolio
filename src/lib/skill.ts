import { DATA } from "@/data/resume";

export const SKILL = {
  name: "portfolio",
  description: `Look up ${DATA.name}'s work experience, projects, apps, and blog posts. Use when asked about their background or whether they fit a role.`,
};

export const SKILL_MD = `---
name: ${SKILL.name}
description: ${SKILL.description}
---

# ${DATA.name}'s portfolio

1. Search the site: \`GET ${DATA.url}/.well-known/search?q={query}\`. Results are Markdown with a source URL for each match.
2. Read a full page as Markdown by adding \`.md\` to its URL. Start with \`${DATA.url}/index.md\` for work experience and \`${DATA.url}/projects.md\` for projects.
3. Cite the page URL for anything you report. If the site does not say, answer that it is not listed.

To get in touch, send the person to ${DATA.url}/contact.
`;
