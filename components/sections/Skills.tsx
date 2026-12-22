"use client";

import Reveal, { SectionTitle } from "../Reveal";
import { SKILLS } from "@/lib/config";
import { sfx } from "@/lib/sound";

/** Every skill from SKILLS, uppercase, no repeats (case-insensitive). */
const TICKER = (() => {
  const seen = new Set<string>();
  return SKILLS.flatMap((g) => g.items).flatMap((i) => {
    const t = i.toUpperCase();
    if (seen.has(t)) return [];
    seen.add(t);
    return [t];
  });
})();

const COLORS = [
  "text-lime",
  "text-violet",
  "text-coral",
  "text-lime",
  "text-violet",
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-panel/30 py-24">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle idx="03" tag="MODULES" title="LOADED SKILLS" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((g, i) => (
            <div key={g.group} data-r className="panel panel-hover p-5">
              <div className="mb-4 flex items-center justify-between font-mono text-xs">
                <span
                  className={`font-bold tracking-widest ${COLORS[i % COLORS.length]}`}
                >
                  {String(i + 1).padStart(2, "0")} {"// "}
                  {g.group}
                </span>
                <span className="text-dim">[{g.tag}]</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span
                    key={s}
                    onMouseEnter={() => sfx.blip()}
                    className="cursor-default border border-line bg-void/60 px-3 py-1.5 font-mono text-xs text-ice transition hover:-translate-y-0.5 hover:border-lime hover:text-lime"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* ticker: every skill once, two identical halves so the loop is seamless */}
      <div
        className="mt-16 overflow-hidden border-y border-line bg-void py-2.5 font-mono text-xs text-lime"
        aria-hidden
      >
        <div
          className="marquee flex w-max"
          style={{ animationDuration: `${TICKER.length * 2.2}s` }}
        >
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0">
              {TICKER.map((t) => (
                <span key={`${n}-${t}`} className="whitespace-nowrap px-5">
                  {t} <span className="text-violet">{"///"}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
