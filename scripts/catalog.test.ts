import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Details } from "../src/components/ProjectCard";
import {
  PROJECTS,
  PUBLICATION,
  PROFILE,
  SOCIALS,
  getProjectScreenshots,
} from "../src/data/site";
import { cases } from "../src/data/cases";
import stats from "../src/data/stats.json";

const works = [...PROJECTS, PUBLICATION];

test("карточка LMS показывает выбранные превью в заданном порядке и открывает весь набор", () => {
  const p = PROJECTS.find((project) => project.slug === "lms")!;
  const html = renderToStaticMarkup(createElement(Details, { p }));
  const images = [...html.matchAll(/<img src="([^"]+)"/g)].map(
    (match) => match[1],
  );
  expect(images).toEqual([
    "/assets/screenshots/lms/lms-03.webp",
    "/assets/screenshots/lms/lms-06.webp",
    "/assets/screenshots/lms/lms-07.webp",
  ]);
  expect(html).toContain(`aria-label="Все 8 — ${p.title}"`);
});

test("карточка библиотеки показывает код и ссылку на GitHub без пустой галереи", () => {
  const p = PROJECTS.find((project) => project.slug === "editorjs-renderer")!;
  const html = renderToStaticMarkup(createElement(Details, { p }));
  expect(html).toContain("&lt;Renderer");
  expect(html).toContain(`href="${p.github}"`);
  expect(html).toContain('aria-label="Скопировать ссылку"');
  expect(html).not.toContain('class="thumbs"');
  expect(html).not.toContain('aria-label="Галерея');
});

test("у каждой работы уникальный адрес, у каждого проекта есть описание вклада", () => {
  expect(new Set(works.map((p) => p.slug)).size).toBe(works.length);
  expect(Object.keys(cases).sort()).toEqual(PROJECTS.map((p) => p.slug).sort());
});

test("избранные проекты, обложки и категории каталога", () => {
  expect(PROJECTS.filter((p) => p.featured).map((p) => p.slug)).toEqual([
    "lms",
    "biotech-faculty",
    "biocon",
  ]);

  for (const project of PROJECTS) {
    const selection = project.featured;
    if (selection) {
      const screenshots = getProjectScreenshots(project);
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
});

test("логотипы и скриншоты хранятся локально и снабжены подписями", () => {
  for (const p of works) {
    const slides = getProjectScreenshots(p);
    for (const asset of [p.image, p.secondImage, ...slides.map((s) => s.src)]) {
      if (!asset) continue;
      expect(asset).toMatch(/^\/(assets|projects)\//);
      expect(existsSync("public" + asset), asset).toBe(true);
    }
    expect(slides.map((s) => s.alt)).toEqual(p.captions ?? []);
  }
});

test("у проектов есть демонстрация или пример кода, индексы превью корректны", () => {
  for (const project of PROJECTS) {
    const study = cases[project.slug];
    const slides = getProjectScreenshots(project);
    expect(slides.length > 0 || Boolean(project.example)).toBe(true);
    if (study.previews) {
      expect(study.previews).toHaveLength(3);
      expect(new Set(study.previews).size).toBe(study.previews.length);
      for (const i of study.previews) expect(slides[i]).toBeDefined();
    }
  }
});

test("разделы о вкладе имеют содержательные заголовки и текст", () => {
  for (const project of PROJECTS) {
    const study = cases[project.slug];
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
});

test("тексты карточек и подписи не заканчиваются точками", () => {
  for (const p of works) {
    for (const text of [p.title, p.description, p.tasks, ...(p.captions ?? [])])
      expect(text.trim()).not.toEndWith(".");
  }
});

test("ссылки на публичные и закрытые проекты", () => {
  const links: Record<string, string | undefined> = {
    wish: "https://wish.nmed.pro/",
    interests: "https://interests.nmed.pro/",
    fest: "https://nmed-fest.gosvoh.ru/",
    sveden: undefined,
    nmed: undefined,
    "lms-vks": undefined,
  };

  for (const [slug, url] of Object.entries(links)) {
    const project = PROJECTS.find((p) => p.slug === slug);
    expect(project).toBeDefined();
    expect(project!.url).toBe(url);
    expect(project!.github).toBeUndefined();
    expect(getProjectScreenshots(project!).length).toBeGreaterThan(0);
  }
  expect(PROJECTS.find((p) => p.slug === "biotech-foundation")?.url).toBe(
    "https://biotech-foundation.gosvoh.ru/",
  );
  expect(PROJECTS.find((p) => p.slug === "serova")?.url).toBe(
    "https://serova.gosvoh.ru/",
  );
});

test("в контактах нет телефона", () => {
  expect(PROFILE).not.toHaveProperty("phone");
  expect(SOCIALS.some((s) => s.href.startsWith("tel:"))).toBe(false);
});

test("статистика относится к проектам с публичным GitHub", () => {
  for (const repo of stats.repos) {
    expect(PROJECTS.find((p) => p.slug === repo.slug)?.github).toStartWith(
      "https://github.com/",
    );
  }
});
