import { afterEach, beforeEach, expect, test } from "bun:test";
import { copyFile, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { convertScreenshots } from "./screenshots-to-webp";

let root: string;
beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "portfolio-shots-"));
  await copyFile("public/favicon.png", join(root, "01.png"));
});
afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

test("конвертация сохраняет оригинал и не заменяет готовый WebP", async () => {
  expect(await convertScreenshots(root)).toBe(1);
  const target = Bun.file(join(root, "01.webp"));
  expect((await target.text()).slice(0, 4)).toBe("RIFF");
  await Bun.write(target, "existing");
  expect(await convertScreenshots(root, true)).toBe(0);
  expect(await target.text()).toBe("existing");
  expect(await Bun.file(join(root, "01.png")).exists()).toBe(true);
});

test("удаление только после успешной записи с явным флагом", async () => {
  expect(await convertScreenshots(root, true)).toBe(1);
  expect(await Bun.file(join(root, "01.webp")).exists()).toBe(true);
  expect(await Bun.file(join(root, "01.png")).exists()).toBe(false);
});

test("совпадение имён останавливает запуск до первой записи", async () => {
  await Bun.write(join(root, "01.jpg"), "duplicate");
  await expect(convertScreenshots(root, true)).rejects.toThrow(
    "Одинаковый путь",
  );
  expect(await Bun.file(join(root, "01.webp")).exists()).toBe(false);
  expect(await Bun.file(join(root, "01.png")).exists()).toBe(true);
});

test("повреждённый файл сохраняется даже при запросе удаления", async () => {
  const input = join(root, "01.png");
  await Bun.write(input, "bad image");
  await expect(convertScreenshots(root, true)).rejects.toThrow();
  expect(await Bun.file(input).text()).toBe("bad image");
  expect(await Bun.file(join(root, "01.webp")).exists()).toBe(false);
});

test("первый запуск без каталога исходников", async () => {
  expect(await convertScreenshots(join(root, "нет-исходников"))).toBe(0);
});
