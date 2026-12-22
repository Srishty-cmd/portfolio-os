"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { initAudio, loadMuted, playWelcome, sfx } from "@/lib/sound";
import { PROFILE } from "@/lib/config";
import { getPlain, loadPlain } from "@/lib/prefs";

const LINES: { text: string; ok?: boolean }[] = [
  { text: "SRISHTY.OS v1.0 // cold start" },
  { text: "mounting modules [react · node · mongo · next · three]", ok: true },
  { text: "calibrating servos", ok: true },
  { text: `linking github://${PROFILE.handle}`, ok: true },
  { text: "loading neural personality core", ok: true },
  { text: "ACCESS GRANTED — welcome to Srishty's portfolio." },
];

export default function BootSequence({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const term = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"idle" | "booting" | "done">("idle");
  const tl = useRef<gsap.core.Timeline | null>(null);

  // every load/refresh replays the boot; only the plain (no-motion) view skips it
  useEffect(() => {
    loadMuted();
    loadPlain();
    if (getPlain()) {
      document.body.style.overflow = "";
      // eslint-disable-next-line react-hooks/set-state-in-effect -- plain flag only exists client-side
      setPhase("done");
      onDone();
    } else {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [onDone]);

  const finish = useCallback(() => {
    const { gsap } = getGsap();
    tl.current?.kill();
    gsap.to(root.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.8,
      ease: "power4.inOut",
      onComplete: () => {
        document.body.style.overflow = "";
        setPhase("done");
        onDone();
      },
    });
  }, [onDone]);

  const start = useCallback(() => {
    initAudio();
    setPhase("booting");
    sfx.boot();
    const { gsap } = getGsap();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const q = gsap.utils.selector(root);
    const t = gsap.timeline({ defaults: { ease: "none" } });
    tl.current = t;

    // robot eyes power on, then idle blink
    t.to(
      q("[data-eye]"),
      {
        scaleY: 1,
        opacity: 1,
        duration: 0.25,
        ease: "power2.out",
        transformOrigin: "50% 50%",
      },
      0.4,
    );
    t.to(q("[data-bulb]"), { opacity: 1, duration: 0.2 }, 0.2);
    gsap.to(q("[data-bulb]"), {
      scale: 1.5,
      transformOrigin: "50% 50%",
      duration: 0.5,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
    gsap.to(q("[data-eye]"), {
      scaleY: 0.08,
      duration: 0.07,
      yoyo: true,
      repeat: -1,
      repeatDelay: 1.6,
      delay: 1.2,
    });

    // progress
    const prog = { v: 0 };
    t.to(
      prog,
      {
        v: 100,
        duration: reduced ? 1 : 4.2,
        onUpdate: () => {
          if (bar.current) bar.current.style.width = `${prog.v}%`;
          if (pct.current) pct.current.textContent = `${Math.round(prog.v)}%`;
        },
      },
      0.4,
    );

    // typed terminal lines (imperative DOM = no React re-renders per char)
    let at = 0.6;
    LINES.forEach((ln, i) => {
      const row = document.createElement("div");
      row.className = "font-mono text-[13px] sm:text-sm leading-7 text-ice/90";
      const last = i === LINES.length - 1;
      const tag = document.createElement("span");
      tag.className = last ? "text-lime font-bold" : "text-dim";
      tag.textContent = "> ";
      const txt = document.createElement("span");
      if (last) txt.className = "text-lime font-bold glow-lime";
      const status = document.createElement("span");
      status.className = "text-lime ml-2";
      row.append(tag, txt, status);

      const dur = reduced ? 0.05 : Math.min(0.9, ln.text.length * 0.018);
      const o = { n: 0 };
      t.call(() => term.current?.appendChild(row), undefined, at);
      t.to(
        o,
        {
          n: ln.text.length,
          duration: dur,
          onUpdate: () => {
            const n = Math.floor(o.n);
            if (txt.textContent!.length !== n) {
              txt.textContent = ln.text.slice(0, n);
              if (n % 2 === 0) sfx.tick();
            }
          },
        },
        at,
      );
      if (ln.ok)
        t.call(
          () => {
            status.textContent = "[ OK ]";
            sfx.ok();
          },
          undefined,
          at + dur + 0.05,
        );
      at += dur + 0.25;
    });

    // robot mouth equalizer while "talking"
    gsap.to(q("[data-mouth]"), {
      scaleY: () => 0.3 + Math.random() * 1.6,
      duration: 0.12,
      repeat: Math.ceil(at / 0.12),
      repeatRefresh: true,
      transformOrigin: "50% 50%",
      ease: "none",
    });

    t.call(
      () => {
        sfx.granted();
        playWelcome();
        gsap.to(q("[data-flash]"), {
          opacity: 0.25,
          duration: 0.1,
          yoyo: true,
          repeat: 3,
        });
      },
      undefined,
      at,
    );
    t.call(finish, undefined, at + 2.1);
  }, [finish]);

  if (phase === "done") return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void bg-grid px-4"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="scanlines pointer-events-none absolute inset-0 opacity-50" />
      <div
        data-flash
        className="pointer-events-none absolute inset-0 bg-lime opacity-0"
      />

      <div className="relative flex w-full max-w-xl flex-col items-center gap-6">
        {/* robot face */}
        <svg
          viewBox="0 0 200 190"
          className="h-44 w-44 sm:h-52 sm:w-52"
          aria-hidden
        >
          <circle data-bulb cx="100" cy="14" r="6" fill="#ff4d6d" opacity="0" />
          <rect x="98" y="18" width="4" height="22" fill="#7c8ba3" />
          <rect
            x="30"
            y="40"
            width="140"
            height="120"
            rx="18"
            fill="#0e1522"
            stroke="#b6ff3b"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
          <rect
            x="44"
            y="58"
            width="112"
            height="52"
            rx="10"
            fill="#04060a"
            stroke="#8b5cff"
            strokeOpacity="0.5"
          />
          <rect
            data-eye
            x="62"
            y="72"
            width="26"
            height="24"
            fill="#b6ff3b"
            opacity="0"
            style={{ transform: "scaleY(0.05)", transformOrigin: "75px 84px" }}
          />
          <rect
            data-eye
            x="112"
            y="72"
            width="26"
            height="24"
            fill="#b6ff3b"
            opacity="0"
            style={{ transform: "scaleY(0.05)", transformOrigin: "125px 84px" }}
          />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={i}
              data-mouth
              x={56 + i * 14}
              y="126"
              width="8"
              height="14"
              fill="#b6ff3b"
              opacity="0.9"
              style={{ transformOrigin: `${60 + i * 14}px 133px` }}
            />
          ))}
          <rect
            x="14"
            y="76"
            width="12"
            height="40"
            rx="4"
            fill="#8b5cff"
            opacity="0.7"
          />
          <rect
            x="174"
            y="76"
            width="12"
            height="40"
            rx="4"
            fill="#8b5cff"
            opacity="0.7"
          />
        </svg>

        {/* terminal */}
        <div className="panel w-full p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between border-b border-line pb-2 font-mono text-[11px] text-dim">
            <span>boot@srishty.os:~$</span>
            <span>{phase === "idle" ? "STANDBY" : "BOOTING"}</span>
          </div>
          <div ref={term} className="min-h-[11.5rem]">
            {phase === "idle" && (
              <p className="cursor font-mono text-sm text-dim">
                awaiting user input
              </p>
            )}
          </div>
          <div className="mt-3">
            <div className="mb-1 flex justify-between font-mono text-[11px] text-dim">
              <span>SYSTEM_LOAD</span>
              <span ref={pct}>0%</span>
            </div>
            <div className="h-2 w-full border border-line bg-void">
              <div
                ref={bar}
                className="h-full bg-lime shadow-[0_0_12px_#b6ff3b]"
                style={{ width: "0%" }}
              />
            </div>
          </div>
        </div>

        {phase === "idle" && (
          <>
            <button
              onClick={start}
              className="group border border-lime bg-lime/10 px-8 py-3 font-mono text-sm font-bold tracking-widest text-lime transition hover:bg-lime hover:text-void"
            >
              [ CLICK TO INITIALIZE ]
            </button>
            <p className="font-mono text-[11px] text-dim">
              🔊 sound on · you can mute anytime from the navbar
            </p>
          </>
        )}
      </div>
    </div>
  );
}
