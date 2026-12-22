"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Reveal, { SectionTitle } from "../Reveal";
import { FEATURED, PROFILE } from "@/lib/config";
import { sfx } from "@/lib/sound";
import { timeAgo, useGithub, type GhRepo } from "../GithubProvider";

function Card({ f, repo, loading }: { f: (typeof FEATURED)[number]; repo?: GhRepo; loading: boolean }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 200, damping: 18 });

  const fresh = repo?.active;
  const url = repo?.url ?? `${PROFILE.github}/${f.repo}`;

  return (
    <div style={{ perspective: 900 }} data-r>
      <motion.article
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onMouseEnter={() => sfx.blip()}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        className="panel panel-hover flex h-full flex-col justify-between p-5"
      >
        <div style={{ transform: "translateZ(30px)" }}>
          <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
            <span className="text-dim">/{f.repo}</span>
            {loading ? (
              <span className="text-dim">SYNC…</span>
            ) : fresh ? (
              <span className="flex items-center gap-1.5 text-lime">
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-lime" /> ACTIVE
              </span>
            ) : (
              <span className="text-violet">STABLE</span>
            )}
          </div>
          <h3 className="font-pixel text-3xl uppercase tracking-wide text-ice">{f.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-dim">{repo?.description ?? f.blurb}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {f.stack.map((s) => (
              <span key={s} className="border border-line px-2 py-0.5 font-mono text-[10px] text-lime">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div style={{ transform: "translateZ(20px)" }} className="mt-5 border-t border-line pt-3">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-dim">
            <span>{repo?.language ?? "—"}</span>
            <span>★ {repo?.stars ?? 0}</span>
            <span>{repo ? `pushed ${timeAgo(repo.pushedAt)}` : "—"}</span>
          </div>
          <div className="flex gap-2 font-mono text-xs">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.beep()}
              className="border border-lime bg-lime/10 px-3 py-1.5 font-bold text-lime transition hover:bg-lime hover:text-void"
            >
              [ CODE ↗ ]
            </a>
            {repo?.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfx.beep()}
                className="border border-violet px-3 py-1.5 text-violet transition hover:bg-violet hover:text-void"
              >
                [ LIVE ↗ ]
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function Feed() {
  const { data, loading, fresh } = useGithub();
  return (
    <div data-r className="panel mt-10 p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 font-mono text-xs">
        <span className="flex items-center gap-2 text-lime">
          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-lime" />
          LIVE_GITHUB_FEED
        </span>
        <span className="text-dim">
          polls every 60s · last sync {data ? new Date(data.fetchedAt).toLocaleTimeString("en-GB") : "--:--:--"}
        </span>
      </div>
      {loading && !data ? (
        <p className="cursor font-mono text-sm text-dim">connecting to github</p>
      ) : (
        <ul className="divide-y divide-line font-mono text-xs sm:text-sm">
          {data?.feed.map((e) => (
            <li
              key={e.id}
              className={`flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5 ${fresh.includes(e.id) ? "bg-lime/10" : ""}`}
            >
              <span className="w-14 text-violet">{e.kind}</span>
              <span className="text-lime">{e.repo}</span>
              <span className="min-w-0 flex-1 truncate text-dim">{e.text}</span>
              <span className="text-dim">{timeAgo(e.at)}</span>
            </li>
          ))}
          {!data?.feed.length && <li className="py-3 text-dim">no public activity found</li>}
        </ul>
      )}
    </div>
  );
}

export default function Projects() {
  const { data, loading } = useGithub();
  const featuredNames = new Set(FEATURED.map((f) => f.repo));
  const others = data?.repos.filter((r) => !featuredNames.has(r.name)) ?? [];

  return (
    <section id="projects" className="border-t border-line py-24">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle idx="03" tag="BUILDS" title="PROJECTS // LIVE" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((f) => (
            <Card key={f.repo} f={f} loading={loading} repo={data?.repos.find((r) => r.name === f.repo)} />
          ))}
        </div>

        <Feed />

        {others.length > 0 && (
          <div data-r className="mt-8">
            <div className="mb-3 font-mono text-xs text-dim">{"// "}MORE_REPOSITORIES ({others.length})</div>
            <div className="flex flex-wrap gap-2">
              {others.map((r) => (
                <a
                  key={r.name}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sfx.blip()}
                  className="border border-line bg-panel/60 px-3 py-1.5 font-mono text-xs text-ice transition hover:border-lime hover:text-lime"
                >
                  {r.name} <span className="text-dim">· {r.language ?? "—"}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  );
}
