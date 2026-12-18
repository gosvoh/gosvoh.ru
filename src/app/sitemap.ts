import type { MetadataRoute } from "next";
import { ORIGIN, PROJECTS, PUBLICATION, projectPath } from "@/data/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: ORIGIN + "/" },
    ...[...PROJECTS, PUBLICATION].map((p) => ({
      url: ORIGIN + projectPath(p),
    })),
  ];
}
