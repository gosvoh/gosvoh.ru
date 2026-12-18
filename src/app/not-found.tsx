export const metadata = {
  title: "Страница не найдена — gosvoh.ru",
};

export default function NotFound() {
  return (
    <main className="work-page">
      <h1>404 — Страница не найдена</h1>
      <p>Проверьте адрес или выберите проект на главной странице</p>
      <a className="action" href="/#work">
        К проектам
      </a>
    </main>
  );
}
