"use client";

import { useEffect, useState } from "react";

/** Counts each browser once (localStorage flag); everyone else just reads the number. */
export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let alive = true;
    const seen = localStorage.getItem("sr-visited") === "1";
    fetch("/api/visits", { method: seen ? "GET" : "POST" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { count: number }) => {
        if (!seen) localStorage.setItem("sr-visited", "1");
        if (alive) setCount(d.count);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // count up to the real number (instant when the visitor prefers reduced motion)
  useEffect(() => {
    if (count === null) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const dur = reduced ? 0 : 900;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = dur ? Math.min(1, (t - t0) / dur) : 1;
      setShown(Math.round(count * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [count]);

  if (count === null) return null;
  return (
    <span className="text-violet" title="Unique browsers that have visited">
      [VISITOR #{String(shown).padStart(6, "0")}]
    </span>
  );
}
