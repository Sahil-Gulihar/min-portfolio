import { DATA } from "@/data/resume";
import { getPages, toMarkdown } from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { params: { slug?: string[] } };

export async function generateStaticParams() {
  return (await getPages()).map((p) => ({
    slug: p.path.split("/").filter(Boolean),
  }));
}

export async function GET(_: Request, { params }: Params) {
  const path = `/${(params.slug ?? []).join("/")}`;
  const page = (await getPages()).find((p) => p.path === path);
  if (!page) return new Response("Not found\n", { status: 404 });

  return new Response(toMarkdown(page), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: `<${DATA.url}${path}>; rel="canonical"`,
    },
  });
}
