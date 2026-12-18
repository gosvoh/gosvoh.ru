import IndustriesLogo from "@/assets/logos/industries.webp";
import FacultyLogo from "@/assets/logos/faculty.webp";
import FoundationLogo from "@/assets/logos/foundation.ico";
import SerovaLogo from "@/assets/logos/serova.png";
import KoverLogo from "@/assets/logos/kover.webp";
import NarupaLogo from "@/assets/logos/narupa.webp";
import GetExpLogo from "@/assets/logos/get-exp.webp";
import NmuLogo from "@/assets/logos/nmu.svg";
import CollegeLogo from "@/assets/logos/college.svg";
import DesktopLogo from "@/assets/logos/desktop.webp";
import WishLogo from "@/assets/logos/wish.webp";
import QuizLogo from "@/assets/logos/quiz.webp";
import FestLogo from "@/assets/logos/fest.webp";
import BioconLogo from "@/assets/biocon-logo.webp";
import LmsLogo from "@/assets/lms-logo.webp";
import EditorjsLogo from "@/assets/editorjs-logo.svg";
import WorktimeLogo from "@/assets/worktime-logo.svg";
import WeddingLogo from "@/assets/wedding-logo.svg";

const screenshots = new Map<string, string[]>();
const files = import.meta.glob<string>("../assets/screenshots/*/*.webp", {
  eager: true,
  import: "default",
});
for (const path of Object.keys(files).sort((a, b) =>
  a.localeCompare(b, "en", { numeric: true }),
)) {
  const slug = path.split("/").at(-2)!;
  if (!screenshots.has(slug)) screenshots.set(slug, []);
  screenshots.get(slug)!.push(files[path]);
}

screenshots.set("get-exp", [
  "/projects/GetExpForEverything/example1.gif",
  "/projects/GetExpForEverything/example2.gif",
]);

export type Project = {
  title: string;
  description: string;
  url?: string;
  github?: string;
  image: string;
  secondImage?: string;
  captions?: string[];
  example?: string;
  slug: string;
  tasks: string;
  stack?: string[];
  year: string;
  category?: "Образование" | "Сайты" | "Инструменты";
  featured?: {
    title: string;
    subtitle: string;
    summary: string;
    cover: number;
  };
};

export type Social = {
  name: "Email" | "VK" | "Telegram" | "GitHub" | "Discord";
  href: string;
};

export type EduItem = {
  year: string;
  degree: string;
  field: string;
};

export const PROFILE = {
  name: "Алексей Вохмин",
  title: "Fullstack-разработчик",
  summary:
    "Создаю веб-сервисы, образовательные платформы и\u00a0десктопные приложения\u00a0— от\u00a0проектирования интерфейсов до\u00a0развёртывания и\u00a0сопровождения",
  location: "Всеволожск / Санкт-Петербург",
  email: "vohmina2011@yandex.ru",
  site: "gosvoh.ru",
  english: "B2",
  course: "Основы программирования на Python и R",
  experienceYears: "4+",
  edu: [
    { year: "2025", degree: "Магистр", field: "Веб-технологии · ИТМО" },
    { year: "2023", degree: "Бакалавр", field: "Программная инженерия · ИТМО" },
  ] as EduItem[],
};

export const STACK_HIGHLIGHTS: string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Bun",
  "PostgreSQL",
  "Prisma",
  "Drizzle",
  "Tailwind",
  "Docker",
  "Nginx",
  "Linux",
  "CI/CD",
  "REST API",
  "Auth.js",
  "Rust",
  "Slint",
];

export const ARTICLE_TITLE =
  "Implementation of Eye-Tracking Recording Tool into Narupa iMD VR Environment for Application in Chemistry Education";

export const PUBLICATION: Project = {
  title: "Narupa ITMO SCAMT",
  description:
    "В Narupa iMD студенты исследуют движение молекул в виртуальной реальности. Вместе с коллегами из ИТМО мы добавили инструмент, который записывает, куда смотрит участник во время работы с молекулярной моделью",
  github: "https://github.com/gosvoh/ITMO-SCAMT-Ilya",
  url: "https://doi.org/10.1021/acs.jchemed.3c00138",
  image: NarupaLogo,
  tasks:
    "В Unity я написал на C# модуль для работы с датчиками взгляда шлема HTC Vive Pro Eye. В статье мы описали, как устроена запись движений глаз и как адаптировать инструмент для других VR-сред",
  stack: ["Unity", "C#", "SRanipal", "Python"],
  year: "2022–2024",
  slug: "narupa",
};

export const PROJECTS: Project[] = [
  {
    title: "LMS 2.0 / cs.itmo.ru",
    description:
      "Провёл полный редизайн учебной платформы ИТМО по кибербезопасности и продолжаю развивать её фронтенд. Ежедневно платформой пользуются более 200 человек",
    url: "https://cs.itmo.ru",
    image: LmsLogo,
    tasks:
      "Переработал навигацию, страницы курсов и заданий, редакторы и отчёты. Привёл цвета и отступы к единой системе. Написал адаптивный компонент для 21 таблицы — на телефоне он превращает строки в карточки",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind",
      "Ant Design",
      "Editor.js",
      "TanStack Query",
      "Bun",
      "Vitest",
      "Playwright",
    ],
    year: "С июня 2023",
    slug: "lms",
    captions: [
      "Вход в платформу",
      "Список доступных курсов",
      "Страница курса",
      "Задания учебного модуля",
      "Просмотр учебного материала",
      "Редактор курса",
      "Баллы по модулям",
      "Открытые ответы",
    ],
    featured: {
      title: "LMS 2.0 / cs.itmo.ru",
      subtitle: "Полный редизайн и разработка",
      summary:
        "Провёл полный редизайн LMS ИТМО, создал редактор курсов и обновил архитектуру фронтенда",
      cover: 2,
    },
  },
  {
    title: "Сведения — Desktop",
    description:
      "Разработал приложение для Windows, в котором сотрудники образовательных организаций готовят раздел сайта «Сведения». Редактор работает без подключения к сети и запускается из одного EXE-файла",
    tasks:
      "Написал приложение на Rust и Slint. Собрал анкеты и реестры с поиском. Из списка замечаний можно перейти прямо к полю, которое нужно исправить",
    image: DesktopLogo,
    stack: ["Rust", "Slint", "XML", "Windows"],
    year: "2026",
    slug: "sveden",
    category: "Образование",
    captions: ["Редактор организации", "Проверка данных"],
  },
  {
    title: "НМУ и СКМК",
    description:
      "Разрабатываю портал, сайт университета и сайт колледжа. Объединил управление тремя сайтами в одной панели, сохранив для каждого свою структуру и права редакторов",
    tasks:
      "Разработал страницы программ, новости и разделы для абитуриентов. В Payload CMS добавил предварительный просмотр программы до публикации",
    image: NmuLogo,
    secondImage: CollegeLogo,
    stack: ["Next.js", "TypeScript", "Payload CMS", "Node.js", "PostgreSQL"],
    year: "2026",
    slug: "nmed",
    category: "Образование",
    captions: ["НМУ · Лечебное дело", "СКМК · Приём"],
  },
  {
    title: "LMS VKS",
    description:
      "Написал сервис для хранения и просмотра записей вебинаров в LMS ИТМО. Студент может открыть запись своего курса и сразу перейти к нужной минуте",
    tasks:
      "Настроил автоматический импорт из системы видеоконференций и загрузку через API. Сервис связывает видео с данными вебинара и обновляет каталог в SQLite",
    image: LmsLogo,
    stack: ["Bun", "Elysia", "SQLite", "Drizzle", "WebSocket"],
    year: "2026",
    slug: "lms-vks",
    category: "Образование",
    captions: ["Отчёт Bun · 26 тестов"],
  },
  {
    title: "Пульс Фест",
    description:
      "Создал сайт фестиваля медицинских профессий для школьников и родителей. На сайте можно подобрать мероприятия, скачать программу и зарегистрироваться",
    tasks:
      "Собрал расписание с фильтрами по аудитории и подготовил версию для печати в PDF. Для каждого гостя формирую письмо с маршрутом, датой, местом и контактами организаторов",
    url: "https://nmed-fest.gosvoh.ru/",
    image: FestLogo,
    stack: ["Next.js", "TypeScript", "SQLite", "Битрикс24", "Docker"],
    year: "2026",
    slug: "fest",
    category: "Сайты",
    captions: ["Главная и регистрация", "Программа фестиваля"],
  },
  {
    title: "Новогодняя кампания НМИ",
    description:
      "Разработал новогоднюю кампанию для НМИ и СКМК. Абитуриент отправляет пожелание на 2027 год и вопрос приёмной комиссии, а в ответ получает чек-лист своего учебного заведения",
    tasks:
      "Собрал две формы с разным оформлением и содержанием. Настроил сохранение обращений в SQLite и отправку нужного чек-листа через Nodemailer",
    url: "https://wish.nmed.pro/",
    image: WishLogo,
    stack: ["Next.js", "SQLite", "Nodemailer", "ExcelJS"],
    year: "2026",
    slug: "wish",
    category: "Сайты",
    captions: ["Пожелание для НМИ", "Версия для СКМК"],
  },
  {
    title: "Моя роль в медицине",
    description:
      "Создал профориентационный тест для школьников. В 12 ситуациях из медицинской практики участник выбирает, как бы он поступил, и получает рекомендации по шести направлениям интересов",
    tasks:
      "Реализовал выбор одного или двух вариантов. Алгоритм сравнивает баллы по каждому направлению и при равном результате показывает всех лидеров",
    url: "https://interests.nmed.pro/",
    image: QuizLogo,
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    year: "2026",
    slug: "interests",
    category: "Сайты",
    captions: ["Выбор направления", "Ситуация в клинике"],
  },
  {
    title: "Biotech.Industries",
    description:
      "Разработал сайт «ИТМО Биотех» для абитуриентов. Здесь можно сравнить образовательные треки, узнать о технологиях и выбрать мероприятие",
    url: "https://biotech.industries",
    github: "https://github.com/gosvoh/biotech.industries",
    image: IndustriesLogo,
    tasks:
      "Собрал на Next.js страницы программ, технологий и мероприятий. Адаптировал навигацию и анимации для разных размеров экрана",
    stack: ["React", "TypeScript", "Next.js", "Tailwind"],
    year: "2023",
    slug: "biotech-industries",
    captions: [
      "Главная страница",
      "Эксперты и лаборатории",
      "Направления и партнёры",
    ],
    category: "Сайты",
  },
  {
    title: "Факультет биотехнологий ИТМО",
    description:
      "Создал сайт факультета биотехнологий ИТМО и панель для сотрудников. Объединил на сайте образовательные программы, исследования, профили команды и новости из ВК",
    url: "https://biotech.itmo.ru/",
    github: "https://github.com/gosvoh/biotech",
    image: FacultyLogo,
    tasks:
      "Разработал каталог программ, страницы лабораторий и профили сотрудников. Добавил разделы для научных публикаций и выпускных работ",
    stack: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind",
      "Prisma",
      "Auth.js",
      "VK API",
      "Docker",
      "CI/CD",
    ],
    year: "2026",
    slug: "biotech-faculty",
    captions: [
      "Главная факультета",
      "Новости факультета",
      "Приветствие декана",
      "Команда факультета",
      "Программы обучения",
      "Научные лаборатории",
    ],
    featured: {
      title: "Биотех ИТМО",
      subtitle: "Сайт и новости из ВК",
      summary:
        "Разработал сайт факультета и настроил автоматическую синхронизацию новостей с ВК",
      cover: 0,
    },
  },
  {
    title: "Biotech.Foundation",
    description:
      "Разработал сайт мероприятия Biotech.Foundation для факультета биотехнологий ИТМО. До события сайт принимал заявки, а после него стал фотоархивом",
    url: "https://biotech-foundation.gosvoh.ru/",
    github: "https://github.com/gosvoh/biotech-foundation",
    image: FoundationLogo,
    tasks:
      "Написал форму и серверный обработчик заявок на Next.js. Настроил отправку писем по SMTP и журналирование событий с автоматической ротацией файлов",
    stack: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind",
      "Ant Design",
      "Docker",
      "Linux",
      "Nginx",
    ],
    year: "2025",
    slug: "biotech-foundation",
    captions: ["Страница мероприятия", "Фотоархив"],
    category: "Сайты",
  },
  {
    title: "Worktime Board",
    description:
      "Разработал общую доску, на которой руководитель распределяет часы между сотрудниками и видит, кто приближается к пределу нагрузки",
    github: "https://github.com/gosvoh/edit-worktime",
    image: WorktimeLogo,
    tasks:
      "Учёл размер ставки и индивидуальную норму часов. Добавил цветовую индикацию и настраиваемый порог предупреждения о перегрузке",
    stack: [
      "React",
      "TypeScript",
      "Bun",
      "Vite",
      "Tailwind",
      "SQLite",
      "WebSocket",
      "Docker",
    ],
    year: "2026",
    slug: "worktime",
    captions: ["Нагрузка сотрудников", "Задания и участники", "Тёмная тема"],
    category: "Инструменты",
  },
  {
    title: "Свадебный планер",
    description:
      "Создал персональный планер для подготовки к свадьбе. В 11 разделах собрал всё от списка гостей и бюджета до меню и расписания свадебного дня",
    github: "https://github.com/gosvoh/wedding-planner",
    image: WeddingLogo,
    tasks:
      "Связал списки гостей, задач и расходов в одном приложении. Добавил расчёт общей суммы бюджета и отдельные разделы для выбора площадки, фотографа и других подрядчиков",
    stack: [
      "React",
      "TypeScript",
      "Bun",
      "Tailwind",
      "Drizzle",
      "SQLite",
      "shadcn/ui",
      "Docker",
      "Claude",
    ],
    year: "2026",
    slug: "wedding",
    captions: ["Обзор подготовки", "Список гостей", "Бюджет", "Расписание дня"],
    category: "Инструменты",
  },
  {
    title: "BIOCON",
    description:
      "Самостоятельно разработал сайт международной конференции по промышленной биотехнологии BIOCON — от программы для участников до панели организаторов",
    url: "https://biocon.international",
    github: "https://github.com/gosvoh/biocon",
    image: BioconLogo,
    tasks:
      "Собрал программу с описаниями секций, каталог спикеров и страницу площадки с картой. Сохранил отдельные страницы конференций 2023 и 2024 годов, чтобы материалы прошлых лет оставались доступны",
    stack: ["React", "TypeScript", "Next.js", "Tailwind", "Drizzle"],
    year: "2024",
    slug: "biocon",
    captions: ["Главная BIOCON", "О конференции", "Новости"],
    featured: {
      title: "BIOCON",
      subtitle: "Международная конференция",
      summary:
        "Разработал сайт BIOCON с регистрацией участников и панелью организаторов",
      cover: 0,
    },
  },
  {
    title: "Get exp for everything",
    description:
      "Написал мод для Minecraft, который начисляет опыт за добычу блоков и создание предметов",
    github: "https://github.com/gosvoh/GetExpForEverything",
    url: "https://www.curseforge.com/minecraft/mc-mods/get-exp-for-everything",
    image: GetExpLogo,
    tasks:
      "На Java подключил обработчики событий Minecraft Forge. Мод определяет, какой блок добыл игрок или какой предмет он создал, и начисляет опыт по заданным правилам",
    stack: ["Java", "Minecraft Forge"],
    year: "2022",
    slug: "get-exp",
    captions: ["Создание предмета", "Добыча блока"],
    category: "Инструменты",
  },
  {
    title: "SEROVA.CAREERS",
    description:
      "Спроектировал и разработал сайт карьерного консультанта Надежды Серовой. Посетитель может познакомиться с её подходом и выбрать подходящий формат консультации",
    url: "https://serova.gosvoh.ru/",
    github: "https://github.com/gosvoh/serova-careers",
    image: SerovaLogo,
    tasks:
      "Продумал путь от описания карьерного запроса до сравнения форматов работы. Сверстал адаптивные разделы с отзывами, ответами на частые вопросы и контактами",
    stack: ["React", "TypeScript", "Next.js", "Tailwind"],
    year: "2024",
    slug: "serova",
    captions: ["Главная страница", "Опыт и подход", "Форматы консультаций"],
    category: "Сайты",
  },
  {
    title: "Kover roller",
    description:
      "Сделал для стримера @kover_undercover рулетку, которая находит случайную модификацию для выбранной игры в каталоге Nexus Mods",
    url: "https://kover-under-games.vercel.app",
    github: "https://github.com/gosvoh/kover_under_games",
    image: KoverLogo,
    tasks:
      "Разработал интерфейс на React с поиском игры по названию. На сервере связал выбор случайного мода с каталогом Nexus Mods и загрузкой сведений о находке",
    stack: ["React", "TypeScript", "Next.js"],
    year: "2023",
    slug: "kover",
    captions: ["Настройки рулетки", "Выбор игры"],
    category: "Инструменты",
  },
  {
    title: "editorjs-antd-renderer",
    description:
      "Создал библиотеку с открытым исходным кодом, которая превращает данные Editor.js в компоненты React с оформлением Ant Design. Использую её в LMS ИТМО для показа учебных материалов",
    github: "https://github.com/gosvoh/editorjs-antd-renderer",
    image: EditorjsLogo,
    stack: ["TypeScript", "React", "Ant Design", "Editor.js", "npm"],
    year: "2024",
    slug: "editorjs-renderer",
    category: "Инструменты",
    example: `<Renderer
  data={data}
  config={{
    code: { theme: "Dark" }
  }}
/>`,
    tasks:
      "Спроектировал API, описал типы данных для 13 видов блоков и написал компоненты для их отображения. Опубликовал библиотеку в npm",
  },
];

export const ACHIEVEMENTS = [
  { metric: PROJECTS.length, label: "проектов" },
  { metric: "100+", label: "адаптивных страниц" },
  { metric: "50+", label: "Docker-сервисов" },
  { metric: PROFILE.experienceYears, label: "года практического опыта" },
];

export const SOCIALS: Social[] = [
  { name: "Email", href: `mailto:${PROFILE.email}` },
  { name: "VK", href: "https://vk.com/gosvoh" },
  { name: "Telegram", href: "https://t.me/gosvoh" },
  { name: "GitHub", href: "https://github.com/gosvoh" },
  {
    name: "Discord",
    href: "https://discord.com/users/237653717690744832",
  },
];

export function getProjectScreenshots(
  project: Project,
): { src: string; alt: string }[] {
  return (screenshots.get(project.slug) ?? []).map((src, i) => ({
    src,
    alt: project.captions?.[i] ?? `${project.title} — скриншот ${i + 1}`,
  }));
}
