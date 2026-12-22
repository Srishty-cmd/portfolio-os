"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

/** Scroll-reveals every [data-r] descendant with a staggered GSAP ScrollTrigger. */
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    if ((window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("plain"))) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-r]", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 82%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SectionTitle({ idx, tag, title }: { idx: string; tag: string; title: string }) {
  return (
    <div data-r className="mb-10">
      <div className="mb-2 flex items-center gap-3 font-mono text-xs text-lime">
        <span>{"// "}{idx}_{tag}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <h2 className="font-pixel text-5xl uppercase tracking-wide text-ice sm:text-6xl">{title}</h2>
    </div>
  );
}
