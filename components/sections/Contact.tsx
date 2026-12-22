"use client";

import { useState } from "react";
import Reveal, { SectionTitle } from "../Reveal";
import { PROFILE } from "@/lib/config";
import { initAudio, sfx } from "@/lib/sound";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border border-line bg-void/80 px-3 py-2.5 font-mono text-sm text-ice outline-none transition placeholder:text-dim/60 focus:border-lime focus:shadow-[0_0_0_1px_#b6ff3b]";

function RevealEmail({ email }: { email: string }) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  return (
    <div className="panel p-4 font-mono text-sm">
      <span className="mb-1 block text-[11px] text-coral">[EMAIL]</span>
      {shown ? (
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${email}`} onClick={() => sfx.beep()} className="text-ice underline-offset-4 hover:text-lime hover:underline">
            {email} ↗
          </a>
          <button
            onClick={async () => {
              await navigator.clipboard?.writeText(email);
              setCopied(true);
              sfx.ok();
              setTimeout(() => setCopied(false), 1500);
            }}
            className="border border-line px-2 py-0.5 text-[11px] text-dim transition hover:border-lime hover:text-lime"
          >
            {copied ? "COPIED ✓" : "COPY"}
          </button>
        </div>
      ) : (
        <button
          onClick={() => {
            initAudio();
            sfx.granted();
            setShown(true);
          }}
          onMouseEnter={() => sfx.blip()}
          className="border border-coral/60 bg-coral/10 px-3 py-1.5 text-xs font-bold tracking-widest text-coral transition hover:bg-coral hover:text-void"
        >
          [ REVEAL EMAIL ]
        </button>
      )}
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    initAudio();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries()) as Record<string, string>;
    setStatus("sending");
    sfx.beep();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("sent");
        sfx.granted();
        form.reset();
        return;
      }
      if (res.status === 501 && PROFILE.email) {
        // mail server not configured → open the visitor's mail client instead
        const subject = encodeURIComponent(`Portfolio message from ${payload.name}`);
        const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name} (${payload.email})`);
        window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
        setStatus("idle");
        setNote("Opening your mail app…");
        return;
      }
      throw new Error("failed");
    } catch {
      setStatus("error");
      sfx.error();
    }
  }

  return (
    <section id="contact" className="border-t border-line bg-panel/30 py-24">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle idx="07" tag="COMMS" title="OPEN A CHANNEL" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div data-r className="space-y-4 lg:col-span-5">
            <p className="text-base leading-relaxed text-dim">
              Hiring, collaborating, or just want to talk code? Send a transmission — I read everything.
            </p>
            {[
              { k: "GITHUB", v: `@${PROFILE.handle}`, href: PROFILE.github, c: "text-lime" },
              { k: "LINKEDIN", v: "srishty", href: PROFILE.linkedin, c: "text-violet" },
            ].map((l) => (
              <a
                key={l.k}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                onMouseEnter={() => sfx.blip()}
                onClick={() => sfx.beep()}
                className="panel panel-hover block p-4 font-mono text-sm"
              >
                <span className={`mb-1 block text-[11px] ${l.c}`}>[{l.k}]</span>
                <span className="text-ice">{l.v} ↗</span>
              </a>
            ))}
            {PROFILE.email && <RevealEmail email={PROFILE.email} />}
          </div>

          <form data-r onSubmit={submit} className="panel space-y-4 p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-xs text-lime">
              <span>[TERMINAL_INPUT: MESSAGE]</span>
              <span className="text-dim">SEC_CHANNEL_01</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block font-mono text-xs text-dim">
                &gt; NAME *
                <input name="name" required maxLength={100} className={`${field} mt-1`} placeholder="Your name" />
              </label>
              <label className="block font-mono text-xs text-dim">
                &gt; EMAIL *
                <input name="email" type="email" required className={`${field} mt-1`} placeholder="you@domain.com" />
              </label>
            </div>
            <label className="block font-mono text-xs text-dim">
              &gt; MESSAGE *
              <textarea name="message" required minLength={5} maxLength={4000} rows={5} className={`${field} mt-1 resize-none`} placeholder="Tell me what you're building…" />
            </label>
            {/* honeypot */}
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button
              disabled={status === "sending"}
              onMouseEnter={() => sfx.blip()}
              className="flex w-full items-center justify-center gap-2 bg-lime py-3 font-mono text-xs font-bold tracking-widest text-void transition hover:shadow-[0_0_28px_rgba(182,255,59,0.5)] disabled:opacity-60"
            >
              {status === "sending" ? "[ TRANSMITTING… ]" : "[ TRANSMIT MESSAGE ]"}
            </button>
            <p role="status" className="min-h-5 font-mono text-xs">
              {status === "sent" && <span className="text-lime">✓ TRANSMISSION RECEIVED. I&apos;ll reply soon.</span>}
              {status === "error" && <span className="text-coral">✕ TRANSMISSION FAILED. Try GitHub or LinkedIn above.</span>}
              {note && status === "idle" && <span className="text-dim">{note}</span>}
            </p>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
