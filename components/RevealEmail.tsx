"use client";

import { useState } from "react";
import { initAudio, sfx } from "@/lib/sound";

/** Email is shown only after a click (kept out of the initial HTML). */
export default function RevealEmail({ email, compact = false }: { email: string; compact?: boolean }) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!shown) {
    return (
      <button
        onClick={() => {
          initAudio();
          sfx.granted();
          setShown(true);
        }}
        onMouseEnter={() => sfx.blip()}
        className={`border border-coral/60 bg-coral/10 font-mono font-bold tracking-widest text-coral transition hover:bg-coral hover:text-void ${compact ? "px-3 py-1.5 text-[11px]" : "px-3 py-1.5 text-xs"}`}
      >
        [ REVEAL EMAIL ]
      </button>
    );
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-3 font-mono text-sm">
      <a href={`mailto:${email}`} onClick={() => sfx.beep()} className="text-ice underline-offset-4 hover:text-lime hover:underline">
        {email} ↗
      </a>
      <button
        onClick={async () => {
          await navigator.clipboard?.writeText(email);
          setCopied(true);
          sfx.ok();
          setTimeout(() => setCopied(false), 1500);
        }}
        className="border border-line px-2 py-0.5 text-[11px] text-dim transition hover:border-lime hover:text-lime"
      >
        {copied ? "COPIED ✓" : "COPY"}
      </button>
    </span>
  );
}
