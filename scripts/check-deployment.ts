import assert from "node:assert/strict";
import { ORIGIN, PROJECTS, projectPath } from "../src/data/site";

const project = projectPath(PROJECTS[0]);
const missing = "/projects/check-missing-" + crypto.randomUUID() + "/";

async function check(path: string, status: number, fragment: string) {
  const res = await fetch(ORIGIN + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
  assert.equal(
    res.status,
    status,
    `${path} — HTTP ${res.status}, ожидался ${status}`,
  );
  assert((await res.text()).includes(fragment), `Неверное содержимое ${path}`);
}

for (let attempt = 1; ; attempt++) {
  try {
    await Promise.all([
      check(project, 200, `rel="canonical" href="${ORIGIN}${project}"`),
      check("/robots.txt", 200, "Sitemap: " + ORIGIN + "/sitemap.xml"),
      check("/sitemap.xml", 200, "<loc>" + ORIGIN + project + "</loc>"),
      check(missing, 404, "Страница не найдена"),
    ]);
    console.log(
      "Проверены проект, robots.txt, sitemap.xml и HTTP 404 на " + ORIGIN,
    );
    break;
  } catch (error) {
    if (attempt === 6) throw error;
    console.warn(error);
    await Bun.sleep(10000);
  }
}
