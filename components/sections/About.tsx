"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal, { SectionTitle } from "../Reveal";
import { PROFILE } from "@/lib/config";
import { sfx } from "@/lib/sound";

const FACTS = [
  ["NAME", "Srishty"],
  ["ROLE", "Full Stack Engineer"],
  ["EDUCATION", "BCA — Netaji Subhas University, '27"],
  ["BASE", PROFILE.location],
  ["LANGUAGES", "English · Hindi"],
];

const CMD1 = "cat about.txt";
const CMD2 = "status --now";

/** Visibility step for the terminal "output" blocks. */
const show = (on: boolean) =>
  `transition-all duration-500 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`;

export default function About() {
  const root = useRef<HTMLElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [c1, setC1] = useState(0); // typed chars of command 1
  const [c2, setC2] = useState(0);
  const [stage, setStage] = useState(0); // 2 = paragraph 1, 3 = paragraph 2, 5 = closing line
  const [rows, setRows] = useState(0); // manifest rows revealed
  const [photo, setPhoto] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const at = (ms: number, fn: () => void) =>
      timers.current.push(setTimeout(fn, ms));

    const play = () => {
      const instant =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.classList.contains("plain");
      if (instant) {
        setC1(CMD1.length);
        setC2(CMD2.length);
        setStage(5);
        setRows(FACTS.length);
        setPhoto(true);
        return;
      }
      at(150, () => {
        setPhoto(true);
        sfx.scan();
      });
      for (let i = 1; i <= CMD1.length; i++)
        at(300 + i * 45, () => {
          setC1(i);
          sfx.tick();
        });
      at(1000, () => {
        setStage(2);
        sfx.ok();
      });
      at(1450, () => {
        setStage(3);
        sfx.ok();
      });
      for (let i = 1; i <= CMD2.length; i++)
        at(1900 + i * 50, () => {
          setC2(i);
          sfx.tick();
        });
      at(2650, () => {
        setStage(5);
        sfx.beep();
      });
      FACTS.forEach((_, i) =>
        at(700 + i * 150, () => {
          setRows(i + 1);
          sfx.blip();
        }),
      );
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const pending = timers.current;
    return () => {
      io.disconnect();
      pending.forEach(clearTimeout);
    };
  }, []);

  return (
    <section
      ref={root}
      id="about"
      className="relative border-t border-line py-24"
    >
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle idx="01" tag="IDENTITY" title="WHO AM I?" />
        <div className="grid gap-6 lg:grid-cols-12">
          <div data-r className="panel p-6 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 border-b border-line pb-3 font-mono text-xs text-dim">
              <span className="h-2.5 w-2.5 rounded-full bg-coral" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffcf4d]" />
              <span className="h-2.5 w-2.5 rounded-full bg-lime" />
              <span className="ml-2">srishty@os:~$ whoami</span>
            </div>
            <div className="space-y-4 font-mono text-sm leading-7 text-ice/90">
              <p aria-label={`$ ${CMD1}`}>
                <span className="text-lime">$</span> {CMD1.slice(0, c1)}
                {c1 > 0 && c1 < CMD1.length && <span className="cursor" />}
              </p>
              <p
                className={`font-sans text-base leading-relaxed text-dim ${show(stage >= 2)}`}
              >
                {PROFILE.summary}
              </p>
              <p
                className={`font-sans text-base leading-relaxed text-dim ${show(stage >= 3)}`}
              >
                Currently a Full Stack Engineer at Techcoder Software, with past
                experience as a Web Development Intern. Outside of code
                I&apos;ve led CBNCC as President, served as a Google Student
                Ambassador, and organized workshops, hackathons and literacy
                drives on campus.
              </p>
              <p
                aria-label={`$ ${CMD2}`}
                className={`transition-opacity duration-300 ${stage >= 3 ? "opacity-100" : "opacity-0"}`}
              >
                <span className="text-lime">$</span>{" "}
                <span className={c2 >= CMD2.length ? "cursor" : ""}>
                  {CMD2.slice(0, c2)}
                </span>
              </p>
              <p className={`text-lime ${show(stage >= 5)}`}>
                ▸ building, leading, shipping.
              </p>
            </div>
          </div>

          <div data-r className="panel p-6 lg:col-span-5">
            <div className="mb-4 font-mono text-xs text-lime">
              [ PROFILE_MANIFEST ]
            </div>
            {PROFILE.photo && (
              <div
                className={`group relative mb-4 aspect-[4/5] w-44 overflow-hidden border border-lime/50 transition-shadow duration-500 hover:shadow-[0_0_32px_rgba(182,255,59,0.45)] ${
                  photo
                    ? "shadow-[0_0_20px_rgba(182,255,59,0.2)]"
                    : "shadow-none"
                }`}
                onMouseEnter={() => sfx.blip()}
              >
                <Image
                  src={PROFILE.photo}
                  alt="Srishty, full stack developer"
                  fill
                  sizes="176px"
                  className={`object-cover transition-all duration-[1200ms] ease-out group-hover:scale-105 ${
                    photo
                      ? "opacity-100 blur-0 grayscale-0"
                      : "opacity-0 blur-sm grayscale"
                  }`}
                />
                {photo && <span className="scan-line" aria-hidden />}
                <span
                  className={`absolute bottom-0 left-0 bg-void/80 px-2 py-0.5 font-mono text-[10px] text-lime transition-opacity delay-700 duration-500 ${
                    photo ? "opacity-100" : "opacity-0"
                  }`}
                >
                  ID: SRISHTY.OS
                </span>
              </div>
            )}
            <dl className="divide-y divide-line font-mono text-sm">
              {FACTS.map(([k, v], i) => (
                <div
                  key={k}
                  onMouseEnter={() => sfx.blip()}
                  className={`flex items-center justify-between gap-4 py-3 transition-all duration-500 ease-out hover:bg-lime/5 hover:pl-2 ${
                    rows > i
                      ? "translate-x-0 opacity-100"
                      : "translate-x-4 opacity-0"
                  }`}
                >
                  <dt className="text-dim">{k}</dt>
                  <dd className="text-right text-ice">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
