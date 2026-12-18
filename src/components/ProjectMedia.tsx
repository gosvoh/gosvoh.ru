import { useState, type ReactNode } from "react";
import { Images } from "lucide-react";
import { getProjectScreenshots, projectPath, type Project } from "@/data/site";
import { cases } from "@/data/cases";
import CopyButton from "./CopyButton";

type Gallery = typeof import("./ProjectGallery").default;

function getSlides(p: Project) {
  const screenshots = getProjectScreenshots(p);
  const { previews } = cases[p.slug];
  return previews
    ? [
        ...previews.map((i) => screenshots[i]),
        ...screenshots.filter((_, i) => !previews.includes(i)),
      ]
    : screenshots;
}

export default function ProjectMedia({
  p,
  children,
}: {
  p: Project;
  children: ReactNode;
}) {
  const slides = getSlides(p);
  const [gallery, setGallery] = useState<
    | { state: "loading" }
    | { state: "error"; index: number }
    | {
        state: "open";
        Viewer: Gallery;
        index: number;
        root: HTMLDialogElement | null;
      }
  >();
  async function showImage(button: HTMLButtonElement, index: number) {
    if (gallery?.state === "loading") return;
    const root = button.closest("dialog");
    setGallery({ state: "loading" });
    try {
      const { default: Viewer } = await import("./ProjectGallery");
      setGallery({ state: "open", Viewer, index, root });
    } catch {
      setGallery({ state: "error", index });
    }
  }
  const label =
    p.slug === "lms-vks"
      ? "Отчёт тестов"
      : slides.length > 3
        ? `Все ${slides.length}`
        : "Галерея";

  return (
    <>
      <div className="case-gallery">
        {slides.length > 0 && (
          <div className="thumbs">
            {slides.slice(0, 3).map(({ src, alt }, index) => (
              <button
                key={src}
                aria-label={"Увеличить — " + alt}
                onClick={(e) => showImage(e.currentTarget, index)}
              >
                <img src={src} alt={alt} loading="lazy" />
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
          {children}
          <CopyButton value={projectPath(p)} />
        </div>
        {gallery?.state === "loading" && (
          <span role="status">Загрузка галереи…</span>
        )}
        {gallery?.state === "error" && (
          <div role="alert">
            <p>Не удалось загрузить галерею</p>
            <div className="actions">
              <button
                className="action"
                onClick={(e) => showImage(e.currentTarget, gallery.index)}
              >
                Повторить
              </button>
              <a
                className="action"
                href={slides[gallery.index].src}
                target="_blank"
                rel="noreferrer"
              >
                Открыть изображение
              </a>
            </div>
          </div>
        )}
      </div>

      {gallery?.state === "open" && (
        <gallery.Viewer
          slides={slides}
          index={gallery.index}
          root={gallery.root}
          onClose={() => setGallery(undefined)}
        />
      )}
    </>
  );
}
