"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowUp, Sun, Moon } from "lucide-react";

function subscribeTheme(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export function ThemeSwitch() {
  const light = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: light)");
    function follow() {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {
        /* Storage is optional */
      }
      document.documentElement.dataset.theme = system.matches
        ? "light"
        : "dark";
    }
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);
  function toggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* Keep the chosen theme for this page */
    }
  }
  const Icon = light ? Moon : Sun;
  return (
    <button
      className="theme"
      onClick={toggle}
      aria-label={light ? "Включить тёмную тему" : "Включить светлую тему"}
    >
      <Icon size={21} />
    </button>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(scrollY > innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return visible ? (
    <a className="to-top" href="#top" aria-label="Наверх">
      <ArrowUp size={21} />
    </a>
  ) : null;
}
