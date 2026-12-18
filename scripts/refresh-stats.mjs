import { writeFile, rename, rm } from "node:fs/promises";
import { validateStats } from "./stats.ts";

// Only public endpoints. Keep the last complete snapshot when a service is unavailable.
async function repo(slug, name, read) {
  const base = "https://api.github.com/repos/gosvoh/" + name;
  const [info, releases] = await Promise.all([
    read(base),
    read(base + "/releases?per_page=100"),
  ]);
  if (
    info.private !== false ||
    info.name.toLowerCase() !== name.toLowerCase() ||
    typeof info.pushed_at !== "string" ||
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
export async function refreshStats(file, request) {
  async function read(url) {
    const r = await request(url, {
      signal: AbortSignal.timeout(10000),
      headers: { "User-Agent": "gosvoh-portfolio" },
    });
    if (!r.ok) throw Error(r.status + " " + url);
    return r.json();
  }

  const [repos, downloads, pkg] = await Promise.all([
    Promise.all([
      repo("editorjs-renderer", "editorjs-antd-renderer", read),
      repo("get-exp", "GetExpForEverything", read),
    ]),
    read(
      "https://api.npmjs.org/downloads/point/last-month/editorjs-antd-renderer",
    ),
    read("https://registry.npmjs.org/editorjs-antd-renderer/latest"),
  ]);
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
  validateStats(snapshot);
  const temp = new URL("stats.json." + process.pid + ".tmp", file);
  try {
    await writeFile(temp, JSON.stringify(snapshot, null, 2) + "\n");
    await rename(temp, file);
  } finally {
    await rm(temp, { force: true });
  }
}
if (import.meta.main) {
  try {
    await refreshStats(
      new URL("../src/data/stats.json", import.meta.url),
      fetch,
    );
    console.log("Данные GitHub и npm обновлены");
  } catch (error) {
    console.warn("Оставлен прежний снимок статистики:", error.message);
    process.exitCode = 1;
  }
}
