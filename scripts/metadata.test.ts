import { expect, test } from "bun:test";
import {
  ARTICLE,
  ORIGIN,
  PROFILE,
  PROJECTS,
  PUBLICATION,
} from "../src/data/site";
import {
  getPreviewContent,
  getHeadingSize,
  getPreviewImage,
} from "../src/lib/preview-data";
import { pageMetadata } from "../src/lib/seo";
import { preview } from "../src/lib/preview";
import sharp from "sharp";

test("генератор создаёт PNG для профиля, проекта и статьи", async () => {
  const project = PROJECTS.find((p) => p.slug === "lms")!;
  for (const work of [undefined, project, PUBLICATION]) {
    const result = await preview(work);
    expect(result.status).toBe(200);
    expect(result.headers.get("content-type")).toBe("image/png");
    const image = sharp(Buffer.from(await result.arrayBuffer()));
    expect(await image.metadata()).toMatchObject({
      format: "png",
      width: 1200,
      height: 630,
    });
  }
}, 15000);

test("семантические типы работ не зависят от фильтров каталога", () => {
  const byType = (type: string) =>
    PROJECTS.filter((project) => project.schemaType === type)
      .map((project) => project.slug)
      .sort();
  expect(byType("WebSite")).toEqual([
    "biocon",
    "biotech-faculty",
    "biotech-foundation",
    "biotech-industries",
    "fest",
    "nmed",
    "serova",
    "wish",
  ]);
  expect(byType("WebApplication")).toEqual([
    "interests",
    "kover",
    "lms",
    "lms-vks",
    "wedding",
    "worktime",
  ]);
  expect(byType("SoftwareApplication")).toEqual(["sveden"]);
  expect(byType("SoftwareSourceCode")).toEqual([
    "editorjs-renderer",
    "get-exp",
  ]);
  expect(byType("ScholarlyArticle")).toEqual([]);
  expect(PUBLICATION.schemaType).toBe("ScholarlyArticle");
});

test("метаданные статьи сохраняют соавторство, журнал и ссылку на отдельную страницу", () => {
  const meta = pageMetadata({ ...PUBLICATION });
  expect(meta.title).toContain(PROFILE.name);
  expect(meta.description).toContain("соавтор");
  expect(meta.description).toContain(ARTICLE.journal);
  expect(meta.alternates?.canonical).toBe(ORIGIN + "/publications/narupa/");
  expect(meta.openGraph).toMatchObject({
    type: "article",
    url: meta.alternates?.canonical,
  });
  expect(getPreviewContent(PUBLICATION).topic).toBe(
    "Статья в " + ARTICLE.journal,
  );
});

test("у главной, избранного и обычного проекта свои подписи на обложке", () => {
  expect(getPreviewContent()).toEqual({
    heading: PROFILE.name,
    topic: PROFILE.title,
  });
  const featured = PROJECTS.find((project) => project.slug === "lms")!;
  expect(getPreviewContent(featured).topic).toBe(featured.featured!.subtitle);
  const desktop = PROJECTS.find((project) => project.slug === "sveden")!;
  expect(getPreviewContent(desktop).topic).toBe(
    desktop.stack!.slice(0, 3).join("  ·  "),
  );
});

test("для превью выбирается заданный скриншот, при отсутствии WebP используется логотип", () => {
  const image = (slug: string) =>
    getPreviewImage(PROJECTS.find((p) => p.slug === slug));
  expect(image("lms")).toEqual({
    src: "/assets/screenshots/lms/lms-03.webp",
    photo: true,
  });
  expect(image("biotech-foundation").src).toEndWith(
    "biotech-foundation-01.webp",
  );
  expect(image("get-exp")).toEqual({
    src: "/assets/logos/get-exp.webp",
    photo: false,
  });
  expect(getPreviewImage(PUBLICATION)).toEqual({
    src: PUBLICATION.image,
    photo: false,
  });
  expect(getPreviewImage()).toEqual({
    src: "/assets/gosvoh.webp",
    photo: false,
  });
});

test("размер заголовка зависит от длины текста, самого длинного слова и ширины обложки", () => {
  expect(getHeadingSize("BIOCON", true)).toBe(72);
  expect(getHeadingSize("Факультет биотехнологий ИТМО", true)).toBe(52);
  const word = "a".repeat(25);
  expect(getHeadingSize(word, true)).toBe(35);
  expect(getHeadingSize(word, false)).toBe(44);
});
