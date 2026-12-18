import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  ARTICLE,
  PROFILE,
  PROJECTS,
  PUBLICATION,
  projectPath,
  type Project,
} from "@/data/site";
import { StructuredData } from "@/lib/seo";
import { Details, Logo, Publication } from "./ProjectCard";

export default function WorkPage({ p }: { p: Project }) {
  const article = p === PUBLICATION;
  const lms = ["lms", "lms-vks", "editorjs-renderer"];
  const related = lms.includes(p.slug)
    ? PROJECTS.filter((item) => item.slug !== p.slug && lms.includes(item.slug))
    : [];
  return (
    <main className="work-page">
      <StructuredData work={p} />
      <nav className="work-nav" aria-label="Хлебные крошки">
        <a href="/">
          <ArrowLeft size={18} aria-hidden />
          {PROFILE.name}
        </a>
        <span aria-hidden>/</span>
        <span aria-current="page">{p.title}</span>
      </nav>
      {article ? (
        <>
          <Publication p={p} standalone />
          <section className="citation">
            <h2>Авторы публикации</h2>
            <p lang="en">{ARTICLE.authors.join(", ")}</p>
            <a className="action" href={p.url}>
              DOI {ARTICLE.doi}
            </a>
          </section>
        </>
      ) : (
        <article className="work-case">
          <div className="flex items-center gap-3 text-fg-muted">
            <Logo p={p} /> {p.year}
          </div>
          <h1>{p.title}</h1>
          <Details p={p} standalone />
          {related.length > 0 && (
            <nav className="work-nav" aria-label="Связанные проекты">
              {related.map((item) => (
                <a key={item.slug} href={projectPath(item)}>
                  {item.title}
                  <ArrowRight size={17} aria-hidden />
                </a>
              ))}
            </nav>
          )}
        </article>
      )}
      <a
        className="action"
        href={article ? "/#publication" : p.featured ? "/#work" : "/#catalog"}
      >
        <ArrowLeft size={18} aria-hidden />
        {article ? "К разделу на главной" : "Все проекты"}
      </a>
    </main>
  );
}
