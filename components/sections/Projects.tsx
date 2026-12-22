"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import Reveal, { SectionTitle } from "../Reveal";
import {
  FEATURED,
  FLAGSHIP,
  IN_PROGRESS,
  PROFILE,
  type CaseStudy,
} from "@/lib/config";
import { sfx } from "@/lib/sound";
import { timeAgo, useGithub, type GhRepo } from "../GithubProvider";

const ACCENTS = ["text-lime", "text-violet", "text-coral"] as const;

function CaseFile({
  title,
  cs,
  onClose,
}: {
  title: string;
  cs: CaseStudy;
  onClose: () => void;
}) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const block = (label: string, items: string[] | undefined, color: string) =>
    items && items.length > 0 ? (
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
    ) : null;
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
            <div className="font-mono text-xs text-lime">
              [ CASE_FILE // {title.toUpperCase()} ]
            </div>
            <p className="mt-2 text-base text-ice">{cs.tagline}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close case file"
            className="border border-line px-2 py-1 font-mono text-xs text-dim hover:border-lime hover:text-lime"
          >
            ✕ ESC
          </button>
        </div>
        <div className="space-y-6">
          {block("WHAT_IT_DOES", cs.features, "text-lime")}
          {block("HOW_IT_IS_BUILT", cs.architecture, "text-violet")}
          {block("WHAT_IS_NEXT", cs.next, "text-ice")}
          {block("MY_CONTRIBUTION", cs.contribution, "text-coral")}
        </div>
        <p className="mt-6 border-t border-line pt-3 font-mono text-[11px] text-dim">
          {cs.source ??
            "Source: repository code and résumé. Features listed are those present in the codebase."}
        </p>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

type CardData = {
  key: string;
  idx: number;
  name: string;
  status: string;
  statusClass: string;
  blurb: string;
  stack?: string[];
  line: string;
  image?: string;
  repo?: GhRepo;
  href?: string;
  caseStudy?: CaseStudy;
  note?: string;
};

function ProjectCard({
  c,
  className = "",
}: {
  c: CardData;
  className?: string;
}) {
  const [caseOpen, setCaseOpen] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), {
    stiffness: 200,
    damping: 18,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), {
    stiffness: 200,
    damping: 18,
  });
  const acc = ACCENTS[c.idx % ACCENTS.length];

  return (
    <div style={{ perspective: 900 }} data-r className={className}>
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
        className="group panel panel-hover flex h-full flex-col p-5"
      >
        <div className="relative -mx-5 -mt-5 mb-4 h-32 shrink-0 overflow-hidden border-b border-line">
          {c.image ? (
            <Image
              src={c.image}
              alt={`${c.name} project preview`}
              fill
              sizes="(min-width:1024px) 33vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div
              className="bg-grid relative flex h-full items-center justify-center bg-panel2"
              aria-hidden
            >
              <span
                className={`font-pixel text-8xl leading-none opacity-40 ${acc}`}
              >
                {String(c.idx + 1).padStart(2, "0")}
              </span>
            </div>
          )}
        </div>

        <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className={`flex items-center gap-1.5 ${c.statusClass}`}>
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-current" />{" "}
            {c.status}
          </span>
          {c.repo && (
            <span className="text-dim">pushed {timeAgo(c.repo.pushedAt)}</span>
          )}
        </div>

        <h3 className="font-pixel text-3xl uppercase tracking-wide text-ice">
          {c.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-dim">{c.blurb}</p>

        {c.stack && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {c.stack.map((t) => (
              <span
                key={t}
                className="border border-line px-2 py-0.5 font-mono text-[10px] text-lime"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <p className="mt-4 font-mono text-xs text-ice">
          <span className="text-violet">▸ </span>
          {c.line}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4 font-mono text-xs">
            {c.href && (
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfx.beep()}
                className="border border-lime bg-lime/10 px-3 py-1.5 font-bold text-lime transition hover:bg-lime hover:text-void active:scale-95"
              >
                [ CODE ↗ ]
              </a>
            )}
            {c.caseStudy && (
              <button
                onClick={() => {
                  sfx.beep();
                  setCaseOpen(true);
                }}
                className="border border-coral/70 px-3 py-1.5 text-coral transition hover:bg-coral hover:text-void active:scale-95"
              >
                [ CASE FILE ]
              </button>
            )}
            {c.repo?.homepage && (
              <a
                href={c.repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfx.beep()}
                className="border border-violet px-3 py-1.5 text-violet transition hover:bg-violet hover:text-void active:scale-95"
              >
                [ LIVE ↗ ]
              </a>
            )}
            {c.note && (
              <span className="py-1.5 text-[11px] text-dim">{c.note}</span>
            )}
          </div>
        </div>
      </motion.article>
      <AnimatePresence>
        {caseOpen && c.caseStudy && (
          <CaseFile
            title={c.name}
            cs={c.caseStudy}
            onClose={() => setCaseOpen(false)}
          />
        )}
      </AnimatePresence>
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
          polls every 60s · last sync{" "}
          {data
            ? new Date(data.fetchedAt).toLocaleTimeString("en-GB")
            : "--:--:--"}
        </span>
      </div>
      {loading && !data ? (
        <p className="cursor font-mono text-sm text-dim">
          connecting to github
        </p>
      ) : (
        <ul
          tabIndex={0}
          aria-label="Recent GitHub activity"
          className="feed-scroll max-h-72 divide-y divide-line overflow-y-auto pr-2 font-mono text-xs sm:text-sm"
        >
          {data?.feed.map((e, i) => (
            <li
              key={e.id}
              style={{ animationDelay: `${Math.min(i, 10) * 50}ms` }}
              className={`feed-row flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5 ${fresh.includes(e.id) ? "bg-lime/10" : ""}`}
            >
              <span className="w-14 text-violet">{e.kind}</span>
              <a
                href={`${PROFILE.github}/${e.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${e.repo} on GitHub`}
                onMouseEnter={() => sfx.blip()}
                onClick={() => sfx.beep()}
                className="text-lime underline-offset-4 transition hover:underline"
              >
                {e.repo}
              </a>
              <span className="min-w-0 flex-1 truncate text-dim">{e.text}</span>
              <span className="text-dim">{timeAgo(e.at)}</span>
            </li>
          ))}
          {!data?.feed.length && (
            <li className="py-3 text-dim">
              {data && !data.ok
                ? "GitHub is busy right now (rate limit) · retrying in 60s"
                : "no public activity found"}
            </li>
          )}
        </ul>
      )}
      <div className="mt-3 border-t border-line pt-3 font-mono text-xs">
        <a
          href={`${PROFILE.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => sfx.blip()}
          onClick={() => sfx.beep()}
          className="text-lime transition hover:underline"
        >
          [ VIEW ALL REPOSITORIES ↗ ]
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const { data } = useGithub();
  const find = (name: string) => data?.repos.find((r) => r.name === name);
  const mc = FEATURED[0];
  const cards: CardData[] = [
    {
      key: mc.repo,
      idx: 0,
      name: mc.title,
      status: "CODE AVAILABLE",
      statusClass: "text-lime",
      blurb: mc.blurb,
      stack: mc.stack,
      line: mc.line ?? "",
      image: mc.image,
      repo: find(mc.repo),
      href: find(mc.repo)?.url ?? `${PROFILE.github}/${mc.repo}`,
      caseStudy: mc.caseStudy,
    },
    {
      key: IN_PROGRESS.repo,
      idx: 1,
      name: IN_PROGRESS.name,
      status: IN_PROGRESS.status,
      statusClass: "text-violet",
      blurb: IN_PROGRESS.summary,
      stack: IN_PROGRESS.stack,
      line: IN_PROGRESS.line,
      image: "/projects/frameloop.jpg",
      repo: find(IN_PROGRESS.repo),
      href: `${PROFILE.github}/${IN_PROGRESS.repo}`,
      caseStudy: IN_PROGRESS.caseStudy,
    },
    {
      key: "iskoolmate",
      idx: 2,
      name: FLAGSHIP.name,
      status: FLAGSHIP.status,
      statusClass: "text-coral",
      blurb: FLAGSHIP.summary,
      line: FLAGSHIP.line,
      image: "/projects/iskoolmate.jpg",
      caseStudy: FLAGSHIP.caseStudy,
      note: "Company project · no public repository",
    },
  ];

  return (
    <section id="projects" className="border-t border-line py-24">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle idx="04" tag="BUILDS" title="PROJECTS // LIVE" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <ProjectCard
              key={c.key}
              c={c}
              className={c.idx === 2 ? "md:col-span-2 lg:col-span-1" : ""}
            />
          ))}
        </div>

        <Feed />
      </Reveal>
    </section>
  );
}
