import Reveal, { SectionTitle } from "../Reveal";
import { PROFILE } from "@/lib/config";

const FACTS = [
  ["NAME", PROFILE.name],
  ["ROLE", PROFILE.role],
  ["EDUCATION", `BCA — class of '27`],
  ["BASE", PROFILE.location],
  ["MISSION", PROFILE.tagline],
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
              <p className="font-sans text-base leading-relaxed text-dim">
                I&apos;m Srishty, a BCA student (batch of 2027) who loves turning ideas into working software. I
                build full-stack applications with the MERN stack and enjoy polishing the details that make an
                interface feel alive — motion, sound, and small touches of personality.
              </p>
              <p className="font-sans text-base leading-relaxed text-dim">
                Alongside web development I practice C / C++ and data structures to keep my fundamentals sharp,
                and I ship my work publicly on GitHub.
              </p>
              <p>
                <span className="text-lime">$</span> <span className="cursor">status --now</span>
              </p>
              <p className="text-lime">▸ learning, building, shipping.</p>
            </div>
          </div>

          <div data-r className="panel p-6 lg:col-span-5">
            <div className="mb-4 font-mono text-xs text-lime">[ PROFILE_MANIFEST ]</div>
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
