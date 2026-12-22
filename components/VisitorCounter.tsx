"use client";

import { useEffect, useState } from "react";

/** Counts each browser once (localStorage flag); everyone else just reads the number. */
export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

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

  if (count === null) return null;
  return (
    <span className="text-violet" title="Unique browsers that have visited">
      [VISITOR #{String(count).padStart(6, "0")}]
    </span>
  );
}
