import { ACHIEVEMENTS } from "@/data/site";

export default function Achievements() {
  return (
    <ul id="achievements" aria-label="Опыт в цифрах">
      {ACHIEVEMENTS.map(({ metric, label }) => (
        <li key={label}>
          <strong>{metric}</strong>
          {label}
        </li>
      ))}
    </ul>
  );
}
