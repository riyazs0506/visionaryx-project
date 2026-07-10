"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MISSIONS } from "@/lib/missions";

const GLYPHS = "▓▒░/\\|<>+*·";

const SECTION_LINES: Record<string, string> = {
  top: "Systems nominal. 7 missions on record. Move your cursor through the constellation.",
  featured: "Flagship telemetry loaded. Scroll to flip through the dossiers.",
  missions: "Full mission index in view. Select any card to open its file. Tip: Ctrl+K searches everything.",
  workflow: "Flight plan engaged — the same six-step rig runs every mission.",
  cta: "Landing zone reached. Your project could be the next entry in this log.",
};

/**
 * VX-1 — a mission-control assistant that watches where you are on the page
 * and narrates over a decrypting typewriter. Reacts to opened mission files.
 */
export default function AssistantHUD() {
  const [dismissed, setDismissed] = useState(false);
  const [display, setDisplay] = useState("");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastMsg = useRef("");

  // Decrypt-type a message: unrevealed characters flicker as glyphs, then settle
  const type = (msg: string) => {
    if (msg === lastMsg.current) return;
    lastMsg.current = msg;
    if (timer.current) clearInterval(timer.current);
    let reveal = 0;
    timer.current = setInterval(() => {
      reveal += 1 + Math.floor(msg.length / 55);
      if (reveal >= msg.length) {
        setDisplay(msg);
        if (timer.current) clearInterval(timer.current);
        return;
      }
      const settled = msg.slice(0, reveal);
      const scrambleLen = Math.min(8, msg.length - reveal);
      let scramble = "";
      for (let i = 0; i < scrambleLen; i++) {
        scramble += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setDisplay(settled + scramble);
    }, 28);
  };

  useEffect(() => {
    if (dismissed) return;

    type(SECTION_LINES.top);

    // Watch which section is on screen
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const line = SECTION_LINES[entry.target.id];
            if (line) type(line);
          }
        }
      },
      { threshold: 0.35 }
    );
    Object.keys(SECTION_LINES).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // React to mission files opening
    const onMission = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const m = MISSIONS.find((x) => x.id === id);
      if (m) type(`Accessing ${id}… clearance granted. ${m.pun}`);
    };
    window.addEventListener("vx:open-mission", onMission);

    return () => {
      observer.disconnect();
      window.removeEventListener("vx:open-mission", onMission);
      if (timer.current) clearInterval(timer.current);
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-5 left-5 z-[120] hidden w-80 rounded-xl border border-ivory/15 bg-carbon/95 p-4 md:block"
        aria-live="polite"
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-ivory">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ivory/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ivory" />
            </span>
            VX-1 · Mission Control
          </span>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Dismiss assistant"
            className="text-xs text-grey transition-colors hover:text-ivory"
          >
            ✕
          </button>
        </div>
        <p className="mt-3 min-h-[3.6em] text-xs leading-relaxed tracking-wide text-grey">
          {display}
          <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-ivory/70 align-middle" />
        </p>
      </motion.aside>
    </AnimatePresence>
  );
}
