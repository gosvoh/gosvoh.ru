import { PROJECTS, PUBLICATION } from "@/data/site";
import { preview } from "@/lib/preview";

export const dynamic = "force-static";
export const dynamicParams = false;
const works = [...PROJECTS, PUBLICATION];
export function generateStaticParams() {
  return ["profile", ...works.map((p) => p.slug)].map((slug) => ({ slug }));
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = works.find((p) => p.slug === slug);
  if (!project && slug !== "profile")
    return new Response(null, { status: 404 });
  return preview(project);
}
