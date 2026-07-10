"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const STEPS = [
  { num: "01", title: "Discover", copy: "Pressure-test the goal, market and maths before making a thing." },
  { num: "02", title: "Strategy", copy: "One thesis: audience, offer, channels, and the KPI we own." },
  { num: "03", title: "AI Creative", copy: "Weeks of output in days — built to be tested, not admired." },
  { num: "04", title: "Launch", copy: "Live with tracking wired click-to-close." },
  { num: "05", title: "Optimise", copy: "Kill losers fast, scale winners hard, report in revenue." },
  { num: "06", title: "Repeat until rich", copy: "Then we do it again, bigger." },
];

/**
 * Flight plan: the step cards glide sideways as the page scrolls —
 * the same rig behind every mission above.
 */
export default function Workflow() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".vx-flow-track",
        { x: 0 },
        {
          x: () => {
            const track = document.querySelector<HTMLElement>(".vx-flow-track");
            return track ? -(track.scrollWidth - window.innerWidth + 80) : 0;
          },
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            end: "bottom 20%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );

      // Connecting line charges up as the cards travel
      gsap.fromTo(
        ".vx-flow-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            end: "bottom 25%",
            scrub: true,
          },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="workflow" className="overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-grey">
          The flight plan
        </p>
        <h2 className="font-display text-4xl font-extrabold uppercase leading-tight md:text-6xl">
          Same rig, every mission.
          <br />
          <span className="text-outline">Zero luck involved.</span>
        </h2>
      </div>

      <div className="relative mt-14">
        <div className="vx-flow-line absolute left-0 top-[52px] hidden h-px w-full bg-ivory/30 md:block" />
        <div className="vx-flow-track flex w-max gap-5 px-5 md:px-8">
          {STEPS.map((s) => (
            <div
              key={s.num}
              className="w-64 shrink-0 rounded-2xl border border-ivory/12 bg-[#101010] p-6 md:w-72"
              data-cursor="Step"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/40 font-display text-sm font-black text-ivory">
                {s.num}
              </div>
              <h3 className="font-display mt-5 text-xl font-extrabold uppercase text-ivory">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-grey">{s.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
