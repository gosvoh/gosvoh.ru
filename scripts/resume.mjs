import { createServer } from "vite";
import { spawnSync } from "node:child_process";

const vite = await createServer({
  server: { middlewareMode: true, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const {
    PROFILE,
    PROJECTS,
    PUBLICATION,
    ARTICLE_TITLE,
    SOCIALS,
    STACK_HIGHLIGHTS,
  } = await vite.ssrLoadModule("/src/data/site.ts");
  const data = {
    profile: PROFILE,
    work: PROJECTS.filter(
      (p) => p.featured || ["sveden", "lms-vks"].includes(p.slug),
    ),
    library: PROJECTS.find((p) => p.slug === "editorjs-renderer"),
    article: PUBLICATION,
    title: ARTICLE_TITLE,
    contacts: SOCIALS,
    skills: STACK_HIGHLIGHTS,
  };
  const result = spawnSync(
    process.env.PYTHON || "python",
    ["scripts/resume.py"],
    { input: JSON.stringify(data), stdio: ["pipe", "inherit", "inherit"] },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) throw Error("Не удалось создать резюме");
} finally {
  await vite.close();
}
