import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { getVideo, VIDEOS } from "@/data/videos";
import { pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return VIDEOS.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const video = getVideo(params.slug);
  if (!video) notFound();

  const metadata = pageMetadata(video);
  const images = [{ url: video.thumbnail, alt: video.title }];
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, images },
    twitter: { ...metadata.twitter, images },
  };
}

export default function VideoPage({ params }: Props) {
  const video = getVideo(params.slug);
  if (!video) notFound();

  return (
    <article>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: video.title,
            description: video.description,
            thumbnailUrl: [`${DATA.url}${video.thumbnail}`],
            uploadDate: video.uploadDate,
            duration: `PT${Math.max(1, Math.round(video.duration))}S`,
            contentUrl: video.src,
            url: `${DATA.url}${video.path}`,
            width: video.width,
            height: video.height,
            creator: { "@type": "Person", name: DATA.name, url: DATA.url },
          }),
        }}
      />
      <h1 className="text-2xl font-medium tracking-tighter">{video.title}</h1>
      <time
        dateTime={video.uploadDate}
        className="mt-2 block text-sm text-muted-foreground"
      >
        {formatDate(video.uploadDate.slice(0, 10))}
      </time>
      <video
        src={video.src}
        poster={video.thumbnail}
        width={video.width}
        height={video.height}
        controls
        playsInline
        preload="metadata"
        className="mx-auto mt-6 h-auto max-h-[65vh] w-auto max-w-full rounded-lg border"
      />
      <p className="mt-6 text-pretty">{video.description}</p>
      <div className="mt-4 flex flex-wrap gap-1">
        {video.technologies.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-4 text-sm underline underline-offset-4">
        {video.links.map((link) => (
          <Link key={link.href} href={link.href} target="_blank">
            {link.type}
          </Link>
        ))}
        <Link href="/videos">All demo videos</Link>
      </div>
    </article>
  );
}
