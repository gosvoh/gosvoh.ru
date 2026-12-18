import { ThemeSwitch } from "./PageTools";
import { PROFILE } from "@/data/site";

export default function TopBar() {
  return (
    <header className="top-bar">
      <strong>
        <a href="/">{PROFILE.site}</a>
      </strong>
      <ThemeSwitch />
      <nav aria-label="Основная навигация">
        <a href="/#work">Проекты</a>
        <a href="/#publication">Статья</a>
        <a className="hidden lg:block" href="/#technologies">
          Технологии
        </a>
        <a href="/#teaching">Преподавание</a>
        <a href="/#contact">Контакты</a>
      </nav>
    </header>
  );
}
