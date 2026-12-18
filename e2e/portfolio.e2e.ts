import { expect, test } from "@playwright/test";
import { PROJECTS, PUBLICATION, projectPath } from "../src/data/site";

const foundation = "/projects/biotech-foundation/";

test("прямые ссылки и собственная страница ошибки", async ({ page }) => {
  for (const path of ["/missing-page/", "/projects/nonexistent/"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator("main h1")).toContainText("Страница не найдена");
    await expect(page.locator("meta[name=robots]").first()).toHaveAttribute(
      "content",
      /noindex/,
    );
  }
  await page.goto("/#project/lms");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveURL("/projects/lms/");
  await page.reload();
  await expect(page.locator("h1")).toContainText("LMS");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("стрелки сохраняют категорию, история возвращает фильтр и прокрутку", async ({
  page,
}) => {
  await page.goto("/");
  const filter = page.getByRole("button", { name: "Образование", exact: true });
  await filter.click();
  const links = page.locator(".catalog-row a");
  const last = links.last();
  await last.scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => scrollY);
  await last.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName("LMS VKS");
  await dialog.getByRole("button", { name: "Следующий проект" }).click();
  await expect(dialog).toHaveAccessibleName("Сведения — Desktop");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toHaveAccessibleName("LMS VKS");
  await expect(dialog.locator("#project-title")).toBeFocused();
  await page.goBack();
  await expect(dialog).toBeHidden();
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  await expect
    .poll(async () => Math.abs((await page.evaluate(() => scrollY)) - y))
    .toBeLessThan(3);
  await page.goForward();
  await expect(dialog).toHaveAccessibleName("LMS VKS");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toHaveAccessibleName("Сведения — Desktop");
});

test("стрелки ограничены выбранной технологией", async ({ page }) => {
  await page.goto("/");
  const dialog = page.getByRole("dialog");
  await page.getByRole("button", { name: "Rust", exact: true }).click();
  await page.locator("#matches a").first().click();
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("button", { name: "Следующий проект" }),
  ).toHaveCount(0);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "React", exact: true }).click();
  const matches = page.locator("#matches a");
  const first = await matches.first().innerText();
  await matches.last().click();
  await dialog.getByRole("button", { name: "Следующий проект" }).click();
  await expect(dialog.locator("h3")).toHaveText(first.trim());
});

test("галерея, копирование и переключение темы", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(foundation);
  await page.getByRole("button", { name: "Скопировать ссылку" }).click();
  await expect(page.getByText("Скопировано", { exact: true })).toBeInViewport();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    page.url(),
  );
  await page.getByRole("button", { name: /^Галерея/ }).click();
  const current = page.locator(".yarl__slide_current img").first();
  await expect(current).toHaveAttribute("src", /01\.webp$/);
  await page.getByRole("button", { name: "Следующий скриншот" }).click();
  await expect(current).toHaveAttribute("src", /02\.webp$/);
  await page.keyboard.press("Escape");
  await expect(current).toHaveCount(0);
  await page.getByRole("button", { name: "Включить светлую тему" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("галерея внутри карточки перехватывает стрелки и Escape", async ({
  page,
}) => {
  await page.goto("/#project/biotech-foundation");
  const project = page.locator("dialog.project-dialog");
  await project.getByRole("button", { name: /^Галерея/ }).click();
  const current = project.locator(".yarl__slide_current img").first();
  await expect(current).toHaveAttribute("src", /01\.webp$/);
  await page.keyboard.press("ArrowRight");
  await expect(current).toHaveAttribute("src", /02\.webp$/);
  await page.keyboard.press("Escape");
  await expect(current).toHaveCount(0);
  await expect(project).toBeVisible();
  await expect(page).toHaveURL(foundation);
});

test("при запрете копирования появляется выделенная ссылка", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto(foundation);
  await page.getByRole("button", { name: "Скопировать ссылку" }).click();
  const input = page.getByLabel("Текст для копирования");
  await expect(input).toHaveValue(page.url());
  expect(
    await input.evaluate(
      (el: HTMLInputElement) =>
        el.selectionStart === 0 && el.selectionEnd === el.value.length,
    ),
  ).toBe(true);
});

test("обрыв загрузки галереи не закрывает страницу проекта", async ({
  page,
}) => {
  await page.goto(foundation);
  await page.route("**/*.js", (route) => route.abort());
  await page.locator(".thumbs button").last().click();
  const error = page
    .getByRole("alert")
    .filter({ hasText: "Не удалось загрузить галерею" });
  await expect(error.getByRole("link")).toHaveAttribute("href", /02\.webp$/);
  await expect(page.locator("h1")).toHaveText("Biotech.Foundation");
  await page.unroute("**/*.js");
  await error.getByRole("button", { name: "Повторить" }).click();
  await expect(
    page.locator(".yarl__slide_current img").first(),
  ).toHaveAttribute("src", /02\.webp$/);
});

test.describe("без JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("видны все описания проектов и текст публикации", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main h1")).toBeVisible();
    for (const project of [...PROJECTS, PUBLICATION]) {
      const res = await page.goto(projectPath(project));
      expect(res?.status()).toBe(200);
      await expect(page.locator("main h1")).toHaveText(project.title);
      await expect(
        page.locator("main article").getByText(project.tasks, { exact: true }),
      ).toBeVisible();
    }
  });
});
