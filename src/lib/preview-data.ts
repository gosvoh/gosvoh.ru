import {
  ARTICLE,
  PROFILE,
  getProjectScreenshots,
  type Project,
} from "@/data/site";

export function getPreviewImage(p?: Project) {
  const cover = p && getProjectScreenshots(p)[p.featured?.cover ?? 0];
  if (cover?.src.endsWith(".webp")) return { src: cover.src, photo: true };
  return { src: p?.image ?? "/assets/gosvoh.webp", photo: false };
}

export function getHeadingSize(heading: string, photo: boolean) {
  const longestWord = Math.max(
    ...heading.split(" ").map((word) => word.length),
  );
  return Math.min(
    heading.length > 18 ? 52 : 72,
    Math.floor((photo ? 880 : 1100) / longestWord),
  );
}

export function getPreviewContent(p?: Project) {
  if (!p) return { heading: PROFILE.name, topic: PROFILE.title };
  const topic =
    p.schemaType === "ScholarlyArticle"
      ? `Статья в ${ARTICLE.journal}`
      : (p.featured?.subtitle ?? p.stack?.slice(0, 3).join("  ·  "));
  return { heading: p.title, topic };
}
