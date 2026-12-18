"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import Achievements from "./Achievements";
import ProjectCard from "./ProjectCard";
import { PROJECTS, PUBLICATION } from "@/data/site";

const featured = PROJECTS.filter((p) => p.featured);
const catalog = PROJECTS.filter((p) => !p.featured);
const filters = ["Все", ...new Set(catalog.map((p) => p.category))];

export default function Projects() {
  const [filter, setFilter] = useState("Все");
  const visible = catalog.filter(
    (p) => filter === "Все" || p.category === filter,
  );
  const sequence = filter === "Все" ? undefined : visible.map((p) => p.slug);

  return (
    <>
      <section id="work">
        <div className="section-head">
          <h2>Избранные проекты</h2>
          <a className="action" href="#catalog">
            Другие проекты <ArrowDown size={20} aria-hidden />
          </a>
        </div>
        <div className="covers">
          {featured.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
      <Achievements />
      <section id="publication">
        <h2>Научная публикация</h2>
        <ProjectCard p={PUBLICATION} />
      </section>
      <section id="catalog">
        <h2>
          Другие проекты <sup aria-live="polite">{visible.length}</sup>
        </h2>
        <div className="filters" role="group" aria-label="Категории проектов">
          {filters.map(
            (category) =>
              category && (
                <button
                  key={category}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ),
          )}
        </div>
        {visible.map((p) => (
          <ProjectCard key={p.slug} p={p} sequence={sequence} />
        ))}
      </section>
    </>
  );
}
