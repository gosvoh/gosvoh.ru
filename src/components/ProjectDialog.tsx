import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { PROJECTS } from "@/data/site";
import { Logo, Details } from "./ProjectCard";

const ordered = [
  ...PROJECTS.filter((p) => p.featured),
  ...PROJECTS.filter((p) => !p.featured),
];
function selected() {
  return ordered.findIndex((p) => location.hash === "#project/" + p.slug);
}

export default function ProjectDialog() {
  const [index, setIndex] = useState(selected);
  const dialog = useRef<HTMLDialogElement>(null);
  const fromPage = useRef(false);
  useEffect(() => {
    function sync(event: HashChangeEvent) {
      fromPage.current =
        selected() !== -1 &&
        !new URL(event.oldURL).hash.startsWith("#project/");
      setIndex(selected());
    }
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (index < 0) {
      el.close();
      return;
    }
    if (!el.open) el.showModal();
    el.scrollTop = 0;
    el.querySelector("h3")?.focus({ preventScroll: true });
  }, [index]);
  function close() {
    if (fromPage.current) {
      history.back();
      return;
    }
    history.replaceState(null, "", location.pathname + location.search);
    setIndex(-1);
  }
  function move(step: number) {
    const next = (index + ordered.length + step) % ordered.length;
    history.replaceState(null, "", "#project/" + ordered[next].slug);
    setIndex(next);
  }
  const p = ordered[index];
  return (
    <dialog
      className="project-dialog"
      ref={dialog}
      aria-labelledby="project-title"
      onKeyDownCapture={(e) => {
        // Let the gallery handle Escape without also dismissing the native dialog.
        if (e.key === "Escape" && e.currentTarget.querySelector(".yarl__root"))
          e.preventDefault();
      }}
      onCancel={(e) => {
        e.preventDefault();
        if (!e.currentTarget.querySelector(".yarl__root")) close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (
          e.currentTarget.querySelector(".yarl__root") ||
          e.target instanceof HTMLInputElement ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey
        )
          return;
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      {p && (
        <div className="dialog-content" key={p.slug}>
          <div className="dialog-controls">
            <Logo p={p} />
            <span>{p.year}</span>
            <button aria-label="Предыдущий проект" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Следующий проект" onClick={() => move(1)}>
              <ArrowRight />
            </button>
            <button aria-label="Закрыть проект" onClick={close}>
              <X />
            </button>
          </div>
          <h3 id="project-title" tabIndex={-1}>
            {p.title}
          </h3>
          <Details p={p} />
        </div>
      )}
    </dialog>
  );
}
