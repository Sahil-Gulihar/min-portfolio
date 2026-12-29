import BlurFade from "@/components/magicui/blur-fade";
import { getBlogPosts } from "@/data/blog";
import { pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Blog",
  description:
    "Posts by Sahil Gulihar on software engineering, open source, and things learned while building.",
});

const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section>
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div className="flex items-baseline justify-between mb-8">
          <h1 className="font-medium text-2xl tracking-tighter">Blog</h1>
          <a
            href="/rss.xml"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            RSS
          </a>
        </div>
      </BlurFade>
      {posts.map((post, id) => (
        <BlurFade delay={BLUR_FADE_DELAY * 2 + id * 0.05} key={post.slug}>
          <Link
            className="flex flex-col space-y-1 mb-6"
            href={`/blog/${post.slug}`}
          >
            <h2 className="tracking-tight">{post.metadata.title}</h2>
            <p className="text-sm text-muted-foreground">
              {post.metadata.summary}
            </p>
            <time
              dateTime={post.metadata.publishedAt}
              className="text-xs text-muted-foreground"
            >
              {formatDate(post.metadata.publishedAt)}
            </time>
          </Link>
        </BlurFade>
      ))}
    </section>
  );
}
