import { DATA } from "@/data/resume";
import { VIDEOS } from "@/data/videos";
import { escapeXml } from "@/lib/xml";

export const dynamic = "force-static";

export function GET() {
  const urls = VIDEOS.map(
    (video) => `  <url>
    <loc>${DATA.url}${video.path}</loc>
    <video:video>
      <video:thumbnail_loc>${DATA.url}${video.thumbnail}</video:thumbnail_loc>
      <video:title>${escapeXml(video.title)}</video:title>
      <video:description>${escapeXml(video.description)}</video:description>
      <video:content_loc>${escapeXml(video.src)}</video:content_loc>
      <video:duration>${Math.max(1, Math.round(video.duration))}</video:duration>
      <video:publication_date>${video.uploadDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:uploader info="${DATA.url}">${escapeXml(DATA.name)}</video:uploader>
      <video:live>no</video:live>
    </video:video>
  </url>`
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
