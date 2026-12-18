import { useEffect, useState } from "react";
import { ArrowUp, Sun, Moon } from "lucide-react";

export function ThemeSwitch() {
  const [light, setLight] = useState(
    () => document.documentElement.dataset.theme === "light",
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
      setLight(system.matches);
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
    setLight(!light);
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
