"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import type { Role } from "@/lib/config";

const ACCENT = {
  lime: {
    dot: "border-lime bg-lime shadow-[0_0_10px_#b6ff3b]",
    text: "text-lime",
    fill: "bg-lime",
  },
  violet: {
    dot: "border-violet bg-violet shadow-[0_0_10px_#8b5cff]",
    text: "text-violet",
    fill: "bg-violet",
  },
} as const;

/** Vertical "system log" timeline; the rail draws itself as you scroll (GSAP scrub). */
export default function Timeline({
  roles,
  accent = "lime",
}: {
  roles: Role[];
  accent?: keyof typeof ACCENT;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const a = ACCENT[accent];

  useEffect(() => {
    const { gsap } = getGsap();
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("plain")
    ) {
      gsap.set(fill.current, { scaleY: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: true,
          },
        },
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrap} className="relative pl-8 sm:pl-10">
      <div className="absolute bottom-0 left-[7px] top-1 w-px bg-line" />
      <div
        ref={fill}
        className={`absolute bottom-0 left-[7px] top-1 w-px origin-top ${a.fill}`}
        style={{ transform: "scaleY(0)" }}
      />
      <ol className="space-y-8">
        {roles.map((r) => (
          <li key={`${r.org}-${r.title}`} data-r className="relative">
            <span
              className={`absolute -left-8 top-1.5 h-[15px] w-[15px] border-2 sm:-left-10 ${a.dot}`}
            />
            <div data-sfx className="panel panel-hover p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-pixel text-3xl uppercase tracking-wide text-ice">
                    {r.title}
                  </h3>
                  <p className={`font-mono text-sm ${a.text}`}>@ {r.org}</p>
                </div>
                <div className="text-right font-mono text-xs text-dim">
                  <div>
                    {r.start} → {r.end}
                  </div>
                  {r.current && (
                    <div className="mt-1 inline-flex items-center gap-1.5 text-lime">
                      <span className="h-1.5 w-1.5 animate-ping rounded-full bg-lime" />{" "}
                      [ CURRENT ]
                    </div>
                  )}
                </div>
              </div>
              {r.points.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-dim">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className={a.text}>▸</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
