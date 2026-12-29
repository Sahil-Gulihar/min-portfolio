import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();
  return [
    ...["", "/projects", "/apps", "/blog", "/contact"].map((path) => ({
      url: `${DATA.url}${path}`,
    })),
    ...posts.map((post) => ({
      url: `${DATA.url}/blog/${post.slug}`,
      lastModified: post.metadata.publishedAt,
    })),
  ];
}
