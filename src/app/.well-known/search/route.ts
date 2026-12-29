import { search } from "@/lib/content";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim().slice(0, 200);
  const headers = {
    "Content-Type": "text/markdown; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "X-Robots-Tag": "noindex",
  };
  if (!query) {
    return new Response("Add a search query, for example ?q=rust\n", {
      status: 400,
      headers,
    });
  }
  return new Response(await search(query), { headers });
}
