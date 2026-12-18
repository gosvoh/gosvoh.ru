import { PROFILE } from "@/data/site";

export default function SiteFooter() {
  return (
    <footer className="mt-14 text-sm text-fg-muted">
      © {new Date().getFullYear()} {PROFILE.name}
    </footer>
  );
}
