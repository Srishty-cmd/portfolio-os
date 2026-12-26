import HoverSound from "../HoverSound";
import Reveal, { SectionTitle } from "../Reveal";
import { ACHIEVEMENTS, EDUCATION, INTERESTS, LANGUAGES } from "@/lib/config";

export default function Education() {
  return (
    <section id="education" className="border-t border-line py-24">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle idx="06" tag="ACADEMICS" title="EDUCATION & MORE" />
        <HoverSound>
          <div className="grid gap-5 md:grid-cols-3">
            {EDUCATION.map((e, i) => (
              <div
                key={e.school}
                data-r
                data-sfx
                className="panel panel-hover flex flex-col justify-between p-5"
              >
                <div>
                  <div className="mb-3 font-mono text-xs text-lime">
                    {String(i + 1).padStart(2, "0")} {"// "}
                    {i === 0
                      ? "DEGREE"
                      : i === 1
                        ? "SENIOR_SECONDARY"
                        : "SECONDARY"}
                  </div>
                  <h3 className="font-pixel text-2xl uppercase leading-tight tracking-wide text-ice">
                    {e.school}
                  </h3>
                  <p className="mt-2 text-sm text-dim">{e.degree}</p>
                  {e.score && (
                    <p className="mt-3 font-mono text-xs text-lime">
                      ▸ {e.score}
                    </p>
                  )}
                </div>
                <div className="mt-4 border-t border-line pt-3 font-mono text-xs text-violet">
                  {e.period}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div data-r data-sfx className="panel p-5">
              <div className="mb-3 font-mono text-xs text-coral">
                [ ACHIEVEMENTS ]
              </div>
              <ul className="space-y-2 text-sm text-ice">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span className="text-lime">▸</span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div data-r data-sfx className="panel p-5">
              <div className="mb-3 font-mono text-xs text-violet">
                [ AREAS_OF_INTEREST ]
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {INTERESTS.map((i) => (
                  <span
                    key={i}
                    data-sfx
                    className="border border-line bg-void/60 px-3 py-1.5 text-ice"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div
            data-r
            className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs"
          >
            <span className="text-dim">{"// "}LANGUAGES</span>
            {LANGUAGES.map((l) => (
              <span
                key={l.name}
                data-sfx
                className="border border-line bg-panel/60 px-3 py-1.5 text-ice"
              >
                {l.name} <span className="text-dim">· {l.level}</span>
              </span>
            ))}
          </div>
        </HoverSound>
      </Reveal>
    </section>
  );
}
