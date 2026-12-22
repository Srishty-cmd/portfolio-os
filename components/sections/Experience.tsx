import Reveal, { SectionTitle } from "../Reveal";
import HoverSound from "../HoverSound";
import Timeline from "../Timeline";
import { EXPERIENCE } from "@/lib/config";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24">
      <Reveal className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionTitle idx="02" tag="SYSTEM_LOG" title="EXPERIENCE" />
        <HoverSound>
          <Timeline roles={EXPERIENCE} accent="lime" />
        </HoverSound>
      </Reveal>
    </section>
  );
}
