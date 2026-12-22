import Reveal, { SectionTitle } from "../Reveal";
import HoverSound from "../HoverSound";
import Timeline from "../Timeline";
import { LEADERSHIP } from "@/lib/config";

export default function Leadership() {
  return (
    <section id="community" className="border-t border-line bg-panel/30 py-24">
      <Reveal className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionTitle
          idx="05"
          tag="COMMUNITY_OPS"
          title="LEADERSHIP & COMMUNITY"
        />
        <HoverSound>
          <Timeline roles={LEADERSHIP} accent="violet" />
        </HoverSound>
      </Reveal>
    </section>
  );
}
