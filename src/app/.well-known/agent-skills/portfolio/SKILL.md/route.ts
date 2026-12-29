import { SKILL_MD } from "@/lib/skill";

export const dynamic = "force-static";

export function GET() {
  return new Response(SKILL_MD, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
