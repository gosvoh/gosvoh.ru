import { Languages, MapPin } from "lucide-react";
import { PROFILE } from "@/data/site";

export default function About() {
  return (
    <div className="bio-grid">
      <section id="teaching">
        <h2>Преподавание</h2>
        <h3 className="text-accent">Python и R</h3>
        <p>
          Веду авторский курс «{PROFILE.course}». Разрабатываю программу и
          практические задания, разбираю решения со студентами
        </p>
      </section>
      <section id="about">
        <h2>Обо мне</h2>
        <p>
          Проектирую API, разрабатываю интерфейсы и поддерживаю сервисы на
          Linux. Работаю самостоятельно и в командах до восьми человек
        </p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-[15px] leading-relaxed text-fg-muted">
          {PROFILE.edu.map((e) => (
            <div className="col-span-2 grid grid-cols-subgrid" key={e.year}>
              <dt>{e.year}</dt>
              <dd>
                <span className="block font-semibold text-fg">{e.degree}</span>
                {e.field}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 grid gap-2 text-base">
          <li className="flex items-center gap-2.5">
            <MapPin size={18} className="text-accent" aria-hidden />
            {PROFILE.location}
          </li>
          <li className="flex items-center gap-2.5">
            <Languages size={18} className="text-accent" aria-hidden />
            Английский — {PROFILE.english}
          </li>
        </ul>
      </section>
    </div>
  );
}
