import type { Metadata } from "next";
import {
  ARTICLE,
  ORIGIN,
  PROFILE,
  PROJECTS,
  PUBLICATION,
  SOCIALS,
  STACK_HIGHLIGHTS,
  projectPath,
  type Project,
} from "@/data/site";

const home = ORIGIN + "/";
const personId = home + "#person";
const self = { "@id": personId };
const website = { "@id": home + "#website" };
const canonical = (p?: Project) => (p ? ORIGIN + projectPath(p) : home);

export function pageMetadata(p?: Project): Metadata {
  const article = p?.schemaType === "ScholarlyArticle";
  const title = article
    ? p.title + " — статья о VR и трекинге взгляда | " + PROFILE.name
    : p
      ? p.title + " — " + PROFILE.name
      : PROFILE.name + " — " + PROFILE.title;
  const description = article
    ? `${PROFILE.name} — соавтор статьи в ${ARTICLE.journal} о записи движений глаз в VR. Разработал модуль на C# для Narupa iMD и HTC Vive Pro Eye`
    : (p?.description ??
      PROFILE.summary.replaceAll("\u00a0", " ") +
        ". React, Next.js, TypeScript, Rust");
  const url = canonical(p);
  const image = ORIGIN + "/og/" + (p?.slug ?? "profile") + "/preview.png";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      locale: "ru_RU",
      siteName: PROFILE.site,
      type: article ? "article" : p ? "website" : "profile",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

const person = {
  ...self,
  "@type": "Person",
  name: PROFILE.name,
  alternateName: [PROFILE.latinName, "gosvoh"],
  url: home,
  image: home + "assets/gosvoh.webp",
  jobTitle: PROFILE.title,
  description: PROFILE.summary,
  knowsAbout: STACK_HIGHLIGHTS,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Университет ИТМО" },
  sameAs: SOCIALS.filter((s) => s.name !== "Email").map((s) => s.href),
};

function workEntity(p: Project) {
  const base = {
    "@id": canonical(p) + "#work",
    name: p.title,
    description: p.description,
    url: canonical(p),
  };
  if (p.schemaType === "ScholarlyArticle")
    return {
      ...base,
      "@type": p.schemaType,
      name: ARTICLE.title,
      headline: ARTICLE.title,
      author: ARTICLE.authors.map((name) =>
        name === PROFILE.latinName ? self : { "@type": "Person", name },
      ),
      datePublished: ARTICLE.online,
      inLanguage: "en",
      sameAs: p.url,
      identifier: p.url,
      pagination: ARTICLE.pages,
      isPartOf: {
        "@type": "PublicationIssue",
        issueNumber: ARTICLE.issue,
        datePublished: ARTICLE.print,
        isPartOf: {
          "@type": "PublicationVolume",
          volumeNumber: ARTICLE.volume,
          isPartOf: {
            "@type": "Periodical",
            name: ARTICLE.journal,
          },
        },
      },
    };
  return {
    ...base,
    "@type": p.schemaType,
    keywords: p.stack,
    sameAs: p.url ?? p.github,
    ...(p.contributor ? { contributor: self } : { creator: self }),
    ...(p.schemaType === "SoftwareSourceCode"
      ? { codeRepository: p.github, programmingLanguage: p.stack?.[0] }
      : {}),
    operatingSystem: p.operatingSystem,
  };
}

export function StructuredData({ work }: { work?: Project }) {
  const url = canonical(work);
  const graph = [
    person,
    {
      ...website,
      "@type": "WebSite",
      url: home,
      name: PROFILE.site,
      author: self,
      inLanguage: "ru",
    },
    ...(work
      ? [
          {
            "@type": "WebPage",
            "@id": url + "#page",
            url,
            name: work.title,
            inLanguage: "ru",
            author: self,
            isPartOf: website,
            mainEntity: workEntity(work),
            breadcrumb: { "@id": url + "#breadcrumbs" },
          },
          {
            "@type": "BreadcrumbList",
            "@id": url + "#breadcrumbs",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: PROFILE.name,
                item: home,
              },
              { "@type": "ListItem", position: 2, name: work.title, item: url },
            ],
          },
        ]
      : [
          {
            "@type": "ProfilePage",
            "@id": home + "#profile",
            url: home,
            name: PROFILE.name,
            mainEntity: self,
            isPartOf: website,
            inLanguage: "ru",
            hasPart: [...PROJECTS, PUBLICATION].map((p) => ({
              "@type": "WebPage",
              "@id": canonical(p) + "#page",
              name: p.title,
              url: canonical(p),
            })),
          },
        ]),
  ];
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replaceAll("<", "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
