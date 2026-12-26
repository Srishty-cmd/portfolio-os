"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EXPERIENCE, FEATURED, FLAGSHIP, IN_PROGRESS, LEADERSHIP, NAV, PROFILE, SKILLS } from "@/lib/config";
import { getMuted, initAudio, setMuted, sfx } from "@/lib/sound";

type Line = { kind: "in" | "out" | "err"; text: string };

const HELP = [
  "available commands:",
  "  help               show this list",
  "  whoami             short intro",
  "  goto <section>     jump to a section",
  "  ls                 list section names",
  "  experience         work history",
  "  skills             tech stack",
  "  projects           featured builds",
  "  community          leadership roles",
  "  email              show contact email",
  "  github | linkedin  open profile in a new tab",
  "  sound on|off       toggle sound",
  "  clear              wipe the screen",
  "  exit               close terminal  (or press Esc)",
];

function exec(raw: string): { out: string[]; clear?: boolean; close?: boolean; error?: boolean } {
  const [cmd, ...rest] = raw.trim().toLowerCase().split(/\s+/);
  const arg = rest.join(" ");
  switch (cmd) {
    case "":
      return { out: [] };
    case "help":
    case "?":
      return { out: HELP };
    case "whoami":
      return { out: [`${PROFILE.name} — ${PROFILE.role}`, `${PROFILE.edu} · ${PROFILE.location}`, PROFILE.summary] };
    case "experience":
      return { out: EXPERIENCE.map((r) => `▸ ${r.title} @ ${r.org}  (${r.start} → ${r.end})`) };
    case "community":
      return { out: LEADERSHIP.map((r) => `▸ ${r.title} — ${r.org}  (${r.start} → ${r.end})`) };
    case "skills":
      return { out: SKILLS.map((g) => `${g.group.padEnd(14)} ${g.items.join(", ")}`) };
    case "projects":
      return {
        out: [
          `▸ ${FLAGSHIP.name.padEnd(14)} work project · heading to production`,
          ...FEATURED.map((f) => `▸ ${f.title.padEnd(14)} ${f.stack.join(" · ")}`),
          `▸ ${IN_PROGRESS.name.padEnd(14)} ${IN_PROGRESS.stack.slice(0, 4).join(" · ")} (in progress)`,
          "more repos: see the GitHub wall under Projects",
        ],
      };
    case "email":
      return { out: [PROFILE.email || "email not configured"] };
    case "github":
      window.open(PROFILE.github, "_blank", "noopener,noreferrer");
      return { out: ["opening github…"] };
    case "linkedin":
      window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
      return { out: ["opening linkedin…"] };
    case "sound":
      if (arg === "on" || arg === "off") {
        setMuted(arg === "off");
        return { out: [`sound ${arg}`] };
      }
      return { out: [`sound is ${getMuted() ? "off" : "on"} — use: sound on|off`] };
    case "goto": {
      const hit = NAV.find((n) => n.id === arg);
      if (!hit) return { out: [`unknown section "${arg}". try: ${NAV.map((n) => n.id).join(" · ")}`], error: true };
      document.getElementById(hit.id)?.scrollIntoView({ behavior: "smooth" });
      return { out: [`navigating → ${hit.id}`], close: true };
    }
    case "clear":
      return { out: [], clear: true };
    case "exit":
    case "quit":
      return { out: [], close: true };
    case "sudo":
      return { out: ["nice try. permission denied (but I like your style)."], error: true };
    case "ls":
      return { out: NAV.map((n) => n.id + "/") };
    default:
      return { out: [`command not found: ${cmd}. type "help"`], error: true };
  }
}

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([{ kind: "out", text: 'SRISHTY.OS terminal — type "help"' }]);
  const [value, setValue] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);
  const hIdx = useRef(0);

  useEffect(() => {
    const toggle = () => {
      initAudio();
      sfx.beep();
      setOpen((v) => !v);
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA");
      if (e.key === "Escape") setOpen(false);
      else if (e.key === "`" && !typing) {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("toggle-terminal", toggle);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("toggle-terminal", toggle);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [lines, open]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const raw = value;
    setValue("");
    if (raw.trim()) {
      history.current.push(raw);
      hIdx.current = history.current.length;
    }
    const res = exec(raw);
    sfx.tick();
    if (res.error) sfx.error();
    setLines((prev) => [
      ...(res.clear ? [] : prev),
      ...(res.clear ? [] : [{ kind: "in" as const, text: raw }]),
      ...res.out.map((text) => ({ kind: (res.error ? "err" : "out") as Line["kind"], text })),
    ]);
    if (res.close) setTimeout(() => setOpen(false), 350);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" && history.current.length) {
      e.preventDefault();
      hIdx.current = Math.max(0, hIdx.current - 1);
      setValue(history.current[hIdx.current] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIdx.current = Math.min(history.current.length, hIdx.current + 1);
      setValue(history.current[hIdx.current] ?? "");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-label="Terminal"
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl border border-lime/50 bg-void/95 shadow-[0_0_40px_rgba(182,255,59,0.18)] backdrop-blur"
        >
          <div className="flex items-center justify-between border-b border-line px-3 py-1.5 font-mono text-[11px] text-dim">
            <span>srishty@os:~$ — press Esc to close</span>
            <button onClick={() => setOpen(false)} aria-label="Close terminal" className="text-dim hover:text-lime">
              ✕
            </button>
          </div>
          <div ref={log} className="max-h-72 overflow-y-auto px-3 py-2 font-mono text-xs leading-6 sm:text-[13px]" onClick={() => input.current?.focus()}>
            {lines.map((l, i) => (
              <div
                key={i}
                className={`whitespace-pre-wrap break-words ${l.kind === "in" ? "text-ice" : l.kind === "err" ? "text-coral" : "text-dim"}`}
              >
                {l.kind === "in" ? <span className="text-lime">$ </span> : null}
                {l.text}
              </div>
            ))}
          </div>
          <form onSubmit={submit} className="flex items-center gap-2 border-t border-line px-3 py-2 font-mono text-sm">
            <span className="text-lime">$</span>
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Terminal command"
              autoComplete="off"
              spellCheck={false}
              className="flex-1 bg-transparent text-ice outline-none placeholder:text-dim/50"
              placeholder='try "help"'
            />
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
