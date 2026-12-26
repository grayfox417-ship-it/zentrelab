"use client";

import { useState } from "react";

interface CopyToClipboardProps {
  value: string;
  label: string;
  className?: string;
}

export function CopyToClipboard({
  value,
  label,
  className = "",
}: CopyToClipboardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex min-h-[44px] items-center gap-2 transition-opacity hover:opacity-85 ${className}`}
      aria-live="polite"
    >
      <span>{copied ? "Copiado ✓" : label}</span>
      <span className="font-mono text-xs opacity-70">{copied ? value : "⧉"}</span>
    </button>
  );
}
