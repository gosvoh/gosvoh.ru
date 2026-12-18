import Gosvoh from "@/assets/gosvoh.webp";
import { PROFILE } from "@/data/site";

export default function Hero() {
  return (
    <div className="hero">
      <div>
        <h1>{PROFILE.name}</h1>
        <p>
          {PROFILE.title} в{" "}
          <a href="https://itmo.ru/" target="_blank" rel="noreferrer">
            Университете ИТМО
          </a>
        </p>
        <p>Создаю учебные платформы, сайты и приложения для Windows</p>
      </div>
      <img src={Gosvoh} alt={PROFILE.name} width="220" height="220" />
    </div>
  );
}
