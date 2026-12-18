"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { projectPath, PROJECTS } from "@/data/site";
import { Logo, Details } from "./ProjectCard";

const all = [
  ...PROJECTS.filter((p) => p.featured),
  ...PROJECTS.filter((p) => !p.featured),
];

export default function ProjectDialog() {
  const pathname = usePathname();
  const sequence: string[] | undefined =
    typeof window !== "undefined" ? history.state?.sequence : undefined;
  const ordered = sequence
    ? PROJECTS.filter((p) => sequence.includes(p.slug))
    : all;
  const index = ordered.findIndex((p) => projectPath(p) === pathname);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function upgradeHash() {
      const match = all.find((p) => location.hash === "#project/" + p.slug);
      if (match) history.replaceState(null, "", projectPath(match));
    }
    // Wait until the App Router has installed its History API listeners.
    const frame = requestAnimationFrame(upgradeHash);
    window.addEventListener("hashchange", upgradeHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", upgradeHash);
    };
  }, []);
  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (index < 0) {
      el.close();
      return;
    }
    if (!el.open) el.showModal();
    el.scrollTop = 0;
    el.querySelector("h3")?.focus({ preventScroll: true });
  }, [index, pathname]);
  function close() {
    if (history.state?.projectDialog) {
      history.back();
      return;
    }
    history.replaceState(null, "", "/");
  }
  function move(step: number) {
    if (ordered.length < 2) return;
    // The URL changes synchronously, even when two key presses precede a render.
    const current = ordered.findIndex(
      (p) => projectPath(p) === location.pathname,
    );
    if (current < 0) return;
    const next = (current + ordered.length + step) % ordered.length;
    history.replaceState(
      { projectDialog: history.state?.projectDialog, sequence },
      "",
      projectPath(ordered[next]),
    );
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
        <div className="dialog-content">
          <div className="dialog-controls">
            <Logo p={p} />
            <span>{p.year}</span>
            {ordered.length > 1 && (
              <>
                <button aria-label="Предыдущий проект" onClick={() => move(-1)}>
                  <ArrowLeft />
                </button>
                <button aria-label="Следующий проект" onClick={() => move(1)}>
                  <ArrowRight />
                </button>
              </>
            )}
            <button aria-label="Закрыть проект" onClick={close}>
              <X />
            </button>
          </div>
          <h3 id="project-title" tabIndex={-1}>
            {p.title}
          </h3>
          <Details key={p.slug} p={p} />
        </div>
      )}
    </dialog>
  );
}
