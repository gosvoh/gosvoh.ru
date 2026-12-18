import { profileMarkdown } from "@/lib/llms";

export const dynamic = "force-static";
export function GET() {
  return new Response(profileMarkdown(false), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
