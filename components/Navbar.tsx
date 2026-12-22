"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV, PROFILE } from "@/lib/config";
import { getMuted, initAudio, setMuted, sfx, subscribeMuted } from "@/lib/sound";
import { useGithub } from "./GithubProvider";
import { getPlain, setPlain, subscribePlain } from "@/lib/prefs";

export default function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState("--:--:--");
  const muted = useSyncExternalStore(subscribeMuted, getMuted, () => false);
  const { data } = useGithub();
  const plain = useSyncExternalStore(subscribePlain, getPlain, () => false);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    initAudio();
    sfx.beep();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* status strip */}
      <div className="flex items-center justify-between border-b border-line bg-void/90 px-4 py-1 font-mono text-[10px] text-dim">
        <span className="flex items-center gap-2 text-lime">
          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-lime" />
          [SYS: NOMINAL]
          <span className="hidden text-dim sm:inline">
            {"// "}GITHUB_LINK: {data?.ok ? "ONLINE" : "SYNCING…"}
          </span>
        </span>
        <span className="flex gap-4">
          <span className="hidden sm:inline">[REPOS: {data?.user?.repos ?? "--"}]</span>
          <span className="text-violet">CLK {clock}</span>
        </span>
      </div>

      <div className="border-b border-line bg-void/75 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <button onClick={() => go("home")} className="group flex items-center gap-2 font-mono" aria-label="SRISHTY.OS home">
            <span className="flex h-8 w-8 items-center justify-center border border-lime text-lime transition group-hover:bg-lime group-hover:text-void">
              &gt;_
            </span>
            <span className="text-sm font-bold tracking-widest">
              {PROFILE.name}
              <span className="text-lime">.OS</span>
            </span>
          </button>

          <nav className="hidden items-center xl:flex" aria-label="Primary">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                onMouseEnter={() => sfx.blip()}
                className={`relative px-2.5 py-2 font-mono text-[11px] tracking-wider transition-colors ${
                  active === n.id ? "text-lime" : "text-dim hover:text-ice"
                }`}
              >
                <span className="mr-1 text-[10px] opacity-60">{active === n.id ? ">" : "//"}</span>
                {n.label}
                {active === n.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-2 -bottom-px h-px bg-lime shadow-[0_0_8px_#b6ff3b]"
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                initAudio();
                setMuted(!muted);
                if (muted) sfx.beep();
              }}
              aria-label={muted ? "SND:OFF — click to unmute sound" : "SND:ON — click to mute sound"}
              className="h-8 border border-line px-2 font-mono text-[11px] text-dim transition hover:border-lime hover:text-lime"
            >
              {muted ? "SND:OFF" : "SND:ON"}
            </button>
            <button
              onClick={() => {
                initAudio();
                sfx.beep();
                setPlain(!plain);
              }}
              aria-pressed={plain}
              aria-label="PLAIN — toggle plain view (no 3D, no motion effects)"
              title="Plain view: no 3D, no motion effects"
              className={`hidden h-8 border px-2 font-mono text-[11px] transition sm:block ${plain ? "border-lime bg-lime/10 text-lime" : "border-line text-dim hover:border-lime hover:text-lime"}`}
            >
              PLAIN
            </button>
            <button
              onClick={() => window.dispatchEvent(new Event("toggle-terminal"))}
              aria-label=">_ open terminal (press backtick)"
              title="Terminal  ( ` )"
              className="h-8 border border-line px-2 font-mono text-[11px] text-dim transition hover:border-violet hover:text-violet"
            >
              &gt;_
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sfx.blip()}
              className="hidden h-8 items-center border border-lime bg-lime/10 px-3 font-mono text-xs font-bold text-lime transition hover:bg-lime hover:text-void sm:inline-flex"
            >
              [GITHUB ↗]
            </a>
            <button
              className="h-8 w-8 border border-line font-mono text-lime xl:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? "✕" : "≡"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-line xl:hidden"
            >
              <div className="flex flex-col p-3">
                {NAV.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => go(n.id)}
                    className={`py-3 text-left font-mono text-sm ${active === n.id ? "text-lime" : "text-dim"}`}
                  >
                    {"// "}{n.label}
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
