import Image from "next/image";
import Reveal, { SectionTitle } from "../Reveal";
import { PROFILE } from "@/lib/config";

const FACTS = [
  ["NAME", "Srishty"],
  ["ROLE", "Full Stack Engineer"],
  ["EDUCATION", "BCA — Netaji Subhas University, '27"],
  ["BASE", PROFILE.location],
  ["LANGUAGES", "English · Hindi"],
];

export default function About() {
  return (
    <section id="about" className="relative border-t border-line py-24">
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
              <p>
                <span className="text-lime">$</span> cat about.txt
              </p>
              <p className="font-sans text-base leading-relaxed text-dim">{PROFILE.summary}</p>
              <p className="font-sans text-base leading-relaxed text-dim">
                Currently a Full Stack Engineer at Techcoder Software, with past experience as a Web Development
                Intern. Outside of code I&apos;ve led CBNCC as President, served as a Google Student Ambassador,
                and organized workshops, hackathons and literacy drives on campus.
              </p>
              <p>
                <span className="text-lime">$</span> <span className="cursor">status --now</span>
              </p>
              <p className="text-lime">▸ building, leading, shipping.</p>
            </div>
          </div>

          <div data-r className="panel p-6 lg:col-span-5">
            <div className="mb-4 font-mono text-xs text-lime">[ PROFILE_MANIFEST ]</div>
            {PROFILE.photo && (
              <div className="relative mb-4 aspect-[4/5] w-44 overflow-hidden border border-lime/50 shadow-[0_0_20px_rgba(182,255,59,0.2)]">
                <Image src={PROFILE.photo} alt="Srishty, full stack developer" fill sizes="176px" className="object-cover" />
                <span className="absolute bottom-0 left-0 bg-void/80 px-2 py-0.5 font-mono text-[10px] text-lime">ID: SRISHTY.OS</span>
              </div>
            )}
            <dl className="divide-y divide-line font-mono text-sm">
              {FACTS.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 py-3">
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
