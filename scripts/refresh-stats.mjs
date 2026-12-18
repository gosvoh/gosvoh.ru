import { writeFile } from "node:fs/promises";

// Only public endpoints. Keep the last complete snapshot when a service is unavailable.
async function read(url) {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(10000),
    headers: { "User-Agent": "gosvoh-portfolio" },
  });
  if (!r.ok) throw Error(r.status + " " + url);
  return r.json();
}
async function repo(slug, name) {
  const base = "https://api.github.com/repos/gosvoh/" + name;
  const [info, releases] = await Promise.all([
    read(base),
    read(base + "/releases?per_page=100"),
  ]);
  if (
    info.private !== false ||
    info.name.toLowerCase() !== name.toLowerCase() ||
    !Number.isInteger(info.stargazers_count) ||
    !info.pushed_at ||
    !Array.isArray(releases)
  )
    throw Error("Нет публичных данных для " + name);
  return {
    slug,
    stars: info.stargazers_count,
    pushed: info.pushed_at.slice(0, 10),
    releases: releases.length,
  };
}
try {
  const [repos, downloads, pkg] = await Promise.all([
    Promise.all([
      repo("editorjs-renderer", "editorjs-antd-renderer"),
      repo("get-exp", "GetExpForEverything"),
      repo("biocon", "biocon"),
      repo("biotech-faculty", "biotech"),
    ]),
    read(
      "https://api.npmjs.org/downloads/point/last-month/editorjs-antd-renderer",
    ),
    read("https://registry.npmjs.org/editorjs-antd-renderer/latest"),
  ]);
  if (
    !Number.isInteger(downloads.downloads) ||
    !downloads.start ||
    !downloads.end ||
    !pkg.version
  )
    throw Error("Некорректный ответ npm");
  const snapshot = {
    asOf: new Date().toISOString().slice(0, 10),
    repos,
    npm: {
      version: pkg.version,
      downloads: downloads.downloads,
      start: downloads.start,
      end: downloads.end,
    },
  };
  await writeFile(
    new URL("../src/data/stats.json", import.meta.url),
    JSON.stringify(snapshot, null, 2) + "\n",
  );
  console.log("Данные GitHub и npm обновлены");
} catch (error) {
  console.warn("Оставлен прежний снимок статистики:", error.message);
  process.exitCode = 1;
}
