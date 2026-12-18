import assert from "node:assert/strict";
import type stats from "../src/data/stats.json";

function validDate(value: string) {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}

function count(value: number) {
  return Number.isSafeInteger(value) && value >= 0;
}

export function validateStats({ asOf, repos, npm }: typeof stats) {
  assert(validDate(asOf), "Неверная дата статистики");
  assert.deepEqual(repos.map((r) => r.slug).sort(), [
    "editorjs-renderer",
    "get-exp",
  ]);
  for (const repo of repos) {
    assert(
      validDate(repo.pushed) && count(repo.stars) && count(repo.releases),
      "Неверные данные " + repo.slug,
    );
  }
  assert(
    validDate(npm.start) && validDate(npm.end) && npm.start <= npm.end,
    "Неверный период npm",
  );
  assert(count(npm.downloads), "Неверное число скачиваний");
  assert(
    typeof npm.version === "string" && Bun.semver.satisfies(npm.version, "*"),
    "Неверная версия npm",
  );
}
