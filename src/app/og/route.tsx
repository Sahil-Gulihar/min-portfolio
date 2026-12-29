import { DATA } from "@/data/resume";
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export function GET(request: NextRequest) {
  const title = request.nextUrl.searchParams.get("title")?.slice(0, 120);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#a3a3a3" }}>
          {DATA.url.replace("https://www.", "")}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title && title.length > 50 ? 64 : 84,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          {title || DATA.name}
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#a3a3a3" }}>
          {title ? DATA.name : "AI and Infrastructure Engineer"}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
