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
        <div className="text-[15px] leading-relaxed text-fg-muted">
          {PROFILE.edu.map((e) => (
            <div key={e.year}>
              {e.year} · {e.degree} · {e.field}
            </div>
          ))}
          <div>
            {PROFILE.location} · Английский {PROFILE.english}
          </div>
        </div>
      </section>
    </div>
  );
}
