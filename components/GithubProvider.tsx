"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { sfx } from "@/lib/sound";

export type GhRepo = {
  name: string;
  url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
  active: boolean;
};
export type GhFeedItem = { id: string; kind: string; repo: string; text: string; at: string };
export type GhData = {
  ok: boolean;
  user: { repos: number; followers: number } | null;
  repos: GhRepo[];
  feed: GhFeedItem[];
  fetchedAt: string;
};

const Ctx = createContext<{ data: GhData | null; loading: boolean; fresh: string[] }>({
  data: null,
  loading: true,
  fresh: [],
});
export const useGithub = () => useContext(Ctx);

/** Polls /api/github every 60s — the "real-time" heartbeat of the portfolio. */
export default function GithubProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<GhData | null>(null);
  const [loading, setLoading] = useState(true);
  const [fresh, setFresh] = useState<string[]>([]);
  const seen = useRef<Set<string> | null>(null);

  useEffect(() => {
    let alive = true;
    async function pull() {
      try {
        const res = await fetch("/api/github", { cache: "no-store" });
        const json = (await res.json()) as GhData;
        if (!alive) return;
        // GitHub refused (rate limit / network): keep showing the last good data, retry next poll.
        if (!json.ok) {
          setData((prev) => (prev?.ok ? prev : json));
          return;
        }
        const ids = json.feed.map((f) => f.id);
        if (seen.current) {
          const novel = ids.filter((id) => !seen.current!.has(id));
          if (novel.length) {
            setFresh(novel);
            sfx.ping();
          }
        }
        seen.current = new Set(ids);
        setData(json);
      } catch {
        /* keep last good data */
      } finally {
        if (alive) setLoading(false);
      }
    }
    void pull();
    const id = setInterval(pull, 60_000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  return <Ctx.Provider value={{ data, loading, fresh }}>{children}</Ctx.Provider>;
}

export function timeAgo(iso: string) {
  const s = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  const units: [number, string][] = [[31536000, "y"], [2592000, "mo"], [86400, "d"], [3600, "h"], [60, "m"]];
  for (const [n, u] of units) if (s >= n) return `${Math.floor(s / n)}${u} ago`;
  return `${s}s ago`;
}
