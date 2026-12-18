import { useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";

export default function CopyButton({
  value,
  email = false,
}: {
  value: string;
  email?: boolean;
}) {
  const [message, setMessage] = useState("");
  const Icon = message === "Скопировано" ? Check : email ? Copy : Link2;
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Скопировано");
    } catch {
      setMessage("Скопируйте вручную");
    }
  }
  return (
    <div className="copy">
      <button
        className="action"
        onClick={copy}
        onBlur={() => {
          if (message === "Скопировано") setMessage("");
        }}
        aria-label={email ? "Скопировать почту" : "Скопировать ссылку"}
      >
        <Icon size={18} aria-hidden />
        {!email && "Ссылка"}
      </button>
      <span role="status">{message}</span>
      {message === "Скопируйте вручную" && (
        <input
          autoFocus
          readOnly
          value={value}
          aria-label="Текст для копирования"
          onFocus={(e) => e.currentTarget.select()}
          onBlur={() => setMessage("")}
        />
      )}
    </div>
  );
}
