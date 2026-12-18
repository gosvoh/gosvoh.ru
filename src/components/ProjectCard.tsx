"use client";

import ProjectLink from "./ProjectLink";
import { cases } from "@/data/cases";
import ProjectMedia from "./ProjectMedia";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import {
  ARTICLE,
  citation,
  PROFILE,
  projectPath,
  getProjectScreenshots,
  type Project,
} from "@/data/site";

type Props = { p: Project };

export function Logo({ p }: Props) {
  return (
    <span className="project-logo">
      <img src={p.image} alt="" width={38} height={38} loading="lazy" />
      {p.secondImage && (
        <img src={p.secondImage} alt="" width={38} height={38} loading="lazy" />
      )}
    </span>
  );
}

function ProjectLinks({ p }: Props) {
  const label =
    p.schemaType === "ScholarlyArticle" ? "Читать статью по DOI" : "Сайт";
  return (
    <>
      {p.url && (
        <a
          className="action"
          href={p.url}
          target="_blank"
          rel="noreferrer"
          aria-label={label + " — " + p.title}
        >
          {label}
          <ArrowUpRight size={18} aria-hidden />
        </a>
      )}
      {p.github && (
        <a
          className="action"
          href={p.github}
          target="_blank"
          rel="noreferrer"
          aria-label={"GitHub — " + p.title}
        >
          <SiGithub size={18} aria-hidden />
          GitHub
        </a>
      )}
    </>
  );
}

function articleDate(iso: string) {
  return new Date(iso)
    .toLocaleDateString("ru-RU", {
      timeZone: "UTC",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    .replace(/\sг\.$/, " года");
}

export function Publication({
  p,
  standalone,
}: Props & { standalone?: boolean }) {
  return (
    <article className="paper">
      <div>
        <div className="flex items-center gap-3 text-fg-muted">
          <Logo p={p} />
          Соавтор статьи · {PROFILE.latinName}
        </div>
        {standalone ? (
          <h1>{p.title}</h1>
        ) : (
          <h3>
            <a href={projectPath(p)}>
              {p.title}{" "}
              <ArrowUpRight className="inline text-accent" aria-hidden />
            </a>
          </h3>
        )}
        <p>{p.description}</p>
        <p>{p.tasks}</p>
      </div>
      <div>
        <cite lang="en">{ARTICLE.title}</cite>
        <p className="text-[15px]">{citation}</p>
        <p className="text-[15px]">
          Онлайн с {articleDate(ARTICLE.online)}, в печати с{" "}
          {articleDate(ARTICLE.print)}
        </p>
        <div className="actions">
          <ProjectLinks p={p} />
        </div>
      </div>
    </article>
  );
}

export function Details({ p, standalone }: Props & { standalone?: boolean }) {
  const Heading = standalone ? "h2" : "h4";
  const study = cases[p.slug];
  return (
    <>
      <p>{p.description}</p>
      <ProjectMedia p={p}>
        <ProjectLinks p={p} />
      </ProjectMedia>
      <section className="case">
        <Heading>{study.heading}</Heading>
        <p>{p.tasks}</p>
        {study.contributions.map(({ title, paragraphs }) => (
          <div key={title}>
            <Heading>{title}</Heading>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        ))}
      </section>
      <div className="tech">{p.stack?.join(" · ")}</div>
    </>
  );
}

export default function ProjectCard({
  p,
  sequence,
}: Props & { sequence?: string[] }) {
  const href = projectPath(p);
  const feature = p.featured;

  if (p.schemaType === "ScholarlyArticle") return <Publication p={p} />;

  if (!feature)
    return (
      <div className="catalog-row">
        <ProjectLink href={href} sequence={sequence}>
          <Logo p={p} />
          <span>{p.title}</span>
          <small>{p.year}</small>
          <ArrowUpRight size={21} aria-hidden />
        </ProjectLink>
      </div>
    );

  const slides = getProjectScreenshots(p);
  return (
    <article className="featured">
      <ProjectLink
        className="tile"
        href={href}
        aria-label={"Подробнее — " + p.title}
      >
        <span className="art" data-project={p.slug}>
          <img
            src={slides[feature.cover].src}
            alt={slides[feature.cover].alt}
          />
        </span>
        <span className="name">
          <Logo p={p} />
          <span>{feature.title}</span>
          <ArrowRight aria-hidden />
        </span>
        <span className="subtitle">{feature.subtitle}</span>
        <span className="line">{feature.summary}</span>
        <span className="tech">{p.stack?.slice(0, 3).join(" · ")}</span>
      </ProjectLink>
    </article>
  );
}
