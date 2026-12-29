import { DATA } from "@/data/resume";
import { SKILL, SKILL_MD } from "@/lib/skill";
import { createHash } from "crypto";

export const dynamic = "force-static";

export function GET() {
  return Response.json(
    {
      $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
      skills: [
        {
          ...SKILL,
          type: "skill-md",
          url: `${DATA.url}/.well-known/agent-skills/${SKILL.name}/SKILL.md`,
          digest: `sha256:${createHash("sha256").update(SKILL_MD).digest("hex")}`,
        },
      ],
    },
    { headers: { "Access-Control-Allow-Origin": "*" } }
  );
}
