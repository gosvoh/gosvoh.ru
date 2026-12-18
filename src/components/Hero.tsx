import { PROFILE } from "@/data/site";

export default function Hero() {
  return (
    <div className="hero">
      <div>
        <h1>{PROFILE.name}</h1>
        <p>{PROFILE.title}</p>
        <p>{PROFILE.summary}</p>
      </div>
      <img
        src="/assets/gosvoh.webp"
        fetchPriority="high"
        alt={PROFILE.name}
        width="220"
        height="220"
      />
    </div>
  );
}
