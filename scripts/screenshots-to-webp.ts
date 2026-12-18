import { Glob } from "bun";
import { existsSync } from "node:fs";
import { rm, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";

export async function convertScreenshots(
  root: string,
  deleteOriginals = false,
) {
  if (!existsSync(root)) {
    console.log(`Поместите исходные PNG и JPEG в ${root}`);
    return 0;
  }
  const sources = new Map<string, string>();
  for await (const name of new Glob("**/*").scan(root)) {
    const ext = extname(name);
    if (!/^\.(png|jpe?g)$/i.test(ext)) continue;
    const target = name.slice(0, -ext.length) + ".webp";
    if (sources.has(target)) {
      throw new Error(`Одинаковый путь для двух изображений — ${target}`);
    }
    sources.set(target, name);
  }

  let converted = 0;
  for (const [target, name] of sources) {
    const input = join(root, name);
    const output = join(root, target);
    if (await Bun.file(output).exists()) {
      console.log(`Уже существует — ${target}, исходник сохранён`);
      continue;
    }
    const webp = await Bun.file(input)
      .image()
      .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .bytes();
    await writeFile(output, webp, { flag: "wx" });
    if (deleteOriginals) await rm(input);
    converted++;
  }
  return converted;
}

if (import.meta.main) {
  const count = await convertScreenshots(
    "src/assets/screenshots",
    Bun.argv.slice(2).includes("--delete-originals"),
  );
  console.log(`Сконвертировано изображений — ${count}`);
}
