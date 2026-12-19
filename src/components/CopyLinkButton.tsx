"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { useLocale } from "./LocaleProvider";

export function CopyLinkButton({ label }: { label?: string }) {
  const { messages } = useLocale();
  const a = messages.article;
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  const copy = async () => {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setFailed(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
      window.setTimeout(() => setFailed(false), 2400);
    }
  };

  return (
    <button type="button" className={`share-copy ${copied ? "is-copied" : ""}`} onClick={copy} aria-live="polite">
      {copied ? <Check size={13} /> : <Link2 size={13} />}
      <span>{copied ? a.copiedLink : failed ? a.copyFailed : (label ?? a.copyArticle)}</span>
    </button>
  );
}
