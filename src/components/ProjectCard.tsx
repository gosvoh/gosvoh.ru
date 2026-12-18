import { cases } from "@/data/cases";
import CopyButton from "./CopyButton";
import { lazy, Suspense, useState } from "react";
import { ArrowRight, ArrowUpRight, Images } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import {
  ARTICLE_TITLE,
  getProjectScreenshots,
  type Project,
} from "@/data/site";

const ProjectGallery = lazy(() => import("./ProjectGallery"));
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
  const label = p.slug === "narupa" ? "Читать статью по DOI" : "Сайт";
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

function Publication({ p }: Props) {
  return (
    <article className="paper">
      <div>
        <div className="flex items-center gap-3 text-fg-muted">
          <Logo p={p} />
          Соавтор статьи · Alexey Vokhmin
        </div>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <p>{p.tasks}</p>
      </div>
      <div>
        <cite lang="en">{ARTICLE_TITLE}</cite>
        <p className="text-[15px]">
          Journal of Chemical Education, 2024, 101 (2), 633–639
        </p>
        <p className="text-[15px]">
          Онлайн с 20 декабря 2023 года, в печати с 13 февраля 2024 года
        </p>
        <div className="actions">
          <ProjectLinks p={p} />
        </div>
      </div>
    </article>
  );
}

export function Details({ p }: Props) {
  const study = cases[p.slug];
  const screenshots = getProjectScreenshots(p);
  const { previews } = study;
  const slides = previews
    ? [
        ...previews.map((i) => screenshots[i]),
        ...screenshots.filter((_, i) => !previews.includes(i)),
      ]
    : screenshots;
  const [gallery, setGallery] = useState<{
    index: number;
    root: HTMLDialogElement | null;
  } | null>(null);
  function showImage(button: HTMLButtonElement, index: number) {
    setGallery({ index, root: button.closest("dialog") });
  }
  const label =
    p.slug === "lms-vks"
      ? "Отчёт тестов"
      : slides.length > 3
        ? `Все ${slides.length}`
        : "Галерея";
  return (
    <>
      <p>{p.description}</p>
      <div className="case-gallery">
        {slides.length > 0 && (
          <div className="thumbs">
            {slides.slice(0, 3).map(({ src, alt }, index) => (
              <button
                key={src}
                onClick={(e) => showImage(e.currentTarget, index)}
              >
                <img src={src} alt="" />
                {alt}
              </button>
            ))}
          </div>
        )}
        {p.example && (
          <pre className="my-4 rounded-xl bg-black/30 p-4 text-sm whitespace-pre-wrap text-accent">
            <code>{p.example}</code>
          </pre>
        )}
        <div className="actions">
          {slides.length > 0 && (
            <button
              className="action"
              onClick={(e) => showImage(e.currentTarget, 0)}
              aria-label={label + " — " + p.title}
            >
              <Images size={18} aria-hidden />
              {label}
            </button>
          )}
          <ProjectLinks p={p} />
          <CopyButton value={location.href} />
        </div>
      </div>
      <section className="case">
        <h4>{study.heading}</h4>
        <p>{p.tasks}</p>
        {study.contributions.map(({ title, paragraphs }) => (
          <div key={title}>
            <h4>{title}</h4>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        ))}
      </section>
      <div className="tech">{p.stack?.join(" · ")}</div>
      {gallery && (
        <Suspense fallback={<span role="status">Загрузка галереи…</span>}>
          <ProjectGallery
            slides={slides}
            index={gallery.index}
            root={gallery.root}
            onClose={() => setGallery(null)}
          />
        </Suspense>
      )}
    </>
  );
}

export default function ProjectCard({ p }: Props) {
  const href = "#project/" + p.slug;
  const feature = p.featured;

  if (p.slug === "narupa") return <Publication p={p} />;

  if (!feature)
    return (
      <div className="catalog-row">
        <a href={href} aria-haspopup="dialog">
          <Logo p={p} />
          <span>{p.title}</span>
          <small>{p.year}</small>
          <ArrowUpRight size={21} aria-hidden />
        </a>
      </div>
    );

  const slides = getProjectScreenshots(p);
  return (
    <article className="featured">
      <a
        className="tile"
        href={href}
        aria-haspopup="dialog"
        aria-label={"Подробнее — " + p.title}
      >
        <span className="art" data-project={p.slug}>
          <img src={slides[feature.cover].src} alt="" />
        </span>
        <span className="name">
          <Logo p={p} />
          <span>{feature.title}</span>
          <ArrowRight aria-hidden />
        </span>
        <span className="subtitle">{feature.subtitle}</span>
        <span className="line">{feature.summary}</span>
        <span className="tech">{p.stack?.slice(0, 3).join(" · ")}</span>
      </a>
    </article>
  );
}
