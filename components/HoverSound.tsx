"use client";

import { useRef, type ReactNode } from "react";
import { sfx } from "@/lib/sound";

/**
 * Plays the hover blip once each time the mouse enters an element marked `data-sfx`.
 * One delegated listener instead of a handler on every card; `display: contents` keeps layout untouched.
 */
export default function HoverSound({ children }: { children: ReactNode }) {
  const last = useRef<Element | null>(null);
  return (
    <div
      className="contents"
      onPointerOver={(e) => {
        if (e.pointerType !== "mouse") return;
        const el = (e.target as Element).closest("[data-sfx]");
        if (el && el !== last.current) {
          last.current = el;
          sfx.blip();
        }
      }}
      onPointerLeave={() => {
        last.current = null;
      }}
      onPointerOut={(e) => {
        const to = e.relatedTarget as Element | null;
        if (last.current && !(to && last.current.contains(to)))
          last.current = null;
      }}
    >
      {children}
    </div>
  );
}
