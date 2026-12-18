import { cases } from "@/data/cases";
import {
  ARTICLE,
  citation,
  ORIGIN,
  PROFILE,
  PROJECTS,
  PUBLICATION,
  SOCIALS,
  STACK_HIGHLIGHTS,
  projectPath,
} from "@/data/site";

export function profileMarkdown(full: boolean) {
  const projects = PROJECTS.map((p) => {
    const link = `[${p.title}](${ORIGIN}${projectPath(p)})`;
    if (!full) return "- " + link + " — " + p.description;
    const study = cases[p.slug];
    return [
      "### " + link,
      p.year,
      p.description,
      "#### " + study.heading,
      p.tasks,
      ...study.contributions.flatMap((c) => [
        "#### " + c.title,
        ...c.paragraphs,
      ]),
      p.stack?.join(" · "),
      p.url,
      p.github,
    ]
      .filter(Boolean)
      .join("\n\n");
  });
  return (
    [
      "# " + PROFILE.name + " — " + PROFILE.title,
      "> " + PROFILE.summary,
      PROFILE.edu.map((e) => e.field + " (" + e.year + ")").join(" · "),
      PROFILE.location,
      "Английский — " + PROFILE.english,
      STACK_HIGHLIGHTS.join(", "),
      "Преподаю курс «" + PROFILE.course + "»",
      "## Проекты",
      projects.join(full ? "\n\n" : "\n"),
      "## Научная публикация",
      `[${PUBLICATION.title}](${ORIGIN}${projectPath(PUBLICATION)}) — соавтор статьи ${PROFILE.latinName}`,
      `[${ARTICLE.title}](${PUBLICATION.url}) · ${citation}`,
      ...(full
        ? [
            ARTICLE.authors.join(", "),
            PUBLICATION.description,
            PUBLICATION.tasks,
          ]
        : []),
      "## Ссылки",
      [
        `- [Главная](${ORIGIN}/)`,
        `- [Резюме](${ORIGIN}/resume.pdf)`,
        ...SOCIALS.filter((s) => s.name !== "Email").map(
          (s) => `- [${s.name}](${s.href})`,
        ),
        ...(!full
          ? [`- [Подробное описание проектов](${ORIGIN}/llms-full.txt)`]
          : []),
      ].join("\n"),
    ].join("\n\n") + "\n"
  );
}
