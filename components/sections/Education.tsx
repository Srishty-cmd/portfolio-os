import Reveal, { SectionTitle } from "../Reveal";
import { EDUCATION, LANGUAGES } from "@/lib/config";

export default function Education() {
  return (
    <section id="education" className="border-t border-line py-24">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle idx="06" tag="ACADEMICS" title="EDUCATION" />
        <div className="grid gap-5 md:grid-cols-3">
          {EDUCATION.map((e, i) => (
            <div key={e.school} data-r className="panel panel-hover flex flex-col justify-between p-5">
              <div>
                <div className="mb-3 font-mono text-xs text-lime">
                  {String(i + 1).padStart(2, "0")} {"// "}
                  {i === 0 ? "DEGREE" : i === 1 ? "SENIOR_SECONDARY" : "SECONDARY"}
                </div>
                <h3 className="font-pixel text-2xl uppercase leading-tight tracking-wide text-ice">{e.school}</h3>
                <p className="mt-2 text-sm text-dim">{e.degree}</p>
              </div>
              <div className="mt-4 border-t border-line pt-3 font-mono text-xs text-violet">{e.period}</div>
            </div>
          ))}
        </div>
        <div data-r className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="text-dim">{"// "}LANGUAGES</span>
          {LANGUAGES.map((l) => (
            <span key={l.name} className="border border-line bg-panel/60 px-3 py-1.5 text-ice">
              {l.name} <span className="text-dim">· {l.level}</span>
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
