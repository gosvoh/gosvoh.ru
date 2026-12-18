"use client";

import { useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";

export default function CopyButton({
  value,
  email = false,
}: {
  value: string;
  email?: boolean;
}) {
  const [result, setResult] = useState<{ fallback?: string } | null>(null);
  const copied = result !== null && !result.fallback;
  const Icon = copied ? Check : email ? Copy : Link2;
  async function copy() {
    const text = email ? value : new URL(value, window.location.origin).href;
    try {
      await navigator.clipboard.writeText(text);
      setResult({});
    } catch {
      setResult({ fallback: text });
    }
  }
  return (
    <div className="copy">
      <button
        className="action"
        onClick={copy}
        onBlur={() => {
          if (copied) setResult(null);
        }}
        aria-label={email ? "Скопировать почту" : "Скопировать ссылку"}
      >
        <Icon size={18} aria-hidden />
        {!email && "Ссылка"}
      </button>
      <span role="status">
        {copied ? "Скопировано" : result?.fallback ? "Скопируйте вручную" : ""}
      </span>
      {result?.fallback && (
        <input
          autoFocus
          readOnly
          value={result.fallback}
          aria-label="Текст для копирования"
          onFocus={(e) => e.currentTarget.select()}
          onBlur={() => setResult(null)}
        />
      )}
    </div>
  );
}
