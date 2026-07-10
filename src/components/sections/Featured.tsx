"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { MISSIONS } from "@/lib/missions";
import MissionVisual from "@/components/MissionVisual";
import { openMission } from "@/components/MissionDossier";

const FEATURED_IDS = ["MSN-01", "MSN-02", "MSN-04"];
const FEATURED = MISSIONS.filter((m) => FEATURED_IDS.includes(m.id));

/**
 * Flagship missions: the section pins and panels crossfade as you scroll,
 * like flipping through a mission dossier.
 */
export default function Featured() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const panels = gsap.utils.toArray<HTMLElement>(".vx-feat-panel");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${panels.length * 90}%`,
            pin: true,
            scrub: 0.6,
          },
        });

        panels.forEach((panel, i) => {
          if (i === 0) {
            gsap.set(panel, { opacity: 1, scale: 1, yPercent: 0 });
            return;
          }
          tl.to(
            panels[i - 1],
            { opacity: 0, scale: 0.9, yPercent: -6, duration: 1, ease: "power2.in" },
            (i - 1) * 1.2 + 0.4
          ).fromTo(
            panel,
            { opacity: 0, scale: 1.06, yPercent: 8 },
            { opacity: 1, scale: 1, yPercent: 0, duration: 1, ease: "power2.out" },
            (i - 1) * 1.2 + 0.9
          );
          tl.to(
            ".vx-feat-dot",
            { backgroundColor: "rgba(251,250,247,0.2)", duration: 0.2 },
            (i - 1) * 1.2 + 0.9
          ).to(
            `.vx-feat-dot[data-i="${i}"]`,
            { backgroundColor: "#fbfaf7", duration: 0.2 },
            (i - 1) * 1.2 + 0.9
          );
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray<HTMLElement>(".vx-feat-panel").forEach((panel) => {
          gsap.fromTo(
            panel,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: panel, start: "top 85%" },
            }
          );
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="featured" className="relative overflow-hidden">
      <div className="relative flex flex-col gap-10 px-5 py-24 md:h-svh md:justify-center md:px-8 md:py-0">
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-grey">
            Flagship flights
          </p>
          <h2 className="font-display text-4xl font-extrabold uppercase leading-[1.02] md:text-6xl">
            The missions clients
            <br />
            <span className="text-outline">brag about.</span>
          </h2>
        </div>

        {/* Panels */}
        <div className="relative mx-auto w-full max-w-7xl md:h-[52svh]">
          {FEATURED.map((m, i) => (
            <div
              key={m.id}
              className={`vx-feat-panel mb-10 grid grid-cols-1 gap-8 md:absolute md:inset-0 md:mb-0 md:grid-cols-2 md:items-center ${
                i > 0 ? "md:opacity-0" : ""
              }`}
            >
              <div>
                <span className="font-display text-5xl font-black text-ivory/10 md:text-7xl">
                  {m.id}
                </span>
                <h3 className="font-display mt-2 text-2xl font-extrabold uppercase text-ivory md:text-4xl">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-grey">
                  {m.pun}
                </p>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-grey md:text-base">
                  {m.copy}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                  {m.stats.map((s) => (
                    <div key={s.l}>
                      <div className="font-display text-2xl font-black text-ivory md:text-3xl">
                        {s.v}
                      </div>
                      <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-grey">
                        {s.l}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => openMission(m.id)}
                  data-cursor="Open file"
                  className="mt-7 rounded-full border border-ivory/30 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-ivory hover:text-carbon"
                >
                  Open mission file →
                </button>
              </div>
              <button
                onClick={() => openMission(m.id)}
                data-cursor="Open file"
                aria-label={`Open ${m.title} mission file`}
                className="h-64 cursor-pointer rounded-2xl border border-ivory/10 bg-[#101010] transition-colors hover:border-ivory/30 md:h-full"
              >
                <MissionVisual type={m.visual} />
              </button>
            </div>
          ))}
        </div>

        {/* Progress dots (desktop pin only) */}
        <div className="mx-auto hidden gap-3 md:flex">
          {FEATURED.map((m, i) => (
            <span
              key={m.id}
              data-i={i}
              className="vx-feat-dot h-2 w-2 rounded-full"
              style={{ backgroundColor: i === 0 ? "#fbfaf7" : "rgba(251,250,247,0.2)" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
