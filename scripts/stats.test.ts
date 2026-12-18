import { expect, test } from "bun:test";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import stats from "../src/data/stats.json";
import { validateStats } from "./stats";
import { refreshStats } from "./refresh-stats.mjs";

test("статистика GitHub и npm проходит проверку перед сборкой", () => {
  validateStats(stats);
  for (const change of [
    { start: "2025-02-29" },
    { end: "bad date" },
    { downloads: -1 },
    { version: "latest" },
  ]) {
    expect(() =>
      validateStats({ ...stats, npm: { ...stats.npm, ...change } }),
    ).toThrow();
  }
  const invalid = structuredClone(stats);
  invalid.repos[0].stars = -1;
  expect(() => validateStats(invalid)).toThrow();
});

function response(url: string) {
  if (url.includes("npmjs.org"))
    return Response.json({ ...stats.npm, downloads: 123 });
  if (url.includes("/releases?")) return Response.json([]);
  return Response.json({
    name: url.split("/").pop(),
    private: false,
    pushed_at: "2026-01-02T03:04:05Z",
    stargazers_count: 42,
  });
}

test("снимок заменяется только после успешной проверки всех ответов GitHub и npm", async () => {
  const directory = await mkdtemp(join(tmpdir(), "portfolio-stats-"));
  const file = pathToFileURL(join(directory, "stats.json"));
  try {
    const original = JSON.stringify(stats);
    await writeFile(file, original);
    for (const host of [
      "api.github.com",
      "api.npmjs.org",
      "registry.npmjs.org",
    ]) {
      await expect(
        refreshStats(file, async (url: string) =>
          new URL(url).hostname === host
            ? new Response(null, { status: 503 })
            : response(url),
        ),
      ).rejects.toThrow("503");
      expect(await readFile(file, "utf8")).toBe(original);
    }
    await expect(
      refreshStats(file, async (url: string) =>
        url.includes("downloads/")
          ? Response.json({ ...stats.npm, downloads: -1 })
          : response(url),
      ),
    ).rejects.toThrow("скачиваний");
    expect(await readFile(file, "utf8")).toBe(original);
    await refreshStats(file, async (url: string) => response(url));
    const updated = JSON.parse(await readFile(file, "utf8"));
    validateStats(updated);
    expect(updated.npm.downloads).toBe(123);
    expect(updated.repos[0].stars).toBe(42);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
