import { DATA } from "@/data/resume";
import type { Metadata } from "next";

/** Title, description, canonical URL and share image for a page. */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const fullTitle = `${title} | ${DATA.name}`;
  const images = [
    {
      url: `/og?title=${encodeURIComponent(title)}`,
      width: 1200,
      height: 630,
      alt: fullTitle,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: DATA.name,
      locale: "en_US",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}
