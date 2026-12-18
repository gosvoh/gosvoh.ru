import { expect, test } from "bun:test";
import { createServer } from "vite";
import type * as Site from "../src/data/site";
import { cases } from "../src/data/cases";
import stats from "../src/data/stats.json";

test("каталог — логотипы, подписи, ссылки и тексты", async () => {
  const vite = await createServer({
    server: { middlewareMode: true, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const site = (await vite.ssrLoadModule("/src/data/site.ts")) as typeof Site;
    const projects = [...site.PROJECTS, site.PUBLICATION];
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    expect(site.PROJECTS.filter((p) => p.featured).map((p) => p.slug)).toEqual([
      "lms",
      "biotech-faculty",
      "biocon",
    ]);
    expect(site.PROFILE).not.toHaveProperty("phone");
    expect(Object.keys(cases).sort()).toEqual(
      site.PROJECTS.map((p) => p.slug).sort(),
    );
    for (const project of site.PROJECTS) {
      const study = cases[project.slug];
      const slides = site.getProjectScreenshots(project);
      expect(slides.length > 0 || Boolean(project.example)).toBe(true);
      if (study.previews) {
        expect(study.previews).toHaveLength(3);
        expect(new Set(study.previews).size).toBe(study.previews.length);
        for (const i of study.previews) expect(slides[i]).toBeDefined();
      }
      expect(study.contributions.length).toBeGreaterThan(0);
      for (const { title, paragraphs } of [
        { title: study.heading, paragraphs: [project.tasks] },
        ...study.contributions,
      ]) {
        expect(["Задача", "Решение", "Результат"]).not.toContain(title);
        expect(paragraphs.length).toBeGreaterThan(0);
        for (const text of [title, ...paragraphs]) {
          expect(text.trim().length).toBeGreaterThan(0);
          expect(text.trim()).not.toEndWith(".");
        }
      }
    }
    for (const repo of stats.repos) {
      expect(
        site.PROJECTS.find((p) => p.slug === repo.slug)?.github,
      ).toStartWith("https://github.com/");
    }
    expect(site.SOCIALS.some((s) => s.href.startsWith("tel:"))).toBe(false);
    for (const project of site.PROJECTS) {
      const selection = project.featured;
      if (selection) {
        const screenshots = site.getProjectScreenshots(project);
        expect(screenshots[selection.cover]).toBeDefined();
        for (const text of [
          selection.title,
          selection.subtitle,
          selection.summary,
        ])
          expect(text).not.toEndWith(".");
      } else {
        expect(project.category).toBeDefined();
      }
    }
    const links: Record<string, string | undefined> = {
      wish: "https://wish.nmed.pro/",
      interests: "https://interests.nmed.pro/",
      fest: "https://nmed-fest.gosvoh.ru/",
      sveden: undefined,
      nmed: undefined,
      "lms-vks": undefined,
    };
    for (const p of projects) {
      expect(p.image).toMatch(/^(\/src\/assets\/|data:image\/)/);
      if (p.secondImage)
        expect(p.secondImage).toMatch(/^(\/src\/assets\/|data:image\/)/);
      const slides = site.getProjectScreenshots(p);
      expect(slides.map((s) => s.alt)).toEqual(p.captions ?? []);
      if (p.slug in links) {
        expect(p.url).toBe(links[p.slug]);
        expect(p.github).toBeUndefined();
        expect(slides.length).toBeGreaterThan(0);
      }
      for (const text of [
        p.title,
        p.description,
        p.tasks,
        ...slides.map((s) => s.alt),
      ]) {
        expect(text.trim()).not.toEndWith(".");
      }
    }
    for (const slug of Object.keys(links))
      expect(projects.some((p) => p.slug === slug)).toBe(true);
    expect(projects.find((p) => p.slug === "biotech-foundation")?.url).toBe(
      "https://biotech-foundation.gosvoh.ru/",
    );
    expect(projects.find((p) => p.slug === "serova")?.url).toBe(
      "https://serova.gosvoh.ru/",
    );
  } finally {
    await vite.close();
  }
});
