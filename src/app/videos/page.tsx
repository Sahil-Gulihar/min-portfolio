import { VIDEOS } from "@/data/videos";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMetadata({
  path: "/videos",
  title: "Demo videos",
  description:
    "Demo videos of projects and apps by Sahil Gulihar: AI tools, web apps, mobile apps, and command-line utilities.",
});

export default function VideosPage() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-medium tracking-tighter">
        Demo videos
      </h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {VIDEOS.map((video) => (
          <Link key={video.slug} href={video.path} className="space-y-2">
            <Image
              src={video.thumbnail}
              alt=""
              width={video.width}
              height={video.height}
              sizes="(min-width: 640px) 312px, 100vw"
              className="h-44 w-full rounded-lg border object-cover object-top"
            />
            <h2 className="text-sm tracking-tight">{video.title}</h2>
          </Link>
        ))}
      </div>
    </section>
  );
}
