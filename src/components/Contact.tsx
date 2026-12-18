import { Mail, Download } from "lucide-react";
import {
  SiDiscord,
  SiGithub,
  SiTelegram,
  SiVk,
} from "@icons-pack/react-simple-icons";
import { SOCIALS, PROFILE } from "@/data/site";
import CopyButton from "./CopyButton";

const icons = {
  Email: Mail,
  VK: SiVk,
  Telegram: SiTelegram,
  GitHub: SiGithub,
  Discord: SiDiscord,
};

export default function Contact() {
  return (
    <section id="contact">
      <h2>Открыт к интересным задачам</h2>
      <div className="email-row">
        <a href={"mailto:" + PROFILE.email}>
          <Mail aria-hidden />
          {PROFILE.email}
        </a>
        <CopyButton email value={PROFILE.email} />
      </div>
      <div className="contacts">
        <a
          className="resume"
          download="Alexey-Vokhmin-CV.pdf"
          href="/resume.pdf"
        >
          <Download size={19} aria-hidden />
          Скачать резюме PDF
        </a>
        {SOCIALS.filter((s) => s.name !== "Email").map(({ name, href }) => {
          const Icon = icons[name];
          return (
            <a key={name} href={href} target="_blank" rel="noreferrer">
              <Icon size={20} aria-hidden />
              {name === "GitHub" ? "Открыть GitHub" : name}
            </a>
          );
        })}
      </div>
    </section>
  );
}
