"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Reveal, { SectionTitle } from "../Reveal";
import { FEATURED, FLAGSHIP, IN_PROGRESS, PROFILE, type CaseStudy } from "@/lib/config";
import { sfx } from "@/lib/sound";
import { timeAgo, useGithub, type GhRepo } from "../GithubProvider";

const ACCENTS = ["text-lime", "text-violet", "text-coral"] as const;

function Thumb({ f, idx }: { f: (typeof FEATURED)[number]; idx: number }) {
  if (f.image) {
    return <Image src={f.image} alt={`${f.title} screenshot`} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />;
  }
  const acc = ACCENTS[idx % ACCENTS.length];
  return (
    <div className="bg-grid relative flex h-full flex-col justify-between bg-panel2 p-3" aria-hidden>
      <span className={`font-mono text-[10px] tracking-widest ${acc}`}>[PROJECT_{String(idx + 1).padStart(2, "0")}]</span>
      <span className={`pointer-events-none absolute -bottom-4 right-3 font-pixel text-8xl leading-none opacity-20 ${acc}`}>
        {String(idx + 1).padStart(2, "0")}
      </span>
      <span className="font-mono text-[10px] text-dim">{f.stack.slice(0, 4).join(" · ")}</span>
    </div>
  );
}

function CaseFile({ title, cs, onClose }: { title: string; cs: CaseStudy; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const block = (label: string, items: string[], color: string) => (
    <div>
      <div className={`mb-2 font-mono text-xs ${color}`}>[ {label} ]</div>
      <ul className="space-y-1.5 text-sm leading-relaxed text-dim">
        {items.map((i) => (
          <li key={i} className="flex gap-2">
            <span className="text-lime">▸</span>
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} case file`}
    >
      <motion.div
        initial={{ y: 24, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 24, scale: 0.98 }}
        onClick={(e) => e.stopPropagation()}
        className="panel max-h-[88vh] w-full max-w-3xl overflow-y-auto p-6 sm:p-8"
      >
        <div className="mb-4 flex items-start justify-between gap-4 border-b border-line pb-3">
          <div>
            <div className="font-mono text-xs text-lime">[ CASE_FILE // {title.toUpperCase()} ]</div>
            <p className="mt-2 text-base text-ice">{cs.tagline}</p>
          </div>
          <button onClick={onClose} aria-label="Close case file" className="border border-line px-2 py-1 font-mono text-xs text-dim hover:border-lime hover:text-lime">
            ✕ ESC
          </button>
        </div>
        <div className="space-y-6">
          {block("WHAT_IT_DOES", cs.features, "text-lime")}
          {block("HOW_IT_IS_BUILT", cs.architecture, "text-violet")}
          {block("MY_CONTRIBUTION", cs.contribution, "text-coral")}
        </div>
        <p className="mt-6 border-t border-line pt-3 font-mono text-[11px] text-dim">
          Source: repository code and résumé. Features listed are those present in the codebase.
        </p>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

function StaticCard({
  idx,
  name,
  status,
  statusClass,
  title,
  blurb,
  facts,
  stack,
  note,
  href,
}: {
  idx: number;
  name: string;
  status: string;
  statusClass: string;
  title: string;
  blurb: string;
  facts?: [string, string][];
  stack?: string[];
  note: string;
  href?: string;
}) {
  const acc = ACCENTS[idx % ACCENTS.length];
  return (
    <div data-r className="h-full">
      <article className="panel panel-hover flex h-full flex-col justify-between p-5">
        <div>
          <div className="bg-grid relative -mx-5 -mt-5 mb-4 flex h-32 flex-col justify-between overflow-hidden border-b border-line bg-panel2 p-3" aria-hidden>
            <span className={`font-mono text-[10px] tracking-widest ${acc}`}>[PROJECT_{String(idx + 1).padStart(2, "0")}]</span>
            <span className={`font-pixel text-5xl uppercase leading-none glow-lime ${acc}`}>{name}</span>
          </div>
          <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
            <span className={`flex items-center gap-1.5 ${statusClass}`}>
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-current" /> {status}
            </span>
          </div>
          <h3 className="font-pixel text-3xl uppercase tracking-wide text-ice">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-dim">{blurb}</p>
          {stack && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {stack.map((t) => (
                <span key={t} className="border border-line px-2 py-0.5 font-mono text-[10px] text-lime">
                  {t}
                </span>
              ))}
            </div>
          )}
          {facts && (
            <dl className="mt-4 grid gap-2 font-mono text-xs">
              {facts.map(([k, v]) => (
                <div key={k} className="border border-line bg-void/50 p-2">
                  <dt className="text-violet">{k}</dt>
                  <dd className="text-ice">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="mt-5 border-t border-line pt-3 font-mono text-[11px] text-dim">
          <div className={href ? "mb-3" : ""}>{note}</div>
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.beep()}
              className="inline-block border border-lime bg-lime/10 px-3 py-1.5 text-xs font-bold text-lime transition hover:bg-lime hover:text-void"
            >
              [ CODE ↗ ]
            </a>
          )}
        </div>
      </article>
    </div>
  );
}

function Card({ f, repo, loading, idx }: { f: (typeof FEATURED)[number]; repo?: GhRepo; loading: boolean; idx: number }) {
  const [caseOpen, setCaseOpen] = useState(false);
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
          <div className="relative -mx-5 -mt-5 mb-4 h-32 overflow-hidden border-b border-line">
            <Thumb f={f} idx={idx} />
          </div>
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
          {f.facts && (
            <dl className="mt-4 grid gap-2 font-mono text-xs">
              {f.facts.map(([k, v]) => (
                <div key={k} className="border border-line bg-void/50 p-2">
                  <dt className="text-violet">{k}</dt>
                  <dd className="text-ice">{v}</dd>
                </div>
              ))}
            </dl>
          )}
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
            {f.caseStudy && (
              <button
                onClick={() => {
                  sfx.beep();
                  setCaseOpen(true);
                }}
                className="border border-coral/70 px-3 py-1.5 text-coral transition hover:bg-coral hover:text-void"
              >
                [ CASE FILE ]
              </button>
            )}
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
      <AnimatePresence>
        {caseOpen && f.caseStudy && <CaseFile title={f.title} cs={f.caseStudy} onClose={() => setCaseOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

function Feed({ others }: { others: GhRepo[] }) {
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
          {!data?.feed.length && <li className="py-3 text-dim">
              {data && !data.ok ? "GitHub is busy right now (rate limit) · retrying in 60s" : "no public activity found"}
            </li>}
        </ul>
      )}
      {others.length > 0 && (
        <div className="mt-4 border-t border-line pt-4">
          <div className="mb-3 font-mono text-xs text-dim">{"// "}GITHUB_WALL · MORE_REPOSITORIES ({others.length})</div>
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
    </div>
  );
}

export default function Projects() {
  const { data, loading } = useGithub();
  const featuredNames = new Set([...FEATURED.map((f) => f.repo), IN_PROGRESS.repo]);
  const others = data?.repos.filter((r) => !featuredNames.has(r.name)) ?? [];

  return (
    <section id="projects" className="border-t border-line py-24">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle idx="04" tag="BUILDS" title="PROJECTS // LIVE" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((f, i) => (
            <Card key={f.repo} f={f} idx={i} loading={loading} repo={data?.repos.find((r) => r.name === f.repo)} />
          ))}
          <StaticCard
            idx={1}
            name={IN_PROGRESS.name}
            status={IN_PROGRESS.status}
            statusClass="text-violet"
            title={IN_PROGRESS.title}
            blurb={IN_PROGRESS.summary}
            stack={IN_PROGRESS.stack}
            facts={IN_PROGRESS.facts}
            href={`${PROFILE.github}/${IN_PROGRESS.repo}`}
            note="Public repository · work in progress"
          />
          <StaticCard
            idx={2}
            name={FLAGSHIP.name}
            status={FLAGSHIP.status}
            statusClass="text-lime"
            title={FLAGSHIP.type}
            blurb={FLAGSHIP.summary}
            stack={FLAGSHIP.stack}
            facts={FLAGSHIP.facts}
            note={`${FLAGSHIP.org} · no public repository`}
          />
        </div>

        <Feed others={others} />
      </Reveal>
    </section>
  );
}
