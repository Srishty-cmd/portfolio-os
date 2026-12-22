import { PROFILE } from "@/lib/config";
import VisitorCounter from "../VisitorCounter";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-void/70 py-8 font-mono text-xs text-dim">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
        <span>
          © 2026 {PROFILE.name} — built with Next.js · Three.js · GSAP · Motion
        </span>
        <VisitorCounter />
        <span className="flex items-center gap-2 text-lime">
          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-lime" />
          [NODE_STATUS: ONLINE]
        </span>
      </div>
    </footer>
  );
}
