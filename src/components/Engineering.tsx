"use client";

import ProjectLink from "./ProjectLink";
import { useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Cloud,
  DatabaseBackup,
  GitBranch,
  Server,
  Star,
} from "lucide-react";
import { projectPath, PROJECTS, PUBLICATION } from "@/data/site";
import stats from "@/data/stats.json";

const stages = [
  {
    title: "Сборка",
    label: "GitHub Actions",
    icon: GitBranch,
    body: "В GitHub Actions автоматизирую проверку типов, запуск линтера и тестов. Для серверных приложений собираю Docker-образы",
  },
  {
    title: "Развёртывание",
    label: "Docker",
    icon: Boxes,
    body: "Разворачиваю приложения и их зависимости в контейнерах Docker. После обновления проверяю состояние сервисов и журналы запуска",
  },
  {
    title: "Linux-серверы",
    label: "ARM64 и AMD64",
    icon: Server,
    body: "Администрирую Linux-серверы на ARM64 и AMD64. Настраиваю сеть, системные службы и права доступа к файлам",
  },
  {
    title: "Доступ",
    label: "Прокси и HTTPS",
    icon: Cloud,
    body: "Проксирую запросы к приложениям по доменному имени. Настраиваю TLS-сертификаты и перенаправление с HTTP на HTTPS",
  },
];
const groups = [
  [
    "Интерфейсы",
    "React",
    "TypeScript",
    "Next.js",
    "Editor.js",
    "TanStack Query",
    "Tailwind",
    "Ant Design",
    "Vitest",
    "Playwright",
  ],
  [
    "Сервер и данные",
    "Bun",
    "Node.js",
    "Elysia",
    "WebSocket",
    "Drizzle",
    "Prisma",
    "SQLite",
    "PostgreSQL",
    "Payload CMS",
  ],
  ["Инфраструктура", "Docker", "Linux", "Nginx", "CI/CD"],
  ["Приложения", "Rust", "Slint", "XML", "Java"],
  ["Наука", "Unity", "C#", "Python", "SRanipal"],
];
const projects = [...PROJECTS, PUBLICATION];

function Infrastructure() {
  const [step, setStep] = useState(0);
  return (
    <section id="infrastructure">
      <h2>Инфраструктура и DevOps</h2>
      <div
        className="pipeline"
        role="group"
        aria-label="Этапы выпуска сервисов"
      >
        {stages.map(({ icon: Icon, label, title }, i) => (
          <button
            key={title}
            aria-pressed={i === step}
            aria-controls="stage"
            onClick={() => setStep(i)}
          >
            <Icon aria-hidden />
            <span>
              {title}
              <small>{label}</small>
            </span>
            {i < stages.length - 1 && (
              <ArrowRight className="direction" aria-hidden />
            )}
          </button>
        ))}
      </div>
      <p id="stage" aria-live="polite">
        {stages[step].body}
      </p>
      <div className="ops">
        <details>
          <summary>
            <Activity aria-hidden />
            Мониторинг и логи
          </summary>
          <p>
            Проверяю состояние контейнеров и доступность сайтов. При сбое
            сопоставляю время запроса с записями прокси и приложения, чтобы
            определить, где возникла ошибка
          </p>
        </details>
        <details>
          <summary>
            <DatabaseBackup aria-hidden />
            Резервные копии
          </summary>
          <p>
            Храню данные отдельно от образов приложений. Для сервисов с SQLite
            сохраняю копии базы, а для загруженных документов и фотографий —
            копии файлов
          </p>
        </details>
      </div>
    </section>
  );
}

function TechnologyMap() {
  const [selection, setSelection] = useState("React");
  const results = useRef<HTMLDivElement>(null);
  function select(name: string) {
    setSelection(name);
    const panel = results.current;
    if (panel && panel.getBoundingClientRect().top > window.innerHeight - 145) {
      panel.scrollIntoView({ block: "center" });
    }
  }
  const matches = projects.filter((p) => p.stack?.includes(selection));
  const sequence = matches.filter((p) => p !== PUBLICATION).map((p) => p.slug);
  return (
    <section id="technologies">
      <h2>Технологии в проектах</h2>
      <div className="tech-map">
        <div role="group" aria-label="Выбор технологии">
          {groups.map(([group, ...names]) => (
            <div key={group} className="tech-group">
              <h3>{group}</h3>
              <div>
                {names.map((name) => (
                  <button
                    key={name}
                    onClick={() => select(name)}
                    aria-controls="matches"
                    aria-pressed={name === selection}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div id="matches" ref={results}>
          <h3 aria-live="polite">
            {selection} <small>Работ · {matches.length}</small>
          </h3>
          {matches.map((p) => (
            <ProjectLink href={projectPath(p)} sequence={sequence} key={p.slug}>
              {p.title}
              <ArrowUpRight aria-hidden size={17} />
            </ProjectLink>
          ))}
        </div>
      </div>
    </section>
  );
}

const date = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("ru-RU", { timeZone: "UTC" });
function OpenSource() {
  return (
    <section id="open-source">
      <div className="section-head">
        <h2>Open Source</h2>
        <span>Данные на {date(stats.asOf)}</span>
      </div>
      <div className="source-list">
        {stats.repos.map((repo) => {
          const p = PROJECTS.find((x) => x.slug === repo.slug)!;
          return (
            <div key={repo.slug}>
              <a
                className="repo-name"
                href={p.github}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  loading="lazy"
                  src={p.image}
                  alt=""
                  width={32}
                  height={32}
                />
                {p.title}
                <ArrowUpRight size={17} aria-hidden />
              </a>
              <span>
                <Star aria-label="Звёзды GitHub" size={16} /> {repo.stars}
              </span>
              <a href={p.github + "/releases"} target="_blank" rel="noreferrer">
                Релизы · {repo.releases}
              </a>
              <span>Обновлено {date(repo.pushed)}</span>
              {p.slug === "editorjs-renderer" && (
                <a
                  className="npm"
                  href="https://www.npmjs.com/package/editorjs-antd-renderer"
                  target="_blank"
                  rel="noreferrer"
                >
                  npm v{stats.npm.version} · Скачивания за{" "}
                  {date(stats.npm.start)} — {date(stats.npm.end)} ·{" "}
                  {stats.npm.downloads}
                </a>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Engineering() {
  return (
    <>
      <Infrastructure />
      <TechnologyMap />
      <OpenSource />
    </>
  );
}
