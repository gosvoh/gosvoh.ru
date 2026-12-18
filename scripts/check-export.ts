import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  ARTICLE,
  ORIGIN,
  PROFILE,
  PROJECTS,
  PUBLICATION,
  projectPath,
} from "../src/data/site";

const text = (path: string) => readFileSync("out" + path, "utf8");
const urls = ["/", ...[...PROJECTS, PUBLICATION].map(projectPath)];
const titles = new Set<string>();
const descriptions = new Set<string>();
const sitemap = text("/sitemap.xml");
const markdown = [text("/llms.txt"), text("/llms-full.txt")];

assert(text("/robots.txt").includes("Sitemap: " + ORIGIN + "/sitemap.xml"));
assert.match(text("/404.html"), /noindex/);
assert.match(text("/404.html"), /<h1[^>]*>404 — Страница не найдена<\/h1>/);
assert(existsSync("out/og.png"));
assert.deepEqual(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort(),
  urls.map((u) => ORIGIN + u).sort(),
);
for (const path of urls) {
  const html = text(path + "index.html");
  const work = [...PROJECTS, PUBLICATION].find((p) => projectPath(p) === path);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title?.includes(PROFILE.name), path);
  titles.add(title!);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
  let visibleText = "";
  const fields = new Map<string, string>();
  const links: string[] = [];
  const reader = new HTMLRewriter()
    .on(work ? "main article p" : "main h1", {
      text(chunk) {
        visibleText += chunk.text;
      },
    })
    .on("meta", {
      element(el) {
        const name = el.getAttribute("name") ?? el.getAttribute("property");
        if (name) fields.set(name, el.getAttribute("content") ?? "");
      },
    })
    .on("link[rel=canonical]", {
      element(el) {
        fields.set("canonical", el.getAttribute("href") ?? "");
      },
    })
    .on("a", {
      element(el) {
        links.push(el.getAttribute("href") ?? "");
      },
    })
    .on("img", {
      element(el) {
        const src = el.getAttribute("src");
        assert(
          src && src.startsWith("/") && existsSync("out" + src),
          src ?? path,
        );
        assert(el.hasAttribute("alt"));
      },
    });
  await reader.transform(new Response(html)).text();
  assert(
    visibleText.includes(Bun.escapeHTML(work?.tasks ?? PROFILE.name)),
    "Нет основного текста на " + path,
  );
  assert(fields.get("description"), path);
  descriptions.add(fields.get("description")!);
  assert(!fields.get("robots")?.includes("noindex"), path);
  for (const field of ["canonical", "og:url"])
    assert.equal(fields.get(field), ORIGIN + path, path);
  const image = fields.get("og:image");
  assert(image?.startsWith(ORIGIN + "/og/"), path);
  assert.equal(fields.get("twitter:image"), image, path);
  const png = readFileSync("out" + new URL(image!).pathname);
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  const json = html.match(
    /<script type="application\/ld\+json">([\s\S]+?)<\/script>/,
  )?.[1];
  assert(json, path);
  const graph = JSON.parse(json)["@graph"];
  const types = graph.map((e: Record<string, string>) => e["@type"]);
  assert(
    types.includes("Person") &&
      types.includes(work ? "BreadcrumbList" : "ProfilePage"),
    path,
  );
  if (work) {
    const entity = graph.find(
      (e: Record<string, string>) => e["@type"] === "WebPage",
    )?.mainEntity;
    assert.equal(entity?.["@type"], work.schemaType, path);
    if (work === PUBLICATION) {
      assert.equal(entity.identifier, PUBLICATION.url);
      assert.equal(entity.headline, ARTICLE.title);
      assert.equal(entity.datePublished, ARTICLE.online);
      assert(
        entity.author.some(
          (author: Record<string, string>) =>
            author["@id"] === ORIGIN + "/#person",
        ),
      );
    }
  }
  if (!work)
    for (const route of urls.slice(1)) assert(links.includes(route), route);
  for (const link of links.filter((href) => href.startsWith("/"))) {
    const { pathname } = new URL(link, ORIGIN);
    assert(
      existsSync(
        "out" + pathname + (pathname.endsWith("/") ? "index.html" : ""),
      ),
      link,
    );
  }
  for (const md of markdown) assert(md.includes(ORIGIN + path), path);
}
assert.equal(titles.size, urls.length);
assert.equal(descriptions.size, urls.length);
console.log(
  `SEO: ${urls.length} HTML-страниц, метаданные, JSON-LD, ссылки, изображения, sitemap, robots, 404 и Markdown проверены`,
);
