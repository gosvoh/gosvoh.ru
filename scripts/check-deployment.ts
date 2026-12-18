import assert from "node:assert/strict";
import { ORIGIN, PROJECTS, projectPath } from "../src/data/site";

const project = projectPath(PROJECTS[0]);
const missing = "/projects/check-missing-" + crypto.randomUUID() + "/";

async function read(path: string) {
  const res = await fetch(ORIGIN + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
  return { status: res.status, body: await res.text() };
}
async function check(path: string, fragment: string) {
  const { status, body } = await read(path);
  assert.equal(status, 200, `${path} — HTTP ${status}, ожидался 200`);
  assert(body.includes(fragment), `Неверное содержимое ${path}`);
  return body;
}

async function checkMissingPage() {
  const { status, body } = await read(missing);
  if (status === 404) {
    assert(
      body.includes("Страница не найдена") && body.includes("noindex"),
      "Неверная страница ошибки",
    );
    return;
  }
  assert.equal(status, 200, `Неожиданный HTTP ${status} для ${missing}`);
  const home = await check("/", `rel="canonical" href="${ORIGIN}/"`);
  assert(body === home, `Неожиданный ответ HTTP 200 для ${missing}`);
  const page = await check("/404.html", "Страница не найдена");
  assert(page.includes("noindex"), "Нет noindex в 404.html");
  console.warn(
    "::warning::SPA Fallback возвращает главную с HTTP 200 вместо HTTP 404",
  );
}

for (let attempt = 1; ; attempt++) {
  try {
    await Promise.all([
      check(project, `rel="canonical" href="${ORIGIN}${project}"`),
      check("/robots.txt", "Sitemap: " + ORIGIN + "/sitemap.xml"),
      check("/sitemap.xml", "<loc>" + ORIGIN + project + "</loc>"),
      checkMissingPage(),
    ]);
    console.log(
      "Проверены проект, robots.txt, sitemap.xml и обработка неизвестного адреса на " +
        ORIGIN,
    );
    break;
  } catch (error) {
    if (attempt === 6) throw error;
    console.warn(error);
    await Bun.sleep(10000);
  }
}
