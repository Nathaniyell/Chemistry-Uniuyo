"use client";

import { useState } from "react";
import { HiCheck, HiClipboard } from "react-icons/hi2";

export default function CopyCitation({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 3000);
  };

  const Icon = status === "copied" ? HiCheck : HiClipboard;
  return (
    <button
      type="button"
      onClick={copy}
      className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
    >
      <Icon className="size-4" aria-hidden />
      <span aria-live="polite">
        {status === "copied" ? "Copied" : status === "failed" ? "Select the text to copy it" : "Copy citation"}
      </span>
    </button>
  );
}
