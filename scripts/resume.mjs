import { spawnSync } from "node:child_process";
import {
  PROFILE,
  PROJECTS,
  PUBLICATION,
  ARTICLE,
  SOCIALS,
  STACK_HIGHLIGHTS,
} from "../src/data/site.ts";
const data = {
  profile: PROFILE,
  work: PROJECTS.filter(
    (p) => p.featured || ["sveden", "lms-vks"].includes(p.slug),
  ),
  library: PROJECTS.find((p) => p.slug === "editorjs-renderer"),
  article: { ...ARTICLE, url: PUBLICATION.url },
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
