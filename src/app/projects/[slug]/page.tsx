import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import WorkPage from "@/components/WorkPage";

export const dynamicParams = false;
export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };
async function project({ params }: Props) {
  const { slug } = await params;
  return PROJECTS.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return pageMetadata(await project(props));
}
export default async function ProjectPage(props: Props) {
  return <WorkPage p={await project(props)} />;
}
