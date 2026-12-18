import type { Metadata, Viewport } from "next";
import { ORIGIN, PROFILE } from "@/data/site";
import TopBar from "@/components/TopBar";
import SiteFooter from "@/components/SiteFooter";
import { BackToTop } from "@/components/PageTools";
import "../index.css";

export const metadata: Metadata = {
  metadataBase: new URL(ORIGIN),
  authors: [{ name: PROFILE.name, url: ORIGIN }],
  creator: PROFILE.name,
  icons: { icon: "/favicon.png" },
};
export const viewport: Viewport = { themeColor: "#09131e" };

const theme = `(() => {
  let value;
  try { value = localStorage.getItem("theme") } catch {}
  document.documentElement.dataset.theme = value === "light" || value === "dark"
    ? value : matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
})()`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body id="top">
        <TopBar />
        {children}
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
