"use client";

import { PROFILE } from "@/lib/config";
import { sfx } from "@/lib/sound";
import RevealEmail from "../RevealEmail";

const hov = () => sfx.blip();
const link =
  "border border-line px-3 py-1.5 font-mono text-[11px] tracking-widest text-ice transition hover:border-lime hover:text-lime";

/** 30-second path for recruiters: the four things they usually want, in one bar. */
export default function RecruiterStrip() {
  return (
    <div className="border-y border-line bg-panel/70">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <span className="font-mono text-[11px] tracking-widest text-lime">
          {"// "}RECRUITER_QUICK_LINKS
        </span>
        <span className="hidden h-px flex-1 bg-line sm:block" />
        {PROFILE.resume && (
          <a
            href={PROFILE.resume}
            download
            onMouseEnter={hov}
            onClick={() => sfx.beep()}
            className={`${link} border-lime/60 text-lime`}
          >
            RÉSUMÉ ↓
          </a>
        )}
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={hov}
          onClick={() => sfx.beep()}
          className={link}
        >
          LINKEDIN ↗
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={hov}
          onClick={() => sfx.beep()}
          className={link}
        >
          GITHUB ↗
        </a>
        {PROFILE.email && <RevealEmail email={PROFILE.email} compact />}
      </div>
    </div>
  );
}
