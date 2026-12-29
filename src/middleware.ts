import { NextResponse, type NextRequest } from "next/server";

/** Serve pages as Markdown for `Accept: text/markdown` or a `.md` suffix. */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const suffixed = pathname.endsWith(".md");

  if (suffixed || prefersMarkdown(request.headers.get("accept") ?? "")) {
    const path = suffixed ? pathname.slice(0, -3) : pathname;
    const url = request.nextUrl.clone();
    url.pathname = path === "/" || path === "/index" ? "/md" : `/md${path}`;
    return NextResponse.rewrite(url);
  }

  const response = NextResponse.next();
  // Keep Next's own values: some hosts replace the header instead of merging it.
  response.headers.set(
    "Vary",
    "RSC, Next-Router-State-Tree, Next-Router-Prefetch, Accept"
  );
  return response;
}

function prefersMarkdown(accept: string) {
  const quality = (type: string) => {
    const part = accept
      .toLowerCase()
      .split(",")
      .find((p) => p.split(";")[0].trim() === type);
    if (!part) return 0;
    const q = part.match(/;\s*q=([\d.]+)/);
    return q ? Number(q[1]) : 1;
  };
  const markdown = quality("text/markdown");
  return markdown > 0 && markdown >= quality("text/html");
}

export const config = {
  matcher: [
    // Pages only: skip API routes, internals and anything with a file extension.
    "/((?!api/|_next/|md(?:/|$)|mcp(?:/|$)|og$|\\.well-known/|.*\\..*).*)",
    "/((?!\\.well-known/).*\\.md)",
  ],
};
