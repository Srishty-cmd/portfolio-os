"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { PROFILE } from "@/lib/config";
import { initAudio, sfx } from "@/lib/sound";
import { getPlain, hasWebGL, subscribePlain } from "@/lib/prefs";
import StaticRobot from "../StaticRobot";
import { useGithub } from "../GithubProvider";
import { INTRO_LINES, getIntro, startIntro, stopIntro, subscribeIntro } from "@/lib/intro";

const RobotScene = dynamic(() => import("../three/RobotScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center font-mono text-xs text-dim">LOADING 3D CORE…</div>
  ),
});

const ROLES = ["FULL STACK ENGINEER", "MERN STACK DEVELOPER", "TECH CLUB PRESIDENT", "GOOGLE STUDENT AMBASSADOR"];

const reducedStore = {
  sub: (cb: () => void) => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
  },
  get: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
};

function useTyped(list: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, j = 0, del = false;
    let id: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = list[i];
      j += del ? -1 : 1;
      setText(word.slice(0, j));
      let wait = del ? 28 : 65;
      if (!del && j === word.length) { del = true; wait = 1400; }
      else if (del && j === 0) { del = false; i = (i + 1) % list.length; wait = 350; }
      id = setTimeout(step, wait);
    };
    id = setTimeout(step, 400);
    return () => clearTimeout(id);
  }, [list]);
  return text;
}

export default function Hero({ ready }: { ready: boolean }) {
  const role = useTyped(ROLES);
  const { data } = useGithub();
  const reduced = useSyncExternalStore(reducedStore.sub, reducedStore.get, () => false);
  const plain = useSyncExternalStore(subscribePlain, getPlain, () => false);
  const webgl = useSyncExternalStore(() => () => {}, hasWebGL, () => true);
  const intro = useSyncExternalStore(subscribeIntro, getIntro, getIntro);

  const stats = [
    { k: "PUBLIC_REPOS", v: data?.user?.repos ?? "--", c: "text-lime" },
    { k: "LANGUAGES", v: data?.ok ? new Set(data.repos.map((r) => r.language).filter(Boolean)).size : "--", c: "text-violet" },
    { k: "STACK", v: "MERN", c: "text-ice" },
    { k: "GRAD_YEAR", v: "2027", c: "text-coral" },
  ];

  return (
    <section id="home" className="relative flex min-h-[calc(100vh-3.5rem)] items-center overflow-hidden pb-16 pt-24">
      <div className="absolute inset-0 -z-10 bg-grid opacity-60" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,rgba(139,92,255,0.18),transparent_60%)]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-2">
        <div className={`transition-all duration-1000 ${ready ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
          <div className="mb-4 inline-flex items-center gap-2 border border-lime/40 bg-lime/10 px-3 py-1 font-mono text-[11px] text-lime">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
            [ONLINE // FULL STACK ENGINEER @ TECHCODER]
          </div>

          <p className="font-mono text-sm text-dim">&gt; hello, world. i am</p>
          <h1
            className="glitch glow-lime font-pixel text-7xl leading-none text-lime sm:text-8xl lg:text-9xl"
            data-text={PROFILE.name}
          >
            {PROFILE.name}
          </h1>
          <p className="cursor mt-4 h-8 font-mono text-base text-ice sm:text-lg">{role}</p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-dim sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs">
            <button
              onClick={() => {
                initAudio();
                sfx.beep();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              onMouseEnter={() => sfx.blip()}
              className="bg-lime px-6 py-3 font-bold tracking-widest text-void shadow-[0_0_24px_rgba(182,255,59,0.35)] transition hover:shadow-[0_0_36px_rgba(182,255,59,0.6)]"
            >
              &gt; VIEW PROJECTS
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sfx.blip()}
              onClick={() => sfx.beep()}
              className="border border-line px-6 py-3 tracking-widest text-ice transition hover:border-lime hover:text-lime"
            >
              [ GITHUB ↗ ]
            </a>
            {PROFILE.resume && (
              <a
                href={PROFILE.resume}
                download
                onMouseEnter={() => sfx.blip()}
                onClick={() => sfx.beep()}
                className="border border-coral/60 px-6 py-3 tracking-widest text-coral transition hover:bg-coral hover:text-void"
              >
                [ RÉSUMÉ ↓ ]
              </a>
            )}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sfx.blip()}
              onClick={() => sfx.beep()}
              className="border border-line px-6 py-3 tracking-widest text-ice transition hover:border-violet hover:text-violet"
            >
              [ LINKEDIN ↗ ]
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.k} className="border border-line bg-panel/70 p-3">
                <div className={`font-mono text-2xl font-bold ${s.c}`}>{s.v}</div>
                <div className="mt-0.5 font-mono text-[9px] tracking-wider text-dim">{s.k}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[420px] sm:h-[520px] lg:h-[640px]">
          <div className="absolute left-2 top-2 z-10 font-mono text-[10px] text-lime/70">{plain || !webgl ? "[STATIC_CORE]" : "[3D_CORE // CLICK THE ROBOT]"}</div>
          <div className="absolute bottom-2 right-2 z-10 font-mono text-[10px] text-violet">TRACKING: POINTER</div>
          <button
            type="button"
            onClick={() => {
              initAudio();
              if (intro.speaking) stopIntro();
              else startIntro();
            }}
            className="absolute right-2 top-2 z-10 border border-lime/50 bg-void/70 px-3 py-1.5 font-mono text-[11px] text-lime transition hover:bg-lime hover:text-void"
          >
            {intro.speaking ? "[ ■ STOP ]" : "[ ▶ HEAR INTRO ]"}
          </button>
          {intro.speaking && intro.line >= 0 && (
            <div role="status" aria-live="polite" className="absolute inset-x-3 bottom-8 z-10 border border-lime/40 bg-void/85 px-4 py-3 font-mono text-xs leading-relaxed text-ice shadow-[0_0_24px_rgba(182,255,59,0.15)] sm:inset-x-8 sm:text-sm">
              <span className="text-lime">&gt; </span>
              {INTRO_LINES[intro.line].text}
              <span className="cursor" />
            </div>
          )}
          {ready && (plain || !webgl ? <StaticRobot /> : <RobotScene reduced={reduced} />)}
        </div>
      </div>
    </section>
  );
}
